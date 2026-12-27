// Leads a line round the parts of a figure in straight pieces: short, with few bends, over nothing it should not cover.
const STUB = 10, CLEAR = 5;
const DIRECTIONS = [[1, 0], [0, 1], [-1, 0], [0, -1]];

const inside = (box, x1, y1, x2, y2, by) =>
  Math.max(x1, x2) > box.x - by && Math.min(x1, x2) < box.x + box.w + by && Math.max(y1, y2) > box.y - by && Math.min(y1, y2) < box.y + box.h + by;
const overlap = (a1, a2, b1, b2) => Math.min(Math.max(a1, a2), Math.max(b1, b2)) - Math.max(Math.min(a1, a2), Math.min(b1, b2));

/** Where a line may leave or reach a part: the middle of each side, and where the side faces the other part. The quarters are for a line beside one that already ends in the middle, or to get past what stands between. */
function ports(box, other, lines) {
  const middle = (from, size, start, end) => {
    const low = Math.max(from, start), high = Math.min(from + size, end), centre = from + size / 2;
    return [centre, ...(high - low >= 16 && Math.abs((low + high) / 2 - centre) > 1 ? [(low + high) / 2] : [])];
  };
  const xs = middle(box.x, box.w, other.x, other.x + other.w), ys = middle(box.y, box.h, other.y, other.y + other.h);
  const sides = [ys.map((y) => ({ x: box.x + box.w, y, d: 0 })), xs.map((x) => ({ x, y: box.y + box.h, d: 1 })), ys.map((y) => ({ x: box.x, y, d: 2 })), xs.map((x) => ({ x, y: box.y, d: 3 }))];
  return sides.flatMap((side) => {
    const [{ x, y, d }] = side, size = d % 2 ? box.w : box.h;
    const taken = lines.some(([a, b, c, e]) => [[a, b], [c, e]].some(([u, v]) => Math.abs(u - x) < 4 && Math.abs(v - y) < 4));
    return [...side, ...(size < 28 ? [] : [-size / 4, size / 4].map((by) => ({ ...(d % 2 ? { x: x + by, y } : { x, y: y + by }), d, off: taken ? 0 : 12 })))].map((p) => ({ ...p, beside: taken }));
  });
}

/** Ports of `box` level with those of the side they face, where it reaches that far: a line should not jog without need. */
const level = (box, own, other) => own.flatMap((p) => {
  const [k, size] = p.d % 2 ? ['x', 'w'] : ['y', 'h'];
  return other.filter((q) => q.d === (p.d + 2) % 4 && Math.abs(q[k] - p[k]) >= .5 && q[k] > box[k] + 5 && q[k] < box[k] + box[size] - 5).map((q) => ({ ...p, [k]: q[k] }));
});

/** Lines already drawn: running along one hides it, crossing one is only untidy. */
const against = (lines, x1, y1, x2, y2) => along(lines, x1, y1, x2, y2) +
  14 * lines.filter(([a, b, c, d]) => (y1 === y2 ? b !== d : a !== c) && overlap(x1, x2, a, c) >= 0 && overlap(y1, y2, b, d) >= 0).length;
function along(lines, x1, y1, x2, y2) {
  const flat = y1 === y2;
  let cost = 0;
  for (const [a, b, c, d] of lines) {
    if ((flat ? b !== d : a !== c) || Math.abs(flat ? b - y1 : a - x1) >= 6) continue;
    const shared = flat ? overlap(x1, x2, a, c) : overlap(y1, y2, b, d);
    if (shared > 0) cost += 60 + 2 * shared;
  }
  return cost;
}

/** Through a frame that holds neither end a line reads as part of what is inside. */
const through = (rooms, x1, y1, x2, y2) => rooms.reduce((cost, r) => {
  const flat = y1 === y2, long = flat ? overlap(x1, x2, r.x, r.x + r.w) : overlap(y1, y2, r.y, r.y + r.h);
  return cost + (long > 0 && (flat ? y1 > r.y && y1 < r.y + r.h : x1 > r.x && x1 < r.x + r.w) ? 4 * long : 0);
}, 0);

