const samePoint = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < .02;
const subtract = (a, b) => [a[0] - b[0], a[1] - b[1]];
const negate = vector => vector.map(value => -value);
const direction = vectors => vectors.find(vector => Math.hypot(...vector) > .000001) || [0, 0];

// SVG vector networks export intersections as separate M sections. Reconnect
// the curves into one open stroke. Rough references can optionally return
// along existing edges to reach side branches without lifting the pen.
export function connectLoadingStroke(d, { allowRetracing = false } = {}) {
  const tokens = d.match(/[MLCHVZ]|[-+]?(?:\d*\.)?\d+(?:e[-+]?\d+)?/gi);
  const pieces = [];
  let index = 0, command, point, piece;
  const readPoint = () => [Number(tokens[index++]), Number(tokens[index++])];
  while (index < tokens.length) {
    if (/^[MLCHVZ]$/i.test(tokens[index])) command = tokens[index++];
    if (command === 'M') {
      point = readPoint();
      piece = { start: point, curves: [] };
      pieces.push(piece);
      command = 'L';
    } else if (command === 'C') {
      const c1 = readPoint(), c2 = readPoint(), end = readPoint();
      piece.curves.push({ type: 'C', start: point, c1, c2, end });
      point = end;
    } else if (command === 'L') {
      const end = readPoint();
      piece.curves.push({ type: 'L', start: point, end });
      point = end;
    } else if (command === 'H' || command === 'V') {
      const end = [...point];
      end[command === 'H' ? 0 : 1] = Number(tokens[index++]);
      piece.curves.push({ type: 'L', start: point, end });
      point = end;
    } else if (command === 'Z') {
      if (!samePoint(point, piece.start)) piece.curves.push({ type: 'L', start: point, end: piece.start });
      point = piece.start;
      command = undefined;
    } else throw new Error('Unsupported loading guide command.');
    piece.end = point;
  }

  const sections = pieces.length;
  const curves = pieces.flatMap(part => part.curves.map(curve => ({ start: curve.start, end: curve.end, curves: [curve] })));
  pieces.splice(0, pieces.length, ...curves);
  const nodes = [];
  const nodeFor = point => {
    let id = nodes.findIndex(node => samePoint(node.point, point));
    if (id < 0) { id = nodes.length; nodes.push({ point, edges: [] }); }
    return id;
  };
  pieces.forEach((part, id) => {
    part.a = nodeFor(part.start); part.b = nodeFor(part.end);
    nodes[part.a].edges.push(id); nodes[part.b].edges.push(id);
    const first = part.curves[0], last = part.curves.at(-1);
    part.incoming = direction([subtract(first.c1 || first.end, first.start), subtract(first.c2 || first.end, first.start), subtract(first.end, first.start)]);
    part.outgoing = direction([subtract(last.end, last.c2 || last.start), subtract(last.end, last.c1 || last.start), subtract(last.end, last.start)]);
  });
  let ends = nodes.map((node, id) => ({ ...node, id })).filter(node => node.edges.length % 2);
  let preferredStart;
  if (ends.length > 2 && allowRetracing) {
    const center = [0, 1].map(axis => (Math.min(...nodes.map(node => node.point[axis])) + Math.max(...nodes.map(node => node.point[axis]))) / 2);
    const terminals = ends.filter(node => node.edges.length === 1);
    const distance = node => Math.hypot(...subtract(node.point, center));
    const start = terminals.reduce((best, node) => distance(node) > distance(best) ? node : best);
    const finish = terminals.filter(node => node.id !== start.id).reduce((best, node) => distance(node) < distance(best) ? node : best);
    preferredStart = start.id;
    const unmatched = ends.filter(node => node.id !== start.id && node.id !== finish.id).map(node => node.id);
    const cost = part => part.curves.reduce((sum, curve) => {
      const points = curve.type === 'C' ? [curve.start, curve.c1, curve.c2, curve.end] : [curve.start, curve.end];
      return sum + points.slice(1).reduce((length, point, index) => length + Math.hypot(...subtract(point, points[index])), 0);
    }, 0);
    const shortest = (from, to) => {
      const distances = new Map([[from, 0]]), parents = new Map(), visited = new Set();
      while (!visited.has(to)) {
        const next = [...distances].filter(([id]) => !visited.has(id)).sort((a, b) => a[1] - b[1])[0];
        if (!next) throw new Error('Loading guide contains disconnected strokes.');
        const [node, length] = next;
        visited.add(node);
        for (const id of nodes[node].edges) {
          const part = pieces[id], target = part.a === node ? part.b : part.a, candidate = length + cost(part);
          if (candidate < (distances.get(target) ?? Infinity)) { distances.set(target, candidate); parents.set(target, [node, id]); }
        }
      }
      const edges = [];
      for (let node = to; node !== from;) { const [previous, id] = parents.get(node); edges.push(id); node = previous; }
      return { cost: distances.get(to), edges };
    };
    const pair = ids => {
      if (!ids.length) return { cost: 0, edges: [] };
      let best = { cost: Infinity };
      for (let index = 1; index < ids.length; index++) {
        const route = shortest(ids[0], ids[index]);
        const rest = pair(ids.filter((_, i) => i !== 0 && i !== index));
        if (route.cost + rest.cost < best.cost) best = { cost: route.cost + rest.cost, edges: [...route.edges, ...rest.edges] };
      }
      return best;
    };
    for (const id of pair(unmatched).edges) {
      const part = pieces[id], copy = pieces.length;
      pieces.push({ ...part }); nodes[part.a].edges.push(copy); nodes[part.b].edges.push(copy);
    }
    ends = nodes.map((node, id) => ({ ...node, id })).filter(node => node.edges.length % 2);
  }
  if (ends.length !== 2) throw new Error('Loading guide needs one start and one end.');
  const remaining = new Set(pieces.map((_, id) => id));
  let current = preferredStart ?? ends.find(node => samePoint(node.point, pieces[0].start))?.id ?? ends[0].id;
  const start = nodes[current].point, result = [`M ${start.join(' ')}`];
  let tangent;
  const reachable = (from, skip = -1) => {
    const visited = new Set([from]), queue = [from];
    while (queue.length) {
      const node = queue.pop();
      for (const id of nodes[node].edges) {
        if (id === skip || !remaining.has(id)) continue;
        const next = pieces[id].a === node ? pieces[id].b : pieces[id].a;
        if (!visited.has(next)) { visited.add(next); queue.push(next); }
      }
    }
    return visited.size;
  };
  while (remaining.size) {
    let candidates = [];
    for (const id of new Set(nodes[current].edges)) {
      if (!remaining.has(id)) continue;
      if (pieces[id].a === current) candidates.push({ id, reverse: false });
      if (pieces[id].b === current) candidates.push({ id, reverse: true });
    }
    if (!candidates.length) throw new Error('Loading guide contains disconnected strokes.');
    if (new Set(candidates.map(item => item.id)).size > 1) {
      const count = reachable(current);
      const connected = candidates.filter(item => reachable(current, item.id) === count);
      if (connected.length) candidates = connected;
    }
    const score = ({ id, reverse }) => {
      const outgoing = reverse ? negate(pieces[id].outgoing) : pieces[id].incoming;
      return tangent ? (tangent[0] * outgoing[0] + tangent[1] * outgoing[1]) / (Math.hypot(...tangent) * Math.hypot(...outgoing) || 1) : 0;
    };
    const chosen = candidates.reduce((best, item) => score(item) > score(best) ? item : best);
    const part = pieces[chosen.id];
    for (const curve of chosen.reverse ? [...part.curves].reverse() : part.curves) {
      const end = chosen.reverse ? curve.start : curve.end;
      if (curve.type === 'C') {
        const c1 = chosen.reverse ? curve.c2 : curve.c1, c2 = chosen.reverse ? curve.c1 : curve.c2;
        result.push(`C ${c1.join(' ')} ${c2.join(' ')} ${end.join(' ')}`);
      } else result.push(`L ${end.join(' ')}`);
    }
    tangent = chosen.reverse ? negate(part.incoming) : part.outgoing;
    current = chosen.reverse ? part.a : part.b;
    remaining.delete(chosen.id);
  }
  return { pen: result.join(' '), start, end: nodes[current].point, sections };
}

