"use client";

import { useEffect, useRef } from "react";

/**
 * A steamed-up window that fills its parent, which must be a positioned,
 * isolated box. Moving the pointer or a finger over the parent wipes the mist
 * away and leaves beads of water. Heavy ones run down, then the mist returns.
 *
 * Legibility: the shaders never let a pixel near the parent's text get brighter
 * than TEXT_CAP, whatever the mist or drops are doing. If it changes,
 * check the footer's text colours against it.
 */

/** Relative luminance, as WCAG defines it. White text on 0.1 is 7:1. */
const TEXT_CAP = 0.1;
const OPEN_CAP = 0.42;

/** Size of one square of the mist grid, in CSS px. */
const CELL = 4;
/**
 * Mist condenses slowly at first, then thickens, then settles, the way it does
 * on a cold window. Each spot takes about 3.3 seconds. It also creeps in from
 * the mist around it, which keeps every edge soft.
 *
 * Spots start in the order they were wiped: a front follows the path of the
 * wipe. It is quicker than the condensing, so no edge is ever seen moving.
 */
const CONDENSE_RATE = 1.7;
const CONDENSE_START = 0.05;
/** How fast mist creeps sideways, in grid squares squared per second. */
const CREEP = 6;
/** Seconds for the front to follow a wipe across the full width, at most. */
const CROSSING_TIME = 2.2;
/** Seconds for the front to follow the whole wipe, however long it was. */
const LONGEST_WAVE = 2.8;
/** How far the order is blended between strokes, in grid squares. */
const BLEND = 9;
/** After this many seconds off screen, everything has misted over. */
const LONGEST_PAUSE = 12;
/** Longest step for the mist, in seconds. */
const STEP = 0.04;
/**
 * The front waits this long after someone last took mist off. That covers
 * lifting a finger between swipes, so clearing all of the glass is possible.
 * Moving over glass that is already clear doesn't count, or mist would never
 * return under a cursor.
 */
const WIPING_PAUSE = 0.6;
/**
 * Mist squares a wipe must clear for it to count. An idling cursor stays below
 * its limit. Fingers don't idle, and their swipes are shorter.
 */
const CURSOR_EFFORT = 260;
const FINGER_EFFORT = 40;
/** Marks trails, which mist over by themselves instead of waiting in order. */
const NO_TURN = -1;
/**
 * How far a wipe reaches from the cursor or finger, in CSS px. It fades all the
 * way out to there, so about the inner half looks clear.
 */
const CURSOR_REACH = 120;
const FINGER_REACH = 84;
const MAX_DROPS = 700;
const FLOATS_PER_DROP = 5;

type Point = { x: number; y: number };

type Drop = {
  x: number;
  y: number;
  /** Radius in CSS px. */
  r: number;
  /** Seconds. Negative while the drop is still waiting to form. */
  age: number;
  life: number;
  speed: number;
  runs: boolean;
  /** Distance run since it last left a bead behind. */
  shed: number;
  seed: number;
};

const COMMON = `
  precision highp float;
  uniform vec2 uSize;
  uniform sampler2D uGrid;
  uniform vec2 uCells;

  // Reads the coarse grid as a smooth curve (a cubic B-spline in four taps), so
  // its squares never show.
  vec4 readGrid(vec2 p) {
    vec2 at = p / ${CELL.toFixed(1)} - 0.5;
    vec2 i = floor(at);
    vec2 f = at - i;
    vec2 f2 = f * f;
    vec2 f3 = f2 * f;
    vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0;
    vec2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
    vec2 w3 = f3 / 6.0;
    vec2 low = w0 + w1;
    vec2 high = 1.0 - low;
    vec2 a = (i - 0.5 + w1 / low) / uCells;
    vec2 b = (i + 1.5 + w3 / high) / uCells;
    return mix(
      mix(texture2D(uGrid, b), texture2D(uGrid, vec2(a.x, b.y)), low.x),
      mix(texture2D(uGrid, vec2(b.x, a.y)), texture2D(uGrid, a), low.x),
      low.y
    );
  }

  // Scales a colour down until its luminance is within the limit for this spot.
  vec3 capped(vec3 color, float nearText) {
    color = clamp(color, 0.0, 1.0);
    float light = dot(pow(color, vec3(2.2)), vec3(0.2126, 0.7152, 0.0722));
    float cap = mix(${OPEN_CAP.toFixed(3)}, ${TEXT_CAP.toFixed(3)} * 0.95, nearText);
    return light > cap ? color * pow(cap / light, 1.0 / 2.2) : color;
  }
`;

