import assert from "node:assert/strict";
import test from "node:test";

type Entry = { url?: unknown; type?: string };
type Media = {
  gallery: (m: unknown) => Entry[];
  mainPhoto: (p: { images_json: unknown }) => Entry | undefined;
};

async function load(): Promise<Media> {
  // Non-literal specifier: Node needs the .ts extension, tsconfig forbids it in literals.
  const path = "./media.ts";
  return (await import(path)) as Media;
}

test("a video is never the product's picture", async () => {
  const { gallery, mainPhoto } = await load();
  const video = { url: "https://x/a.mp4", type: "video" };
  const photo = { url: "https://x/a.jpg" };
  assert.deepEqual(mainPhoto({ images_json: [video, photo] }), photo);
  assert.equal(mainPhoto({ images_json: [video] }), undefined);
  assert.equal(gallery([video, photo]).length, 2);
});

test("badly typed media breaks no page", async () => {
  const { gallery } = await load();
  assert.deepEqual(gallery(null), []);
  assert.deepEqual(gallery({}), []);
  assert.deepEqual(gallery([null, {}, { url: 5 }, { url: "" }]), []);
});