// Sample by distance, soften the polyline corners, then join with tangent-
// continuous cubic curves. Preserve the reference's start, end, and flow.
export function smoothLoadingStroke(path) {
  const length = path.getTotalLength(), count = Math.max(2, Math.ceil(length / 4));
  const points = Array.from({ length: count + 1 }, (_, index) => {
    const point = path.getPointAtLength(length * index / count);
    return [point.x, point.y];
  });
  const weights = [1, 2, 3, 4, 3, 2, 1];
  const smooth = points.map((point, index) => {
    if (index === 0 || index === count) return point;
    return [0, 1].map(axis => weights.reduce((sum, weight, offset) => {
      const neighbor = points[Math.max(0, Math.min(count, index + offset - 3))];
      return sum + neighbor[axis] * weight;
    }, 0) / 16);
  });
  const format = point => point.map(value => Number(value.toFixed(3))).join(' ');
  const commands = [`M ${format(smooth[0])}`];
  for (let index = 0; index < count; index++) {
    const p0 = smooth[Math.max(0, index - 1)], p1 = smooth[index];
    const p2 = smooth[index + 1], p3 = smooth[Math.min(count, index + 2)];
    const c1 = p1.map((value, axis) => value + (p2[axis] - p0[axis]) / 6);
    const c2 = p2.map((value, axis) => value - (p3[axis] - p1[axis]) / 6);
    commands.push(`C ${format(c1)} ${format(c2)} ${format(p2)}`);
  }
  return commands.join(' ');
}