const GLASS_VERTEX = `
  attribute vec2 aPosition;
  void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }
`;

const GLASS_FRAGMENT = `
  ${COMMON}
  uniform float uDpr;

  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  // One layer of condensation: a tiny bead at a random spot in each square.
  float beads(vec2 p, float size) {
    vec2 i = floor(p / size);
    vec2 f = fract(p / size) - 0.5;
    float r = 0.14 + 0.24 * hash(i + 7.0);
    vec2 d = f - (vec2(hash(i), hash(i + 19.0)) - 0.5) * (1.0 - 2.0 * r);
    float body = 1.0 - smoothstep(r * 0.55, r, length(d));
    return body * (0.35 + d.y / r) * step(0.45, hash(i + 41.0));
  }

  void main() {
    vec2 p = vec2(gl_FragCoord.x / uDpr, uSize.y - gl_FragCoord.y / uDpr);
    vec4 grid = readGrid(p);
    float cloud = noise(p * 0.005 + 3.0) * 0.55 + noise(p * 0.012 + 9.0) * 0.3
      + noise(p * 0.03) * 0.15;

    // How much mist is here. It gathers in wisps before it closes up.
    float mistiness = 1.0 - grid.r;
    mistiness += (cloud - 0.5) * 1.3 * mistiness * (1.0 - mistiness);
    // The last trace counts as clear, so wiped glass is spotless.
    mistiness = clamp((mistiness - 0.1) / 0.88, 0.0, 1.0);
    float cover = mix(mistiness, smoothstep(0.0, 1.0, mistiness), 0.6);

    float dither = hash(gl_FragCoord.xy) - 0.5;

    // Cold blue-grey, uneven like breath on a window at night.
    float patches = noise(p * 0.006 + 3.0) * 0.6 + noise(p * 0.019) * 0.4;
    vec3 mist = mix(vec3(0.205, 0.245, 0.305), vec3(0.285, 0.33, 0.395), patches);
    // Frostier away from the text.
    mist = mix(mist * 1.22 + 0.02, mist, grid.a);
    // Night sky, deepest at the top and bottom, seen through the mist.
    float sky = 1.0 - abs(p.y / uSize.y - 0.55) * 1.8;
    mist += mix(vec3(0.05, 0.08, 0.19), vec3(0.13, 0.20, 0.37), sky)
      * mix(0.4, 0.1, grid.a);
    // A shade deeper, losing less blue than red so it never turns grey.
    mist *= vec3(0.78, 0.82, 0.89);
    // Turned, so the squares the beads sit in never line up into rows.
    float grain = beads(mat2(0.80, 0.60, -0.60, 0.80) * p, 3.2)
      + 0.8 * beads(mat2(0.39, -0.92, 0.92, 0.39) * p, 5.3);
    // Beads only show once the mist is thick.
    mist += grain * 0.06 * smoothstep(0.55, 1.0, mistiness) + dither * 0.018;

    // See-through where it's wiped, so the page itself is what shows.
    gl_FragColor = vec4(capped(mist, grid.a) * cover, cover);
  }
`;

const DROP_VERTEX = `
  attribute vec3 aDrop;
  attribute vec2 aShape;
  uniform vec2 uSize;
  uniform float uDpr;
  varying vec2 vCenter;
  varying float vRadius;
  varying float vStretch;
  varying float vSeed;
  void main() {
    vCenter = aDrop.xy;
    vRadius = aDrop.z;
    vStretch = aShape.x;
    vSeed = aShape.y;
    vec2 clip = aDrop.xy / uSize * 2.0 - 1.0;
    gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
    gl_PointSize = (aDrop.z * aShape.x * 2.0 + 2.0) * uDpr;
  }
`;

