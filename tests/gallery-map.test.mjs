import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import {
  project,
  clusterCities,
  clampView,
  flightView,
  zoomView,
  WORLD_VIEW,
  MAX_ZOOM,
} from "../src/components/Gallery/mapGeometry.mjs";

const albums = JSON.parse(
  readFileSync(new URL("../content/json/photos.json", import.meta.url)),
);
const cities = albums.filter((album) => album.coordinates);

test("every moment has an image, a camera time and a bilingual story, even off the map", () => {
  const stories = albums.flatMap((album) => album.stories);
  for (const story of stories) {
    assert.ok(story.photos.length, "A story needs a cover photo");
    for (const text of [story.title, story.body]) {
      assert.match(text.zh, /\p{Script=Han}/u);
      assert.ok(text.en.trim().length > 0);
    }
    if (story.photos.length > 1) {
      for (const { caption } of story.photos) {
        assert.ok(caption.en.trim() && caption.zh.trim());
      }
    }
  }
  const photos = stories.flatMap((story) => story.photos);
  const files = photos.map((photo) => photo.image);
  assert.ok(files.length >= 12);
  assert.equal(new Set(files).size, files.length);
  for (const photo of photos) {
    assert.ok(
      existsSync(
        new URL(`../src/static/images/${photo.image}`, import.meta.url),
      ),
    );
    assert.match(
      photo.takenAt,
      /^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d$/,
    );
  }
});

test("a location can have several stories and each story can have several photos", () => {
  const london = cities.find((city) => city.slug === "london");
  assert.ok(london.stories.length >= 3);
  for (const slug of ["lungern", "paris"]) {
    const city = cities.find((item) => item.slug === slug);
    assert.ok(city.stories.some((story) => story.photos.length >= 2));
  }
});

test("mapped albums have coordinates, flags and bilingual labels", () => {
  assert.ok(cities.length >= 8);
  for (const city of cities) {
    assert.match(city.country.code, /^[a-z]{2}$/);
    assert.ok(
      existsSync(
        new URL(`../static/flags/${city.country.code}.svg`, import.meta.url),
      ),
      `Missing region flag for ${city.slug}`,
    );
    assert.ok(city.coordinates[0] >= -180 && city.coordinates[0] <= 180);
    assert.ok(city.coordinates[1] >= -90 && city.coordinates[1] <= 90);
    for (const label of [city.name, city.country]) {
      assert.match(label.zh, /\p{Script=Han}/u);
      assert.doesNotMatch(label.en, /\p{Script=Han}/u);
      assert.ok(label.en.length > 0);
    }
  }
  assert.equal(
    cities.find((city) => city.slug === "tangier").stories[0].photos[0].image,
    "photo_morocco.jpeg",
  );
  assert.equal(
    cities.find((city) => city.slug === "chefchaouen").stories[0].photos[0]
      .image,
    "photo_morocco2.jpeg",
  );
  assert.ok(
    cities
      .find((city) => city.slug === "london")
      .stories.some((story) =>
        story.photos.some(
          (photo) => photo.image === "photo_epping-forest.jpeg",
        ),
      ),
  );
  assert.equal(
    cities.find((city) => city.slug === "dover").stories[0].photos[0].image,
    "photo_white-cliff.jpeg",
  );
});

test("projection aligns geographic landmarks with the local equirectangular basemap", () => {
  assert.deepEqual(project([0, 0]), [500, 250]);
  assert.deepEqual(project([-180, 90]), [0, 0]);
  assert.deepEqual(project([180, -90]), [1000, 500]);
  const [x, y] = project(
    cities.find((city) => city.slug === "beijing").coordinates,
  );
  assert.ok(x > 800 && y < 150);
});

test("clusters preserve each city once and separate at maximum zoom on a 288px mobile map", () => {
  const overview = clusterCities(cities, 0.288);
  assert.ok(overview.some((group) => group.cities.length > 1));
  assert.deepEqual(
    overview.flatMap((group) => group.cities.map((city) => city.slug)).sort(),
    cities.map((city) => city.slug).sort(),
  );
  const closeup = clusterCities(cities, 0.288 * MAX_ZOOM);
  assert.equal(closeup.length, cities.length);
});

test("panning and zooming never lose the world or exceed the supported zoom range", () => {
  assert.deepEqual(clampView({ x: -1000, y: 9000, zoom: 0.1 }), WORLD_VIEW);
  const view = clampView({ x: -1000, y: 9000, zoom: 9999 });
  assert.equal(view.zoom, MAX_ZOOM);
  assert.ok(view.x > 0 && view.y < 500);
  assert.deepEqual(zoomView({ x: 300, y: 200, zoom: 10 }, 0.001), WORLD_VIEW);
});

test("wheel and pinch zoom keep the chosen world point under the cursor", () => {
  const before = { x: 500, y: 200, zoom: 4 };
  const anchor = [530, 185];
  const after = zoomView(before, 2, anchor);
  assert.equal(
    (anchor[0] - before.x) * before.zoom,
    (anchor[0] - after.x) * after.zoom,
  );
  assert.equal(
    (anchor[1] - before.y) * before.zoom,
    (anchor[1] - after.y) * after.zoom,
  );
});

test("a map flight eases between cities and pulls back for longer distances", () => {
  const from = { x: 300, y: 200, zoom: 12 };
  const to = { x: 700, y: 200, zoom: 12 };
  assert.deepEqual(flightView(from, to, 0), from);
  assert.deepEqual(flightView(from, to, 1), to);
  assert.deepEqual(flightView(from, from, 0.5), from);
  const middle = flightView(from, to, 0.5);
  assert.ok(Math.abs(middle.x - 500) < 1e-9);
  assert.ok(middle.zoom < from.zoom);
  assert.ok(flightView(from, to, 0.1).x < 320);
  assert.ok(flightView(from, to, 0.9).x > 680);
  for (const end of [to, WORLD_VIEW, { ...from, zoom: MAX_ZOOM }]) {
    for (let i = 0; i <= 100; i++) {
      const view = flightView(from, end, i / 100);
      assert.deepEqual(view, clampView(view));
      assert.ok(Object.values(view).every(Number.isFinite));
    }
  }
});
