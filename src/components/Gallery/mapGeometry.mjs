export const WORLD_WIDTH = 1000;
export const WORLD_HEIGHT = 500;
export const MAX_ZOOM = 128;
export const WORLD_VIEW = { x: 500, y: 250, zoom: 1 };

// Equirectangular projection, matching the bundled Natural Earth land paths.
export function project([longitude, latitude]) {
  return [
    ((longitude + 180) / 360) * WORLD_WIDTH,
    ((90 - latitude) / 180) * WORLD_HEIGHT,
  ];
}

export function clampView(view) {
  const zoom = Math.max(1, Math.min(MAX_ZOOM, view.zoom));
  const halfWidth = WORLD_WIDTH / zoom / 2;
  const halfHeight = WORLD_HEIGHT / zoom / 2;
  return {
    zoom,
    x: Math.max(halfWidth, Math.min(WORLD_WIDTH - halfWidth, view.x)),
    y: Math.max(halfHeight, Math.min(WORLD_HEIGHT - halfHeight, view.y)),
  };
}

export function zoomView(view, factor, anchor = [view.x, view.y]) {
  const zoom = Math.max(1, Math.min(MAX_ZOOM, view.zoom * factor));
  return clampView({
    zoom,
    x: anchor[0] + ((view.x - anchor[0]) * view.zoom) / zoom,
    y: anchor[1] + ((view.y - anchor[1]) * view.zoom) / zoom,
  });
}

// Interpolate the center and visible width on a hyperbolic arc. Long trips
// pull back to keep the route in view, while nearby pins need only a pan.
export function flightView(from, to, progress) {
  if (progress <= 0) return from;
  if (progress >= 1) return to;
  const a = WORLD_WIDTH / from.zoom;
  const b = WORLD_WIDTH / to.zoom;
  const distance = Math.hypot(to.x - from.x, to.y - from.y);
  const arc = Math.acosh(
    Math.max(1, (a * a + b * b + 4 * distance ** 2) / (2 * a * b)),
  );
  if (arc < 1e-6) return to;
  const t = (1 - Math.cos(Math.PI * progress)) / 2;
  const start = Math.sinh((1 - t) * arc) / a;
  const end = Math.sinh(t * arc) / b;
  const fraction = end / (start + end);
  return clampView({
    x: from.x + (to.x - from.x) * fraction,
    y: from.y + (to.y - from.y) * fraction,
    zoom: (WORLD_WIDTH * (start + end)) / Math.sinh(arc),
  });
}

// Connected components keep every city in exactly one cluster. Distance is in
// screen pixels, so touch targets remain separate at any viewport size or zoom.
export function clusterCities(cities, pixelsPerUnit, threshold = 48) {
  const pending = cities.map((city) => ({
    city,
    point: project(city.coordinates),
  }));
  const groups = [];
  while (pending.length) {
    const members = [pending.shift()];
    for (let i = 0; i < members.length; i++) {
      for (let j = pending.length - 1; j >= 0; j--) {
        if (
          Math.hypot(
            members[i].point[0] - pending[j].point[0],
            members[i].point[1] - pending[j].point[1],
          ) *
            pixelsPerUnit <
          threshold
        ) {
          members.push(pending.splice(j, 1)[0]);
        }
      }
    }
    groups.push({
      cities: members.map((member) => member.city),
      x:
        members.reduce((sum, member) => sum + member.point[0], 0) /
        members.length,
      y:
        members.reduce((sum, member) => sum + member.point[1], 0) /
        members.length,
    });
  }
  return groups;
}