const DROP_FRAGMENT = `
  ${COMMON}
  uniform float uDpr;
  varying vec2 vCenter;
  varying float vRadius;
  varying float vStretch;
  varying float vSeed;
  void main() {
    // Offset from the centre in CSS px, y down.
    vec2 offset = (gl_PointCoord * 2.0 - 1.0) * (vRadius * vStretch + 1.0);
    vec2 q = offset / vRadius;
    q.y /= vStretch;
    // Running drops narrow towards the top.
    q.x *= 1.0 + (vStretch - 1.0) * 0.9 * max(0.0, -q.y);
    float angle = atan(q.y, q.x);
    float d = length(q) * (1.0 + 0.07 * sin(angle * 2.0 + vSeed * 6.3)
                               + 0.05 * sin(angle * 3.0 + vSeed * 17.0));
    float edge = min(0.5, 1.4 / (vRadius * uDpr));
    float alpha = 1.0 - smoothstep(1.0 - edge * 2.0, 1.0, d);
    if (alpha <= 0.0) discard;

    // A drop is a tiny lens. It holds the cold colour of the mist around it,
    // with light caught along its lower edge.
    float inside = clamp(1.0 - d * d, 0.0, 1.0);
    vec3 color = vec3(0.12, 0.17, 0.29);
    color += vec3(0.38, 0.43, 0.50) * smoothstep(-0.1, 1.0, q.y) * (1.0 - inside * 0.6);
    color *= mix(0.45, 1.0, smoothstep(0.0, 0.45, inside + max(q.y, 0.0) * 0.5));
    color += (1.0 - smoothstep(0.0, 0.34, length(q - vec2(-0.34, -0.42)))) * 0.85;

    float nearText = readGrid(vCenter + offset).a;
    gl_FragColor = vec4(capped(color, nearText), 1.0) * alpha;
  }
`;

