// The Sanity half of the add-video skill (.claude/skills/add-video/). Only ever writes drafts; an editor publishes.
//
//   npm run add-video -- check DIR              check DIR/draft.json against the CMS's own lists and rules
//   npm run add-video -- create DIR             check it, make the preview and still, upload the files, save a new draft
//   npm run add-video -- create DIR --replace   the same, over the draft made from DIR before
//   npm run add-video -- preview hook/SLUG      make the preview and still again for an entry already in Sanity
//   npm run add-video -- preview hook/SLUG --still=0:05.5   the same, with the still from this time, not the moment
//   Add --dry-run to create or preview to try it without saving anything to Sanity.
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { createReadStream, existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { getCliClient } from "sanity/cli";
import { checkTimecode } from "../schemaTypes/shared/timecode";
import { maxMegabytes } from "../schemaTypes/shared/video";

type Shot = Record<string, unknown> & { from?: string; to?: string; lands?: boolean };
type Draft = Record<string, unknown> & { kind: "hook" | "transition"; name: string; at: string; still?: string; storyboard?: Shot[]; pairsWith?: string[] };

const client = getCliClient({ apiVersion: "2026-02-01" }).withConfig({ useCdn: false, perspective: "raw" });
// The tile falls back on the same rule for an entry without a preview: web/components/library/PreviewLoop.tsx.
const MIN_PREVIEW = 3;
const AFTER_MOMENT = 1;
const sketches = ["face", "face-caption", "hands", "waist"];
const known = ["kind", "name", "category", "at", "still", "why", "when", "howIntro", "storyboard", "objectives", "industries", "effort", "onCamera", "pairsWith"];

// The categories and tags in Sanity, as name → document ID, by document type.
type Tags = Record<string, Map<string, string>>;
const tagFields = { objectives: "goal", industries: "industry", onCamera: "cameraTag" } as const;
const tagTypes = ["hookCategory", "transitionCategory", ...Object.values(tagFields)];
async function loadTags(): Promise<Tags> {
  const found = await client.fetch<{ _id: string; _type: string; name: string }[]>(
    '*[_type in $types && defined(name) && !(_id in path("drafts.**"))] | order(coalesce(order, 9999), name){ _id, _type, name }', { types: tagTypes });
  return Object.fromEntries(tagTypes.map((t) => [t, new Map(found.filter((d) => d._type === t).map((d) => [d.name, d._id]))]));
}

const seconds = (t: string) => Number(t.split(":")[0]) * 60 + Number(t.split(":")[1]);
const isText = (v: unknown): v is string => typeof v === "string" && v.trim() !== "";
const slugify = (name: string) => name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function videoLength(file: string) {
  return Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file], { encoding: "utf8" }));
}

function problemsIn(d: Draft, length: number, tags: Tags) {
  const problems: string[] = [];
  const time = (value: unknown, where: string) => {
    if (!isText(value) || checkTimecode(value) !== true) problems.push(`${where}: write the time as m:ss.t`);
    else if (seconds(value) > length + 0.05) problems.push(`${where}: ${value} is after the end of the video`);
    else return seconds(value);
  };
  const fromList = (value: unknown, list: Map<string, string>, where: string) => {
    if (value === undefined) return;
    if (!Array.isArray(value)) return void problems.push(`${where}: must be a list`);
    for (const v of value) if (!list.has(v)) problems.push(`${where}: "${v}" is not one of ${[...list.keys()].join(", ")}`);
    if (new Set(value).size !== value.length) problems.push(`${where}: has the same tag twice`);
  };

  if (d.kind !== "hook" && d.kind !== "transition") problems.push('kind: must be "hook" or "transition"');
  for (const key of Object.keys(d)) if (!known.includes(key)) problems.push(`${key}: the CMS has no such field`);
  for (const key of ["name", "why", "when"]) if (!isText(d[key])) problems.push(`${key}: is empty`);
  const categories = tags[d.kind === "transition" ? "transitionCategory" : "hookCategory"];
  if (!categories.has(d.category as string)) problems.push(`category: must be one of ${[...categories.keys()].join(", ")}`);
  for (const [field, type] of Object.entries(tagFields)) fromList(d[field], tags[type], field);
  if (d.pairsWith && d.kind !== "hook") problems.push("pairsWith: only hooks have it");
  const effort = d.effort as { level?: number; notes?: unknown[] } | undefined;
  if (effort && (![1, 2, 3].includes(effort.level as number) || !(effort.notes ?? []).every(isText)))
    problems.push("effort: needs a level of 1, 2 or 3, and notes as a list of text");

  const at = time(d.at, "at");
  if (d.still !== undefined) time(d.still, "still");
  const shots = d.storyboard ?? [];
  if (!shots.length) problems.push("storyboard: needs at least one shot");
  let previous = -1;
  shots.forEach((shot, i) => {
    const where = `shot ${i + 1}`;
    for (const key of ["title", "say", "onScreen", "film"]) if (!isText(shot[key])) problems.push(`${where}, ${key}: is empty`);
    if (!sketches.includes(shot.sketch as string)) problems.push(`${where}, sketch: must be one of ${sketches.join(", ")}`);
    const from = time(shot.from, `${where}, from`);
    const to = shot.to === undefined ? undefined : time(shot.to, `${where}, to`);
    if (from !== undefined && to !== undefined && to <= from) problems.push(`${where}: ends before it starts`);
    if (from !== undefined && from < previous) problems.push(`${where}: starts before the shot above it`);
    previous = from ?? previous;
    if (shot.lands && at !== undefined && from !== undefined && (at < from || (to !== undefined && at > to)))
      problems.push(`${where}: marked as the shot where the hook lands, but ${d.at} is outside it`);
  });
  if (shots.filter((s) => s.lands).length > 1) problems.push("storyboard: only one shot can be where the hook lands");
  return problems;
}

