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
 * Mist returns in the order it was wiped: a front follows the path of the wipe,
 * and each spot mists over once the front has passed it.
 */
/** Seconds for one spot to mist over. */
const RETURN_TIME = 1.4;
/** Seconds for the front to follow a wipe across the full width, at most. */
const CROSSING_TIME = 2.4;
/** Seconds for the front to follow the whole wipe, however long it was. */
const LONGEST_WAVE = 3.8;
/**
 * The front waits this long after someone last took mist off. That covers
 * lifting a finger between swipes, so clearing all of the glass is possible.
 * Moving over glass that is already clear doesn't count, or mist would never
 * return under a cursor.
 */
const WIPING_PAUSE = 0.8;
/**
 * Mist squares a wipe must clear for it to count. An idling cursor stays below
 * its limit. Fingers don't idle, and their swipes are shorter.
 */
const CURSOR_EFFORT = 260;
const FINGER_EFFORT = 40;
/** Clearness of a running drop's trail. Above 1, so it lingers for a moment. */
const TRAIL = 1.8;
/** Marks trails, which mist over by themselves instead of waiting in order. */
const NO_TURN = -1;
/** How far a wipe reaches from the cursor or finger, in CSS px. */
const CURSOR_REACH = 70;
const FINGER_REACH = 50;
const MAX_DROPS = 700;
const FLOATS_PER_DROP = 5;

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
    f = f * f * (3.0 - 2.0 * f);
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
    vec2 uv = p / uSize;
    vec4 grid = texture2D(uGrid, uv);
    float clear = grid.r * 2.0;

    // Uneven edges, the way a hand leaves them.
    float ragged = noise(p * 0.05) * 0.65 + noise(p * 0.16) * 0.35 - 0.5;
    clear += ragged * 0.16 * smoothstep(0.0, 0.5, clear);
    float wiped = smoothstep(0.05, 0.95, clear);

    float dither = hash(gl_FragCoord.xy) - 0.5;

    float cloud = noise(p * 0.006 + 3.0) * 0.6 + noise(p * 0.019) * 0.4;
    vec3 mist = mix(vec3(0.185, 0.188, 0.192), vec3(0.262, 0.266, 0.27), cloud);
    // Frostier away from the text.
    mist = mix(mist * 1.28 + 0.02, mist, grid.a);
    // Turned, so the squares the beads sit in never line up into rows.
    float grain = beads(mat2(0.80, 0.60, -0.60, 0.80) * p, 3.2)
      + 0.8 * beads(mat2(0.39, -0.92, 0.92, 0.39) * p, 5.3);
    mist += grain * 0.06 + dither * 0.018;

    // Water gathers in a thin bright line where the mist stops.
    float rim = wiped * (1.0 - wiped) * 4.0;
    float cover = 1.0 - wiped;
    vec3 color = capped(mist, grid.a) * cover + rim * 0.02;

    // See-through where it's wiped, so the page itself is what shows.
    gl_FragColor = vec4(color, max(cover, rim * 0.02));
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
    float edge = 1.0 / (vRadius * uDpr);
    float alpha = 1.0 - smoothstep(1.0 - edge, 1.0 + edge, d);
    if (alpha <= 0.0) discard;

    // A drop is a tiny lens. It shows the dark page, lit along its lower edge.
    vec3 color = vec3(0.075, 0.076, 0.08) + 0.09 * max(q.y, 0.0);
    float inside = clamp(1.0 - d * d, 0.0, 1.0);
    color += vec3(0.44, 0.445, 0.45) * smoothstep(-0.1, 1.0, q.y) * (1.0 - inside * 0.6);
    color *= mix(0.45, 1.0, smoothstep(0.0, 0.45, inside + max(q.y, 0.0) * 0.5));
    float glint = 1.0 - smoothstep(0.0, 0.34, length(q - vec2(-0.34, -0.42)));
    color += glint * 0.85;

    float nearText = texture2D(uGrid, (vCenter + offset) / uSize).a;
    gl_FragColor = vec4(capped(color, nearText) * alpha, alpha);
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
  /** How clear each square is, from 0 (misted) to 1, or TRAIL. */
  let clearness = new Float32Array(0);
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
  let pointer: { x: number; y: number } | null = null;
  /** Seconds since a wipe last took off a fair amount of mist. */
  let rested = WIPING_PAUSE;
  let effort = 0;
  let sinceBead = 0;
  let sinceRunner = 0;

  function addDrop(drop: Partial<Drop> & Pick<Drop, "x" | "y" | "r">) {
    if (drops.length >= MAX_DROPS) return;
    drops.push({
      age: 0,
      life: 5 + Math.random() * 4,
      speed: 0,
      runs: false,
      shed: 0,
      seed: Math.random(),
      ...drop,
    });
  }

  /**
   * Clears a soft-edged line from a to b, and marks it as wiped at that point of
   * the path. Returns how much mist came off.
   */
  function clearLine(
    ax: number,
    ay: number,
    bx: number,
    by: number,
    radius: number,
    amount: number,
    at: number,
  ) {
    let removed = 0;
    const fromX = Math.max(0, Math.floor((Math.min(ax, bx) - radius) / CELL));
    const toX = Math.min(columns - 1, Math.ceil((Math.max(ax, bx) + radius) / CELL));
    const fromY = Math.max(0, Math.floor((Math.min(ay, by) - radius) / CELL));
    const toY = Math.min(rows - 1, Math.ceil((Math.max(ay, by) + radius) / CELL));
    for (let row = fromY; row <= toY; row++) {
      for (let column = fromX; column <= toX; column++) {
        const distance = distanceToLine(
          (column + 0.5) * CELL,
          (row + 0.5) * CELL,
          ax,
          ay,
          bx,
          by,
        );
        if (distance >= radius) continue;
        // Trails are only a few squares wide, so they need the softer edge.
        const slope = amount === TRAIL ? 1.2 : 3.2;
        const falloff = Math.min(1, (1 - distance / radius) * slope);
        const i = row * columns + column;
        const before = clearness[i];
        // Drops don't change the order of glass that is waiting its turn.
        if (amount === TRAIL && before > 0.5 && wipedAt[i] > front) continue;
        const after = Math.max(before, amount * falloff);
        clearness[i] = after;
        removed += Math.max(0, Math.min(1, after) - before);
        // A second wipe moves a spot to the back of the queue, but the faint
        // edge of a stroke doesn't.
        if (after > before || falloff === 1) wipedAt[i] = at;
      }
    }
    return removed;
  }

  function wipe(x: number, y: number, radius: number, enough: number) {
    // First, so mist that is due from a pause doesn't cover this wipe.
    wake();
    const from = pointer ?? { x, y };
    const tapped = !pointer;
    pointer = { x, y };
    const distance = Math.hypot(x - from.x, y - from.y);
    const before = path;
    path += distance;
    effort += clearLine(from.x, from.y, x, y, radius, 1, path);
    if (effort > enough) {
      effort = 0;
      rested = 0;
      front = Math.min(front, before);
    }

    // The hand takes the water it passes over with it.
    drops = drops.filter(
      (drop) =>
        drop.age < 0 ||
        distanceToLine(drop.x, drop.y, from.x, from.y, x, y) > radius * 0.7,
    );

    const along = () => {
      const t = Math.random();
      return { x: from.x + (x - from.x) * t, y: from.y + (y - from.y) * t };
    };
    // A tap leaves water behind too, as if it had moved a little.
    const travelled = tapped ? radius : distance;
    sinceBead += travelled;
    for (; sinceBead > 7; sinceBead -= 7) {
      const at = along();
      const angle = Math.random() * Math.PI * 2;
      const reach = Math.sqrt(Math.random()) * radius * 0.95;
      addDrop({
        x: at.x + Math.cos(angle) * reach,
        y: at.y + Math.sin(angle) * reach,
        r: 1.1 + Math.random() ** 2.6 * 4.4,
        age: -0.25 - Math.random() * 0.9,
      });
    }
    // Water pushed to the lower edge is heavy enough to run.
    sinceRunner += travelled;
    for (; sinceRunner > 120; sinceRunner -= 120) {
      const at = along();
      addDrop({
        x: at.x + (Math.random() - 0.5) * radius,
        y: at.y + radius * (0.55 + Math.random() * 0.35),
        r: 3.8 + Math.random() * 2.8,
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
    const fromX = drop.x;
    const fromY = drop.y;
    const step = drop.speed * dt;
    drop.y += step;
    drop.x += (Math.sin(drop.y * 0.045 + drop.seed * 40) * 0.2 +
        Math.sin(drop.y * 0.13 + drop.seed * 90) * 0.16) *
      step;
    clearLine(fromX, fromY, drop.x, drop.y, drop.r + CELL * 1.6, TRAIL, NO_TURN);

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
    if (drop.shed > 9 + drop.seed * 14) {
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

  /** Starts the front where the oldest clear glass is. */
  function sendFront() {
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
    const moving = seconds - Math.min(seconds, Math.max(0, WIPING_PAUSE - rested));
    rested += seconds;
    effort *= Math.exp(-seconds * 2);
    if (moving > 0) {
      if (!frontSpeed) sendFront();
      front += frontSpeed * moving;
    } else {
      frontSpeed = 0;
    }
    let active = false;
    for (let i = 0; i < clearness.length; i++) {
      if (clearness[i] > 0) {
        // Only for the time since the front passed, in case this is a long step.
        let passed = 0;
        if (wipedAt[i] === NO_TURN) {
          passed = seconds;
        } else if (front > wipedAt[i]) {
          passed = frontSpeed
            ? Math.min(moving, (front - wipedAt[i]) / frontSpeed)
            : seconds;
        }
        clearness[i] = Math.max(0, clearness[i] - passed / RETURN_TIME);
        active = true;
      }
      gridPixels[i * 2] = clearness[i] * 127.5;
    }
    for (const drop of drops) drop.age += seconds;
    return active;
  }

  /** Moves the water. */
  function flow(dt: number) {
    if (!reducedMotion.matches) {
      // Now and then a drop runs by itself, which hints that the glass is wet.
      untilNextDrip -= dt;
      if (untilNextDrip <= 0) {
        untilNextDrip = 3.5 + Math.random() * 4;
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
    if (event.type === "touchstart") pointer = null;
    if (touch) wipeAt(touch, FINGER_REACH, FINGER_EFFORT);
  }
  function handleLeave(event: PointerEvent) {
    // Carries the wipe past the edge, so a quick exit leaves no mist behind.
    handlePointer(event);
    lift();
  }
  function lift() {
    pointer = null;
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