function buildProgram(
  gl: WebGLRenderingContext,
  vertex: string,
  fragment: string,
) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Runs the glass until the returned function is called. */
function startGlass(host: HTMLElement, canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl) return;
  const glass = buildProgram(gl, GLASS_VERTEX, GLASS_FRAGMENT);
  const water = buildProgram(gl, DROP_VERTEX, DROP_FRAGMENT);
  if (!glass || !water) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const dropBuffer = gl.createBuffer();
  const dropData = new Float32Array(MAX_DROPS * FLOATS_PER_DROP);
  gl.bindBuffer(gl.ARRAY_BUFFER, dropBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, dropData.byteLength, gl.DYNAMIC_DRAW);

  const grid = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, grid);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const positionAt = gl.getAttribLocation(glass, "aPosition");
  const dropAt = gl.getAttribLocation(water, "aDrop");
  const shapeAt = gl.getAttribLocation(water, "aShape");

  let width = 0;
  let height = 0;
  let columns = 0;
  let rows = 0;
  /** How clear each square is, from 0 (misted) to 1. */
  let clearness = new Float32Array(0);
  /** Scratch space for spreading the mist. */
  let spread = new Float32Array(0);
  /** How far along the wipe's path each square was last wiped, in px. */
  let wipedAt = new Float32Array(0);
  /** Length of everything wiped so far, and how far the front has got. */
  let path = 0;
  let front = 0;
  /** Of the front, in px per second. Zero until it sets off. */
  let frontSpeed = 0;
  /** What the shaders read: clearness, then closeness to text. */
  let gridPixels = new Uint8Array(0);
  let drops: Drop[] = [];

  let frame = 0;
  let last = performance.now();
  let visible = false;
  let untilNextDrip = 0.6;
  let pointer: Point | null = null;
  /** Where the smoothed stroke has got to. It trails the pointer slightly. */
  let brush: Point | null = null;
  /** Distance since the last dab. */
  let sinceDab = 0;
  let reach = CURSOR_REACH;
  /** Seconds since a wipe last took off a fair amount of mist. */
  let rested = WIPING_PAUSE;
  let effort = 0;
  let sinceBead = 0;
  let sinceRunner = 0;

  function addDrop(drop: Partial<Drop> & Pick<Drop, "x" | "y" | "r">) {
    if (drops.length >= MAX_DROPS) return;
    drops.push({
      age: 0,
      life: 5 + Math.random() * 3,
      speed: 0,
      runs: false,
      shed: 0,
      seed: Math.random(),
      ...drop,
    });
  }

  /**
   * Wipes one very soft round patch, and marks it as wiped at that point of the
   * path. Returns how much mist came off.
   */
  function dab(x: number, y: number, radius: number, strength: number, at: number) {
    let removed = 0;
    const fromX = Math.max(0, Math.floor((x - radius) / CELL));
    const toX = Math.min(columns - 1, Math.ceil((x + radius) / CELL));
    const fromY = Math.max(0, Math.floor((y - radius) / CELL));
    const toY = Math.min(rows - 1, Math.ceil((y + radius) / CELL));
    for (let row = fromY; row <= toY; row++) {
      const dy = ((row + 0.5) * CELL - y) / radius;
      for (let column = fromX; column <= toX; column++) {
        const dx = ((column + 0.5) * CELL - x) / radius;
        const inside = 1 - dx * dx - dy * dy;
        if (inside <= 0) continue;
        // A bell curve that reaches zero exactly at the radius.
        const softness = inside * inside * inside;
        const i = row * columns + column;
        const before = clearness[i];
        const taken = (1 - before) * softness * strength;
        clearness[i] += taken;
        removed += taken;
        if (at === NO_TURN) {
          // Drops don't change the order of glass that is waiting its turn.
          if (wipedAt[i] <= front) wipedAt[i] = NO_TURN;
        } else if (before < 0.05 || wipedAt[i] <= front) {
          wipedAt[i] = at;
        } else {
          // A second wipe moves a spot to the back of the queue. Gradually, so
          // two strokes that overlap don't mist over along a line.
          wipedAt[i] += (at - wipedAt[i]) * softness * strength;
        }
      }
    }
    return removed;
  }

  /** Dabs along a curve so closely that they join into one smooth stroke. */
  function stroke(from: Point, bend: Point, to: Point, radius: number) {
    const spacing = radius / 8;
    const length =
      Math.hypot(bend.x - from.x, bend.y - from.y) +
      Math.hypot(to.x - bend.x, to.y - bend.y);
    const steps = Math.ceil(length / 2);
    let removed = 0;
    let { x, y } = from;
    for (let step = 1; step <= steps; step++) {
      const t = step / steps;
      const nextX = mixCurve(from.x, bend.x, to.x, t);
      const nextY = mixCurve(from.y, bend.y, to.y, t);
      const distance = Math.hypot(nextX - x, nextY - y);
      x = nextX;
      y = nextY;
      path += distance;
      sinceDab += distance;
      if (sinceDab >= spacing) {
        sinceDab -= spacing;
        removed += dab(x, y, radius, 0.45, path);
      }
    }
    return removed;
  }

  function wipe(x: number, y: number, radius: number, enough: number) {
    // First, so mist that is due from a pause doesn't cover this wipe.
    wake();
    const from = pointer ?? { x, y };
    const tapped = !pointer;
    reach = radius;
    pointer = { x, y };
    const distance = Math.hypot(x - from.x, y - from.y);
    const before = path;
    if (tapped) {
      brush = { x, y };
      effort += dab(x, y, radius, 0.97, path);
    } else {
      // Halfway points joined by curves turn the pointer's jumps into one line.
      const halfway = { x: (from.x + x) / 2, y: (from.y + y) / 2 };
      effort += stroke(brush ?? from, from, halfway, radius);
      brush = halfway;
    }
    if (effort > enough) {
      effort = 0;
      rested = 0;
      front = Math.min(front, before);
    }

    // The hand takes the water it passes over with it.
    drops = drops.filter(
      (drop) =>
        drop.age < 0 ||
        distanceToLine(drop.x, drop.y, from.x, from.y, x, y) > radius * 0.5,
    );

    const along = () => {
      const t = Math.random();
      return { x: from.x + (x - from.x) * t, y: from.y + (y - from.y) * t };
    };
    // A tap leaves water behind too, as if it had moved a little.
    const travelled = tapped ? radius : distance;
    sinceBead += travelled;
    for (; sinceBead > 8; sinceBead -= 8) {
      const at = along();
      const angle = Math.random() * Math.PI * 2;
      const reach = Math.sqrt(Math.random()) * radius * 0.6;
      addDrop({
        x: at.x + Math.cos(angle) * reach,
        y: at.y + Math.sin(angle) * reach,
        r: 1.1 + Math.random() ** 2.6 * 4.4,
        age: -0.25 - Math.random() * 0.9,
      });
    }
    // Water pushed to the lower edge is heavy enough to run.
    sinceRunner += travelled;
    for (; sinceRunner > 240; sinceRunner -= 240) {
      const at = along();
      addDrop({
        x: at.x + (Math.random() - 0.5) * radius,
        y: at.y + radius * (0.35 + Math.random() * 0.25),
        r: 3.8 + Math.random() * 2,
        age: -0.3 - Math.random() * 1.6,
        runs: !reducedMotion.matches,
      });
    }
  }

  function moveRunner(drop: Drop, dt: number) {
    // Water sticks, then slips.
    if (Math.random() < dt * 1.6) {
      drop.speed *= Math.random() < 0.5 ? 0.15 : 0.6;
    }
    drop.speed += (18 + drop.r * 17 - drop.speed) * Math.min(1, dt * 1.5);
    const step = drop.speed * dt;
    drop.y += step;
    drop.x += (Math.sin(drop.y * 0.045 + drop.seed * 40) * 0.2 +
        Math.sin(drop.y * 0.13 + drop.seed * 90) * 0.16) *
      step;
    dab(drop.x, drop.y, drop.r + 9, 1 - Math.exp(-step * 0.11), NO_TURN);

    for (const other of drops) {
      if (other === drop || other.age < 0 || other.runs || other.r <= 0) continue;
      const reach = drop.r + other.r;
      const dx = other.x - drop.x;
      const dy = other.y - drop.y;
      if (dy > -drop.r && dx * dx + dy * dy < reach * reach) {
        drop.r = Math.min(7, Math.cbrt(drop.r ** 3 + other.r ** 3));
        other.r = 0;
      }
    }

    drop.shed += step;
    if (drop.shed > 26 + drop.seed * 50) {
      drop.shed = 0;
      const r = drop.r * (0.18 + Math.random() * 0.2);
      drop.r = Math.cbrt(Math.max(0, drop.r ** 3 - r ** 3 * 2.2));
      addDrop({
        x: drop.x + (Math.random() - 0.5) * drop.r * 0.7,
        y: drop.y - drop.r * 2.4,
        r,
        life: 4 + Math.random() * 4,
      });
    }
    if (drop.r < 1.7) drop.runs = false;
  }

  /**
   * Averages the wiping order over nearby clear glass, so strokes that lie side
   * by side blend into each other as they mist over.
   */
  function blendOrder() {
    const order = new Float32Array(clearness.length);
    const weight = new Float32Array(clearness.length);
    for (let i = 0; i < clearness.length; i++) {
      if (wipedAt[i] <= front) continue;
      weight[i] = clearness[i];
      order[i] = (wipedAt[i] - front) * weight[i];
    }
    for (const values of [order, weight]) {
      for (let pass = 0; pass < 2; pass++) {
        for (let row = 0; row < rows; row++) {
          boxBlur(values, row * columns, 1, columns, BLEND);
        }
        for (let column = 0; column < columns; column++) {
          boxBlur(values, column, columns, rows, BLEND);
        }
      }
    }
    for (let i = 0; i < clearness.length; i++) {
      if (wipedAt[i] > front && weight[i] > 0.001) {
        wipedAt[i] = front + order[i] / weight[i];
      }
    }
  }

  /** Starts the front where the oldest clear glass is. */
  function sendFront() {
    blendOrder();
    let oldest = path;
    for (let i = 0; i < clearness.length; i++) {
      if (clearness[i] > 0 && wipedAt[i] > front) {
        oldest = Math.min(oldest, wipedAt[i]);
      }
    }
    front = Math.max(front, oldest);
    frontSpeed = Math.max(width / CROSSING_TIME, (path - front) / LONGEST_WAVE);
  }

  /**
   * Lets mist return and drops age by the time that really passed. It isn't
   * capped like the motion is, so slow computers and pauses don't delay it.
   */
  function settle(seconds: number) {
    let active = true;
    for (
      let left = Math.min(seconds, LONGEST_PAUSE);
      left > 0.0001 && active;
      left -= STEP
    ) {
      active = condense(Math.min(left, STEP));
    }
    for (let i = 0; i < clearness.length; i++) {
      gridPixels[i * 2] = clearness[i] * 255;
    }
    for (const drop of drops) drop.age += seconds;
    return active;
  }

  /** One short step of the mist. Returns whether any glass is still clear. */
  function condense(dt: number) {
    rested += dt;
    effort *= Math.exp(-dt * 2);
    const resting = rested > WIPING_PAUSE;
    if (resting) {
      if (!frontSpeed) sendFront();
      front += frontSpeed * dt;
    } else {
      frontSpeed = 0;
    }

    let active = false;
    for (let i = 0; i < clearness.length; i++) {
      const clear = clearness[i];
      if (clear === 0) continue;
      active = true;
      if (wipedAt[i] >= front && wipedAt[i] !== NO_TURN) continue;
      const next =
        clear - dt * CONDENSE_RATE * (CONDENSE_START + clear * (1 - clear));
      clearness[i] = next < 0.004 ? 0 : next;
    }
    if (active && resting) creep(CREEP * dt);
    return active;
  }

  /** Evens out neighbouring squares a little. */
  function creep(amount: number) {
    spread.set(clearness);
    for (let row = 0; row < rows; row++) {
      const above = row > 0 ? -columns : 0;
      const below = row < rows - 1 ? columns : 0;
      for (let column = 0; column < columns; column++) {
        const i = row * columns + column;
        const left = column > 0 ? -1 : 0;
        const right = column < columns - 1 ? 1 : 0;
        const around =
          spread[i + left] + spread[i + right] + spread[i + above] + spread[i + below];
        if (around === 0 && spread[i] === 0) continue;
        clearness[i] += amount * (around - 4 * spread[i]);
      }
    }
  }

  /** Moves the water. */
  function flow(dt: number) {
    if (!reducedMotion.matches) {
      // Now and then a drop runs by itself, which hints that the glass is wet.
      untilNextDrip -= dt;
      if (untilNextDrip <= 0) {
        untilNextDrip = 7 + Math.random() * 6;
        addDrop({
          x: width * (0.04 + Math.random() * 0.92),
          y: height * Math.random() * 0.35,
          r: 3.6 + Math.random() * 1.8,
          runs: true,
        });
      }
    }

    // Beads left behind while this runs are picked up on the next frame.
    for (let i = drops.length - 1; i >= 0; i--) {
      const drop = drops[i];
      if (drop.runs && drop.age > 0) moveRunner(drop, dt);
    }
    drops = drops.filter(
      (drop) =>
        drop.r > 0 &&
        drop.y < height + 20 &&
        (drop.runs || drop.age < drop.life),
    );
  }

  function draw() {
    if (!gl) return;
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.LUMINANCE_ALPHA,
      columns,
      rows,
      0,
      gl.LUMINANCE_ALPHA,
      gl.UNSIGNED_BYTE,
      gridPixels,
    );

    gl.disable(gl.BLEND);
    gl.useProgram(glass);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.enableVertexAttribArray(positionAt);
    gl.vertexAttribPointer(positionAt, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.disableVertexAttribArray(positionAt);

    let count = 0;
    for (const drop of drops) {
      if (drop.age <= 0) continue;
      const forming = drop.runs ? 1 : Math.min(1, drop.age / 0.5);
      const drying = drop.runs ? 1 : Math.min(1, (drop.life - drop.age) / 3);
      const r = drop.r * Math.sqrt(forming * Math.max(0, drying));
      if (r < 0.3) continue;
      dropData.set(
        [drop.x, drop.y, r, 1.08 + Math.min(0.75, drop.speed / 130), drop.seed],
        count * FLOATS_PER_DROP,
      );
      count++;
    }
    if (!count) return;
    gl.enable(gl.BLEND);
    gl.useProgram(water);
    gl.bindBuffer(gl.ARRAY_BUFFER, dropBuffer);
    gl.bufferSubData(
      gl.ARRAY_BUFFER,
      0,
      dropData.subarray(0, count * FLOATS_PER_DROP),
    );
    gl.enableVertexAttribArray(dropAt);
    gl.enableVertexAttribArray(shapeAt);
    const stride = FLOATS_PER_DROP * 4;
    gl.vertexAttribPointer(dropAt, 3, gl.FLOAT, false, stride, 0);
    gl.vertexAttribPointer(shapeAt, 2, gl.FLOAT, false, stride, 12);
    gl.drawArrays(gl.POINTS, 0, count);
    gl.disableVertexAttribArray(dropAt);
    gl.disableVertexAttribArray(shapeAt);
  }

  function tick(now: number) {
    const elapsed = Math.max(0, now - last) / 1000;
    last = Math.max(last, now);
    const misting = settle(elapsed);
    flow(Math.min(0.05, elapsed));
    draw();
    const active = misting || drops.length > 0 || !reducedMotion.matches;
    frame = active && visible ? requestAnimationFrame(tick) : 0;
  }

  function wake() {
    if (frame || !visible || !width) return;
    // Catches up on the time spent off screen or idle.
    const now = performance.now();
    settle((now - last) / 1000);
    last = now;
    frame = requestAnimationFrame(tick);
  }

  /** Marks the squares close to text, which the shaders keep dark enough. */
  function measureText() {
    const box = host.getBoundingClientRect();
    const range = document.createRange();
    const texts = Array.from(host.querySelectorAll("a, p"), (element) => {
      range.selectNodeContents(element);
      const rect = range.getBoundingClientRect();
      return {
        left: rect.left - box.left,
        right: rect.right - box.left,
        top: rect.top - box.top,
        bottom: rect.bottom - box.top,
      };
    });
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const x = (column + 0.5) * CELL;
        const y = (row + 0.5) * CELL;
        let nearest = Infinity;
        for (const text of texts) {
          const dx = Math.max(text.left - x, 0, x - text.right);
          const dy = Math.max(text.top - y, 0, y - text.bottom);
          nearest = Math.min(nearest, Math.hypot(dx, dy));
        }
        const t = Math.min(1, Math.max(0, (nearest - 12) / 170));
        gridPixels[(row * columns + column) * 2 + 1] =
          255 * (1 - t * t * (3 - 2 * t));
      }
    }
  }

  function resize() {
    if (!gl || !glass || !water) return;
    const { offsetWidth, offsetHeight } = host;
    if (!offsetWidth || !offsetHeight) return;
    if (offsetWidth !== width || offsetHeight !== height) {
      width = offsetWidth;
      height = offsetHeight;
      columns = Math.ceil(width / CELL);
      rows = Math.ceil(height / CELL);
      clearness = new Float32Array(columns * rows);
      spread = new Float32Array(columns * rows);
      wipedAt = new Float32Array(columns * rows);
      gridPixels = new Uint8Array(columns * rows * 2);
      drops = [];

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      for (const program of [glass, water]) {
        gl.useProgram(program);
        gl.uniform2f(gl.getUniformLocation(program, "uSize"), width, height);
        gl.uniform1f(gl.getUniformLocation(program, "uDpr"), dpr);
        gl.uniform2f(gl.getUniformLocation(program, "uCells"), columns, rows);
      }
    }
    measureText();
    draw();
    canvas.dataset.ready = "true";
    wake();
  }

  function wipeAt(
    { clientX, clientY }: { clientX: number; clientY: number },
    radius: number,
    enough: number,
  ) {
    const box = host.getBoundingClientRect();
    wipe(clientX - box.left, clientY - box.top, radius, enough);
  }
  function handlePointer(event: PointerEvent) {
    // Fingers are handled below: once a page scrolls, the browser stops sending
    // pointer events for them.
    if (event.pointerType !== "touch") {
      wipeAt(event, CURSOR_REACH, CURSOR_EFFORT);
    }
  }
  function handleTouch(event: TouchEvent) {
    const touch = event.touches[0];
    if (event.type === "touchstart") lift();
    if (touch) wipeAt(touch, FINGER_REACH, FINGER_EFFORT);
  }
  function handleLeave(event: PointerEvent) {
    // Carries the wipe past the edge, so a quick exit leaves no mist behind.
    handlePointer(event);
    lift();
  }
  function lift() {
    // The smoothed stroke stops short of the pointer, so finish it.
    if (pointer && brush) stroke(brush, brush, pointer, reach);
    pointer = null;
    brush = null;
  }
  function handleLost() {
    // The CSS mist underneath takes over.
    delete canvas.dataset.ready;
    stop();
  }

  const sizes = new ResizeObserver(resize);
  sizes.observe(host);
  const views = new IntersectionObserver((entries) => {
    // Several can arrive at once after a quick scroll. The last is current.
    visible = entries[entries.length - 1].isIntersecting;
    if (!visible) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    wake();
  });
  views.observe(host);
  // Text moves when the web font replaces the fallback.
  let stopped = false;
  document.fonts.ready.then(() => {
    if (!stopped) resize();
  });

  // Passive, so wiping never holds up scrolling.
  const passive = { passive: true };
  host.addEventListener("pointermove", handlePointer, passive);
  host.addEventListener("pointerleave", handleLeave);
  host.addEventListener("touchstart", handleTouch, passive);
  host.addEventListener("touchmove", handleTouch, passive);
  host.addEventListener("touchend", lift);
  host.addEventListener("touchcancel", lift);
  canvas.addEventListener("webglcontextlost", handleLost);

  function stop() {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(frame);
    sizes.disconnect();
    views.disconnect();
    host.removeEventListener("pointermove", handlePointer);
    host.removeEventListener("pointerleave", handleLeave);
    host.removeEventListener("touchstart", handleTouch);
    host.removeEventListener("touchmove", handleTouch);
    host.removeEventListener("touchend", lift);
    host.removeEventListener("touchcancel", lift);
    canvas.removeEventListener("webglcontextlost", handleLost);
    gl?.deleteTexture(grid);
    gl?.deleteBuffer(quad);
    gl?.deleteBuffer(dropBuffer);
    gl?.deleteProgram(glass);
    gl?.deleteProgram(water);
  }
  return stop;
}

