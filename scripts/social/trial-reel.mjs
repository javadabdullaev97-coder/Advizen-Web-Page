// Publishes a local video to Instagram as a Trial Reel (shown to non-followers first).
// The reel stays off the profile grid until it is shared to everyone in the Instagram app:
// open the reel → View insights → Share to everyone. The API cannot do that step.
//
// Usage: node scripts/social/trial-reel.mjs <list.json> <slug> [<slug> ...]
// list.json: [{ slug, caption }], e.g. social/reels/trial-reels.json
// Video and cover are fetched by Instagram from the GitHub release `trial-reels-2026-12`
// (assets <slug>.mp4 and <slug>-cover.jpg); upload them there first.
import fs from "node:fs";
import { readEnv, graph, sleep } from "./meta.mjs";

const REL = "https://github.com/javadabdullaev97-coder/Advizen-Web-Page/releases/download/trial-reels-2026-12/";
const args = process.argv.slice(2);
const noCover = args.includes("--no-cover"); // let Instagram pick a frame instead of the cover file
const [listFile, ...slugs] = args.filter((a) => a !== "--no-cover");
if (!listFile || !slugs.length) throw new Error("Usage: node scripts/social/trial-reel.mjs <list.json> <slug> [...]");
const list = JSON.parse(fs.readFileSync(listFile, "utf8"));
const env = readEnv();
const token = env.META_PAGE_TOKEN;
const ig = env.IG_USER_ID;

async function publish(item) {
  const videoUrl = `${REL}${item.slug}.mp4`;
  const coverUrl = `${REL}${item.slug}-cover.jpg`;

  // 1. Container with the trial setting; Instagram downloads the video itself.
  const container = await graph("POST", `/${ig}/media`, {
    media_type: "REELS",
    video_url: videoUrl,
    caption: item.caption,
    ...(noCover ? {} : { cover_url: coverUrl }),
    trial_params: JSON.stringify({ graduation_strategy: "MANUAL" }),
    access_token: token,
  });

  // 2. Wait for Instagram to process the video.
  for (let i = 0; i < 60; i++) {
    const s = await graph("GET", `/${container.id}`, { fields: "status_code,status", access_token: token });
    if (s.status_code === "FINISHED") break;
    if (s.status_code === "ERROR" || s.status_code === "EXPIRED") throw new Error(`Processing ${s.status_code} for ${item.slug}: ${s.status}`);
    await sleep(10000);
  }

  // 3. Publish.
  const pub = await graph("POST", `/${ig}/media_publish`, { creation_id: container.id, access_token: token });
  const info = await graph("GET", `/${pub.id}`, { fields: "permalink,timestamp,media_product_type", access_token: token });
  return { slug: item.slug, id: pub.id, ...info };
}

// Instagram blocks bursts ("User is performing too many actions", code 9/2207078),
// so wait between reels and stop at the first rate-limit answer instead of hammering on.
const GAP_MS = 5 * 60 * 1000;
for (const [i, slug] of slugs.entries()) {
  const item = list.find((x) => x.slug === slug);
  if (!item) throw new Error(`No item ${slug} in ${listFile}`);
  if (i > 0) await sleep(GAP_MS);
  try {
    const r = await publish(item);
    console.log(JSON.stringify(r));
  } catch (e) {
    console.log(JSON.stringify({ slug, error: e.message }));
    if (/too many actions|2207078|code 9\b/i.test(e.message)) {
      console.log(JSON.stringify({ stopped: true, remaining: slugs.slice(i) }));
      break;
    }
  }
}