/** `borders` are the edges of frames: a line may cross one, never run along it. `rooms` are the frames to go round. */
export function route(from, to, { blocks, lines, borders, rooms = [] }) {
  const others = blocks.filter((b) => b !== from && b !== to), starts = ports(from, to, lines), ends = ports(to, from, lines), near = [level(from, starts, ends), level(to, ends, starts)];
  starts.push(...near[0]); ends.push(...near[1]);
  const free = (x1, y1, x2, y2, by = CLEAR) => !others.some((b) => inside(b, x1, y1, x2, y2, by));
  // Two parts that face each other with nothing between are joined by one straight line, as near the middle of both as it goes.
  const off = (box, { x, y, d }) => 9 * ((d % 2 ? x - box.x : y - box.y) / (d % 2 ? box.w : box.h) - .5) ** 2;
  const straight = starts.flatMap((s) => ends.filter((e) => e.d === (s.d + 2) % 4).map((e) => ({ s, e })))
    .filter(({ s, e }) => {
      const [dx, dy] = DIRECTIONS[s.d];
      return Math.abs(dx ? s.y - e.y : s.x - e.x) < .5 && (e.x - s.x) * dx + (e.y - s.y) * dy > 6 && free(s.x, s.y, e.x, e.y, 2);
    }).map(({ s, e }) => ({ s, e, cost: Math.abs(e.x - s.x) + Math.abs(e.y - s.y) + (s.off ?? 0) + (e.off ?? 0) + against(lines, s.x, s.y, e.x, e.y) + through(rooms, s.x, s.y, e.x, e.y), aside: off(from, s) + off(to, e) })).sort((a, b) => a.cost + a.aside - b.cost - b.aside)[0];
  if (straight && straight.cost < 60 + Math.abs(straight.e.x - straight.s.x) + Math.abs(straight.e.y - straight.s.y)) return [[straight.s.x, straight.s.y], [straight.e.x, straight.e.y]];

  const stub = ({ x, y, d }) => [x + DIRECTIONS[d][0] * STUB, y + DIRECTIONS[d][1] * STUB];
  const lanes = (pos, size, k) => [...new Set([...blocks.flatMap((b) => [b[pos] - STUB, b[pos] + b[size] + STUB]), ...borders.flatMap((b) => b[k] === b[k + 2] ? [b[k] - STUB, b[k] + STUB] : []), ...[...starts, ...ends].map((p) => stub(p)[k])].map((n) => Math.round(n * 100) / 100))].sort((a, b) => a - b);
  const xs = lanes('x', 'w', 0), ys = lanes('y', 'h', 1), at = (list, n) => list.indexOf(Math.round(n * 100) / 100);
  const state = (i, j, d) => (i * ys.length + j) * 4 + d;
  const best = new Map(), back = new Map(), heap = [];
  const push = (cost, i, j, d, last) => {
    const key = state(i, j, d);
    if (cost >= (best.get(key) ?? Infinity)) return;
    best.set(key, cost); back.set(key, last);
    let k = heap.push([cost, i, j, d]) - 1;
    while (k && heap[k][0] < heap[(k - 1) >> 1][0]) { const up = (k - 1) >> 1; [heap[k], heap[up]] = [heap[up], heap[k]]; k = up; }
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      for (let k = 0; ;) { let low = k; for (const c of [2 * k + 1, 2 * k + 2]) if (c < heap.length && heap[c][0] < heap[low][0]) low = c; if (low === k) break; [heap[k], heap[low]] = [heap[low], heap[k]]; k = low; }
    }
    return top;
  };
  const own = [from, to], aside = ({ off = 0, beside }) => beside ? 60 : off;
  const open = (x1, y1, x2, y2) => free(x1, y1, x2, y2) && !own.some((b) => inside(b, x1, y1, x2, y2, 2));
  for (const s of starts) {
    const [x, y] = stub(s);
    if (free(s.x, s.y, x, y, 1)) push(STUB + aside(s) + against(lines, s.x, s.y, x, y), at(xs, x), at(ys, y), s.d, s);
  }
  const goals = ends.flatMap((e) => { const [x, y] = stub(e); return free(e.x, e.y, x, y, 1) ? [{ e, i: at(xs, x), j: at(ys, y), extra: STUB + aside(e) + against(lines, e.x, e.y, x, y) }] : []; });
  let found;
  while (heap.length) {
    const [cost, i, j, d] = pop();
    if (found && cost >= found.cost) break;
    if (cost > best.get(state(i, j, d))) continue;
    for (const goal of goals) {
      if (goal.i !== i || goal.j !== j || goal.e.d === d) continue;
      const total = cost + goal.extra + (goal.e.d === (d + 2) % 4 ? 0 : 35);
      if (!found || total < found.cost) found = { cost: total, goal: goal.e, node: [i, j, d] };
    }
    for (let turn = 0; turn < 4; turn++) {
      if (turn === (d + 2) % 4) continue;
      const [dx, dy] = DIRECTIONS[turn], x = i + dx, y = j + dy;
      if (x < 0 || y < 0 || x >= xs.length || y >= ys.length || !open(xs[i], ys[j], xs[x], ys[y])) continue;
      push(cost + Math.abs(xs[x] - xs[i]) + Math.abs(ys[y] - ys[j]) + (turn === d ? 0 : 35) + against(lines, xs[i], ys[j], xs[x], ys[y]) + along(borders, xs[i], ys[j], xs[x], ys[y]) + through(rooms, xs[i], ys[j], xs[x], ys[y]), x, y, turn, [i, j, d]);
    }
  }
  if (!found) return null;
  const points = [[found.goal.x, found.goal.y]];
  let node = found.node;
  while (Array.isArray(node)) { points.unshift([xs[node[0]], ys[node[1]]]); node = back.get(state(...node)); }
  points.unshift([node.x, node.y]);
  // Keep only the corners.
  return points.filter((p, k) => !k || k === points.length - 1 || !(points[k - 1][0] === p[0] && p[0] === points[k + 1][0] || points[k - 1][1] === p[1] && p[1] === points[k + 1][1]));
}