/** Averages one line of a grid over `reach` squares each way, in place. */
function boxBlur(
  values: Float32Array,
  start: number,
  stride: number,
  length: number,
  reach: number,
) {
  const line = new Float32Array(length);
  let sum = 0;
  for (let i = 0; i < length; i++) line[i] = values[start + i * stride];
  for (let i = 0; i < Math.min(reach, length); i++) sum += line[i];
  for (let i = 0; i < length; i++) {
    if (i + reach < length) sum += line[i + reach];
    if (i - reach - 1 >= 0) sum -= line[i - reach - 1];
    values[start + i * stride] = sum / (2 * reach + 1);
  }
}

/** A point on a quadratic curve from a to b that leans towards the bend. */
function mixCurve(a: number, bend: number, b: number, t: number) {
  return (1 - t) * ((1 - t) * a + t * bend) + t * ((1 - t) * bend + t * b);
}

function distanceToLine(
  x: number,
  y: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
) {
  const dx = bx - ax;
  const dy = by - ay;
  const length = dx * dx + dy * dy;
  const t = length
    ? Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / length))
    : 0;
  return Math.hypot(x - ax - dx * t, y - ay - dy * t);
}

export function MistyGlass() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    if (window.matchMedia("(prefers-reduced-transparency: reduce)").matches) {
      return;
    }
    return startGlass(host, canvas);
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="misty-glass-canvas" />;
}
