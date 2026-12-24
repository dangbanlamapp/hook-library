"""Breaks a video down for the add-video skill: frames with their times, cuts, and what is said.

  python analyze.py VIDEO --out DIR            the whole video
  python analyze.py --zoom 0.8 1.8 --out DIR   ten frames a second between two times, after the first run

Writes to DIR: upload.mp4 (ready for Sanity), sheet-*.jpg, and report.json.
"""
import argparse, glob, json, os, re, shutil, subprocess, sys

MAX_BYTES = 19_500_000  # Sanity field limit is 20 MB (studio/schemaTypes/shared/video.ts)
COLS, ROWS = 6, 2


def run(*args):
    done = subprocess.run([str(a) for a in args], capture_output=True, text=True, encoding="utf-8", errors="replace")
    if done.returncode:
        sys.exit(f"{args[0]} failed:\n{done.stderr[-1500:]}")
    return done


def probe(path):
    data = json.loads(run("ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", path).stdout)
    video = next((s for s in data["streams"] if s["codec_type"] == "video"), None)
    if not video:
        sys.exit("This file has no video in it.")
    return {
        "duration": float(data["format"]["duration"]), "width": video["width"], "height": video["height"],
        "codec": video["codec_name"], "pixels": video.get("pix_fmt"), "format": data["format"]["format_name"],
        "audio": any(s["codec_type"] == "audio" for s in data["streams"]),
    }


def make_upload(src, info, dest):
    """Copies a video that already suits the site; converts any other."""
    fits = (info["codec"] == "h264" and info["pixels"] == "yuv420p" and "mp4" in info["format"]
            and min(info["width"], info["height"]) <= 1080 and os.path.getsize(src) <= MAX_BYTES)
    if fits:
        run("ffmpeg", "-v", "error", "-y", "-i", src, "-map", "0:v:0", "-map", "0:a:0?", "-c", "copy", "-movflags", "+faststart", dest)
        return False
    # Highest bitrate that keeps the file under the limit, never more than 1080p needs.
    rate = int(min(8_000_000, MAX_BYTES * 8 * 0.92 / info["duration"] - 128_000))
    if rate < 500_000:
        sys.exit("This video is too long for a 20 MB file. Trim it to the hook or transition first.")
    run("ffmpeg", "-v", "error", "-y", "-i", src, "-map", "0:v:0", "-map", "0:a:0?",
        "-vf", "scale='if(gt(iw,ih),-2,min(1080,iw))':'if(gt(iw,ih),min(1080,ih),-2)',scale=trunc(iw/2)*2:trunc(ih/2)*2",
        "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-maxrate", rate, "-bufsize", rate, "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", dest)
    return True


def font():
    for path in ("C:/Windows/Fonts/arialbd.ttf", "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
                 "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"):
        if os.path.exists(path):
            return "fontfile='" + path.replace(":", "\\:") + "':"
    return ""


def make_sheets(video, out, name, fps, start=0.0, end=None):
    """Contact sheets, each frame stamped with its time in the video."""
    for old in glob.glob(os.path.join(out, f"{name}-*.jpg")):
        os.remove(old)
    trim = f"trim=start={start}" + (f":end={end}" if end else "")
    stamp = (f"drawtext={font()}text='%{{pts\\:flt}}':x=8:y=8:fontsize=30:fontcolor=white:box=1:boxcolor=black@0.75:boxborderw=6")
    # No setpts: the times stamped are the video's own.
    run("ffmpeg", "-v", "error", "-y", "-i", video, "-an", "-vf",
        f"{trim},fps={fps}:start_time={start}:round=up,scale=320:-2,{stamp},tile={COLS}x{ROWS}", "-q:v", "3", "-fps_mode", "passthrough",
        os.path.join(out, f"{name}-%02d.jpg"))
    return sorted(os.path.basename(p) for p in glob.glob(os.path.join(out, f"{name}-*.jpg")))


def find_cuts(video):
    log = run("ffmpeg", "-v", "error", "-i", video, "-an", "-vf", "select='gt(scene,0.2)',metadata=print:file=-", "-f", "null", "-").stdout
    times, scores = re.findall(r"pts_time:([\d.]+)", log), re.findall(r"scene_score=([\d.]+)", log)
    return [{"time": round(float(t), 2), "strength": round(float(s), 2)} for t, s in zip(times, scores)]


def transcribe(video, model_name):
    try:
        import torch, whisper
    except ImportError:
        sys.exit("Speech-to-text is not installed. Run: python -m pip install openai-whisper")
    model = whisper.load_model(model_name, device="cuda" if torch.cuda.is_available() else "cpu")
    result = model.transcribe(video, word_timestamps=True, condition_on_previous_text=False, fp16=torch.cuda.is_available())
    return {
        "language": result["language"],
        "lines": [{
            "from": round(s["start"], 2), "to": round(s["end"], 2), "text": s["text"].strip(),
            "maybeNotSpeech": s["no_speech_prob"] > 0.5 or s["avg_logprob"] < -1,
            "words": [[w["word"].strip(), round(float(w["start"]), 2), round(float(w["end"]), 2)] for w in s.get("words", [])],
        } for s in result["segments"]],
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("video", nargs="?")
    parser.add_argument("--out", required=True)
    parser.add_argument("--zoom", nargs=2, type=float, metavar=("FROM", "TO"))
    parser.add_argument("--model", default="large-v3-turbo")
    args = parser.parse_args()
    for tool in ("ffmpeg", "ffprobe"):
        if not shutil.which(tool):
            sys.exit(f"{tool} is not installed. Install ffmpeg first (Windows: winget install Gyan.FFmpeg).")

    upload = os.path.join(args.out, "upload.mp4")
    if args.zoom:
        if not os.path.exists(upload):
            sys.exit("Analyze the whole video before zooming in.")
        print("\n".join(make_sheets(upload, args.out, "zoom", 10, *args.zoom)))
        return
    if not args.video or not os.path.exists(args.video):
        sys.exit(f"Video not found: {args.video}")

    os.makedirs(args.out, exist_ok=True)
    source = probe(args.video)
    converted = make_upload(args.video, source, upload)
    info = probe(upload)
    # Four frames a second, fewer for a long video so there are never more than ten sheets.
    fps = round(min(4, COLS * ROWS * 10 / info["duration"]), 2)
    report = {
        "source": os.path.abspath(args.video), "converted": converted, "megabytes": round(os.path.getsize(upload) / 1e6, 2),
        "duration": round(info["duration"], 2), "width": info["width"], "height": info["height"],
        "vertical": info["height"] > info["width"], "framesPerSecondOnSheets": fps,
        "sheets": make_sheets(upload, args.out, "sheet", fps), "cuts": find_cuts(upload),
        "speech": transcribe(upload, args.model) if info["audio"] else None,
    }
    text = json.dumps(report, ensure_ascii=False, indent=1)
    with open(os.path.join(args.out, "report.json"), "w", encoding="utf-8") as f:
        f.write(text)
    sys.stdout.reconfigure(encoding="utf-8")
    print(text)


main()
