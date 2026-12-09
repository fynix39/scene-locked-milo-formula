import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const formula =
  "LOCK (paste verbatim every prompt): Milo, small orange tabby, round face, big amber eyes, cream belly/paws, red scarf, head 1/3 of body; seed 7701; warm amber key on teal rainy night, wet cobblestones, 35mm eye-level, rain streaks; no extra limbs/collar/pattern change. SOUND LOCK (identical every scene): rain loop -18dB, lantern hum 220Hz -24dB, sparse piano in D major, no dialogue/new instruments. WORKFLOW: 1) Midjourney v6 stills --seed 7701 --ar 16:9 --style raw, keep LOCK-true frame; 2) Runway Gen-4 image-to-video, 24fps, 5s/scene, camera 2/10, motion-brush rain only; 3) CapCut grade: teal shadows, amber highlights, +10 saturation, fixed hum/rain mix; 4) QC: reject frames where scarf, eye colour or proportions drift. SCENES: 1 Wide rainy street, Milo alone, cold blue light. 2 Low alley tracking, finds unlit lantern. 3 Close-up paw touches lantern, first amber flicker. 4 Slow push-in, glow turns rain gold. 5 Static close-up, Milo asleep by lantern, warm face, rain softens.";

const chars = [...formula].length;
if (chars < 1 || chars > 1000 || formula.trim().length === 0) {
  throw new Error(`entry gate failed: ${chars} characters`);
}

// Guard: every lock the brief requires must survive any future edit.
for (const part of ["LOCK", "seed 7701", "SOUND LOCK", "220Hz", "WORKFLOW", "SCENES: 1", "5 Static"]) {
  if (!formula.includes(part)) {
    throw new Error(`formula is missing required part: ${part}`);
  }
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, formula, "utf8");

const written = readFileSync(out, "utf8");
if (written !== formula) {
  throw new Error("read-back mismatch");
}
console.log(`wrote ${chars} characters to ${out}`);