function readDraft(dir: string, tags: Tags) {
  const draft = JSON.parse(readFileSync(join(dir, "draft.json"), "utf8")) as Draft;
  const problems = problemsIn(draft, videoLength(join(dir, "upload.mp4")), tags);
  if (problems.length) throw new Error(`draft.json needs fixing:\n- ${problems.join("\n- ")}`);
  return draft;
}

// The opening, silent: until a second after the moment, at least 3 seconds, never past the end of the clip.
function makePreview(video: string, at: string, dest: string) {
  const end = Math.min(Math.max(seconds(at) + AFTER_MOMENT, MIN_PREVIEW), videoLength(video));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", video, "-t", end.toFixed(2), "-an",
    "-vf", "scale=480:-2,fps=fps='min(source_fps,30)'", "-c:v", "libx264", "-crf", "25", "-preset", "slow", "-pix_fmt", "yuv420p",
    "-movflags", "+faststart", dest]);
  console.log(`Preview: 0s to ${end.toFixed(1)}s, ${Math.round(statSync(dest).size / 1000)} KB`);
}

// One frame at full size; Sanity's image CDN makes the small versions.
function makeStill(video: string, time: string, dest: string) {
  const from = Math.min(seconds(time), Math.max(0, videoLength(video) - 0.1)); // there is no frame at the very end
  execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", from.toFixed(2), "-i", video, "-frames:v", "1", "-q:v", "2", dest]);
  console.log(`Still: ${from.toFixed(1)}s, ${Math.round(statSync(dest).size / 1000)} KB`);
}

async function upload(type: "file" | "image", file: string, filename: string) {
  const contentType = type === "image" ? "image/jpeg" : "video/mp4";
  const asset = await client.assets.upload(type, createReadStream(file), { filename, contentType });
  return { _type: type, asset: { _type: "reference", _ref: asset._id } };
}

async function create(dir: string, dryRun: boolean, replace: boolean) {
  const tags = await loadTags();
  const { kind, pairsWith, storyboard, still: stillTime, category, ...fields } = readDraft(dir, tags);
  const refs = Object.entries(tagFields).filter(([field]) => fields[field]).map(([field, type]) => [
    field, (fields[field] as string[]).map((name) => ({ _type: "reference", _ref: tags[type].get(name), _key: randomUUID().slice(0, 12) }))]);
  const video = join(dir, "upload.mp4");
  if (statSync(video).size > maxMegabytes * 1_000_000) throw new Error(`The video is over ${maxMegabytes} MB`);

  const record = join(dir, "sanity.json");
  const saved = existsSync(record) ? (JSON.parse(readFileSync(record, "utf8")) as { id: string }) : undefined;
  if (saved && (await client.getDocument(saved.id))) throw new Error("This entry is already published. Edit it in the Studio.");
  if (saved && !replace && (await client.getDocument(`drafts.${saved.id}`)))
    throw new Error("This video already has a draft. Use --replace to overwrite it, including any edits made in the Studio.");
  const id = saved?.id ?? randomUUID();

  const slug = slugify(fields.name);
  const taken = await client.fetch<string | null>("*[_type == $kind && slug.current == $slug && !(_id in [$id, 'drafts.' + $id])][0].name", { kind, slug, id });
  if (taken) throw new Error(`There is already a ${kind} at the address "${slug}" (${taken}). Choose another name.`);
  const pairs = await client.fetch<{ _id: string; slug: string }[]>(
    '*[_type == "transition" && slug.current in $slugs && !(_id in path("drafts.**"))]{ _id, "slug": slug.current }', { slugs: pairsWith ?? [] });
  const missing = (pairsWith ?? []).filter((s) => !pairs.some((p) => p.slug === s));
  if (missing.length) throw new Error(`pairsWith: no published transition called ${missing.join(", ")}`);

  const preview = join(dir, "preview.mp4");
  makePreview(video, fields.at, preview);
  const still = join(dir, "still.jpg");
  makeStill(video, stillTime ?? fields.at, still);
  const document = {
    ...fields, ...Object.fromEntries(refs), _id: `drafts.${id}`, _type: kind,
    category: { _type: "reference", _ref: tags[`${kind}Category`].get(category as string) },
    slug: { _type: "slug", current: slug },
    storyboard: storyboard?.map((shot) => ({ ...shot, _type: "shot", _key: randomUUID().slice(0, 12) })),
    ...(pairs.length && { pairsWith: pairs.map((p) => ({ _type: "reference", _ref: p._id, _key: p.slug })) }),
  };
  if (dryRun) {
    await client.createOrReplace(document, { dryRun: true });
    return console.log("Dry run: Sanity accepts the draft. Nothing was uploaded or saved.");
  }
  await client.createOrReplace({
    ...document,
    video: await upload("file", video, `${slug}.mp4`),
    preview: await upload("file", preview, `${slug}-preview.mp4`),
    still: await upload("image", still, `${slug}-still.jpg`),
  });
  writeFileSync(record, JSON.stringify({ id, kind, slug }));
  done(kind, id, fields.name);
}

