# Add a video to Hooked

One command per video. Claude watches the clip, fills in every field and saves a **draft** in Sanity.
You review the draft and publish it. Claude never publishes.

Claude also makes the two files the library tile uses:

- **The still:** one sharp frame of the clip. The tile shows it until you hover over it.
- **The preview:** the silent loop that plays on hover. It runs from the start of the clip until 1 second after the
  moment, and lasts at least 3 seconds (or the whole clip, if that is shorter).

First time on this computer? Do the [one-time setup](#one-time-setup) first.

## For each video

### 1. Run the command

Open the `hook-library` folder in Claude Code (the desktop app, or `claude` in a terminal) and type:

```
/add-video "C:\path\to\clip.mp4"
```

Add notes after the path when you know something Claude can't see:

```
/add-video "C:\path\to\clip.mp4" transition, whip pan, for beauty
```

You can also ask for a frame, for example "use 0:05.5 as the still". Otherwise Claude chooses one.

Good clips are vertical, short (about 5 to 15 seconds) and show one hook or one transition. Any common video format
works: the workflow converts files that are too large or in the wrong format.

### 2. Review the draft

Start the Studio if it isn't running, then open the link Claude gives you:

```powershell
npm --prefix studio run dev
```

Start with Claude's "check first" list. Then look at:

- **The moment:** play the clip. Is this really when the hook lands, or when the transition cuts?
- **The still:** is it sharp, and does it show the technique at a glance?
- **The preview:** does it show enough of the clip to understand the technique? Its length follows the moment.
- **Category and tags:** Claude can only pick from the categories and tags in the Studio, so the closest one may not fit
  well. You can add one there, under Categories or Tags.
- **Spoken words:** compare the quotes with the sound.
- **Why it works, and the film and edit directions:** edit them until they sound like us.

Check that we are allowed to use the clip.

### 3. Publish

Press **Publish** in the Studio. The entry appears in the library after two or three reloads.

## Fix something

| To change | Do this |
|---|---|
| Any text or tag | Edit it in the Studio. |
| The name of a category or tag, everywhere | Rename it in the Studio, under Categories or Tags. |
| The moment, or the video file | Change it in the Studio, then remake the preview and still (below) and publish. |
| The still | Remake it with another time (below), or upload an image from the clip in the Studio. |
| The whole draft | Tell Claude what is wrong and ask it to redo the draft. This overwrites your Studio edits. |
| How Claude writes every entry | Edit [`.claude/skills/add-video/SKILL.md`](.claude/skills/add-video/SKILL.md). |

Remake the preview and the still with this command. Use the last part of the entry's page address, and give the time of
the frame you want as the still:

```powershell
npm --prefix studio run add-video -- preview hook/ask-the-question --still=0:00.6
```

- For a transition, write `transition/` instead of `hook/`.
- The command always remakes both files. Without `--still`, the still becomes the frame at the moment, **even if you had
  chosen another one**.
- To try it without saving anything, add `--dry-run`.
- The result is a draft: review and publish it.

## Good to know

- Videos uploaded by hand in the Studio get no preview or still until you run the command above. Until then, the tile
  shows the clip's first frame and plays the start of the full clip on hover.
- Uploaded files are public to anyone with their address, even while the entry is a draft.
- Working files stay in `.add-video/` on your computer. Keep a clip's folder until its entry is published: Claude
  needs it to redo the draft.

## One-time setup

1. Clone this repo, and install [Claude Code](https://claude.com/claude-code) and [Node.js](https://nodejs.org).
2. Install Python, then the speech-to-text tool:

   ```powershell
   python -m pip install openai-whisper
   ```

3. Install ffmpeg, which cuts and converts the video, then reopen the terminal:

   ```powershell
   winget install Gyan.FFmpeg
   ```

4. Install the Studio, from the `hook-library` folder:

   ```powershell
   npm --prefix studio install
   ```

5. Ask to be invited to the `video-hooks` project in Sanity as an editor. Then sign in, from the `studio` folder:

   ```powershell
   npx sanity login
   ```

The first video takes longer, because it downloads a 1.6 GB speech model.