async function remakePreview(target: string, dryRun: boolean, stillTime?: string) {
  const [kind, slug] = target.split("/");
  if (!["hook", "transition"].includes(kind) || !slug) throw new Error("Name the entry as hook/its-slug or transition/its-slug");
  // The draft, when there is one, has the newest clip and moment.
  const found = await client.fetch<{ _id: string; _rev?: string; name: string; at?: string; video?: { asset?: { _ref: string } } }[]>(
    "*[_type == $kind && slug.current == $slug && (_id in path('*') || _id in path('drafts.*'))]", { kind, slug });
  const entry = found.find((d) => d._id.startsWith("drafts.")) ?? found[0];
  if (!entry) throw new Error(`No ${kind} at the address "${slug}"`);
  if (!entry.video?.asset || !entry.at) throw new Error(`${entry.name} needs a video and the time of its moment first`);

  const dir = mkdtempSync(join(tmpdir(), "add-video-"));
  try {
    const url = await client.fetch<string>("*[_id == $id][0].url", { id: entry.video.asset._ref });
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Could not download the video: ${res.status}`);
    writeFileSync(join(dir, "video.mp4"), Buffer.from(await res.arrayBuffer()));
    const length = videoLength(join(dir, "video.mp4"));
    if (stillTime && seconds(stillTime) > length) throw new Error(`--still: ${stillTime} is after the end of the video`);
    makePreview(join(dir, "video.mp4"), entry.at, join(dir, "preview.mp4"));
    makeStill(join(dir, "video.mp4"), stillTime ?? entry.at, join(dir, "still.jpg"));
    if (dryRun) return console.log("Dry run: nothing was uploaded or saved.");
    const preview = await upload("file", join(dir, "preview.mp4"), `${slug}-preview.mp4`);
    const still = await upload("image", join(dir, "still.jpg"), `${slug}-still.jpg`);
    const id = entry._id.replace(/^drafts\./, "");
    const { _rev, ...copy } = entry;
    await client.transaction()
      .createIfNotExists({ ...copy, _type: kind, _id: `drafts.${id}` })
      .patch(`drafts.${id}`, { set: { preview, still } })
      .commit();
    done(kind, id, entry.name);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function done(kind: string, id: string, name: string) {
  console.log(`Draft saved: ${name}\nReview and publish it in the Studio: http://localhost:3333/intent/edit/id=${id};type=${kind}`);
}

async function main() {
  const args = process.argv.slice(2).filter((a) => a !== "--");
  const flags = args.filter((a) => a.startsWith("--"));
  const [command, target] = args.filter((a) => !a.startsWith("--"));
  const dryRun = flags.includes("--dry-run");
  const stillTime = flags.find((f) => f.startsWith("--still="))?.slice("--still=".length);
  const unknown = flags.filter((f) => !["--dry-run", "--replace"].includes(f) && !f.startsWith("--still="));
  if (unknown.length) throw new Error(`Unknown option: ${unknown.join(", ")}. The still's time is written --still=0:05.5`);
  if (stillTime !== undefined && command !== "preview") throw new Error("--still is only for preview. For a new entry, set still in draft.json");
  if (stillTime !== undefined && (!stillTime || checkTimecode(stillTime) !== true)) throw new Error("--still: write the time as m:ss.t, for example --still=0:05.5");
  if (!target) throw new Error("Usage: npm run add-video -- check|create DIR, or preview hook/SLUG");
  if (command === "check") {
    readDraft(resolve(target), await loadTags());
    console.log("draft.json is ready.");
  } else if (command === "create") await create(resolve(target), dryRun, flags.includes("--replace"));
  else if (command === "preview") await remakePreview(target, dryRun, stillTime);
  else throw new Error(`Unknown command: ${command}`);
}

main().catch((e: Error) => {
  console.error(e.message);
  process.exitCode = 1;
});
