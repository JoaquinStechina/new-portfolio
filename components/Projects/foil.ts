import type { Foil } from "@/src/types/ProjectProps";

/** Order matches the `uKind` branches in the fragment shader. */
const KINDS: Foil[] = ["rays", "bars", "shards", "waves", "confetti"];

const VERTEX = `
attribute vec2 a;
varying vec2 v;
void main() { v = a * .5 + .5; gl_Position = vec4(a, 0., 1.); }`;

/*
 * Holographic foil. The sheet is cut into facets (rays, bars, shards, waves or
 * confetti); each facet has its own grating phase, so it lights up at a
 * different tilt and splits white light into its own slice of the spectrum.
 */
const FRAGMENT = `
precision highp float;
varying vec2 v;
uniform vec2 uTilt;
uniform float uAspect;
uniform float uKind;
uniform float uSeed;
uniform vec2 uPicture;

float hash(vec2 p) {
  p = fract((p + uSeed * 1.37) * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
vec3 spectrum(float h) {
  return .58 + .42 * cos(6.28318 * (h + vec3(0., .33, .67)));
}

void main() {
  vec2 p = vec2(v.x, (1. - v.y) * uAspect);
  float phase = 0.;
  float cut = 1.;
  // Each card is cut a little differently: angle and scale follow its seed
  float turnBy = sin(uSeed * 2.4) * .5;
  vec2 q = mat2(cos(turnBy), -sin(turnBy), sin(turnBy), cos(turnBy)) * p;
  float size = 1. + sin(uSeed * 1.7) * .22;

  if (uKind < .5) {
    vec2 c = p - vec2(.5 + sin(uSeed) * .3, (.46 + cos(uSeed * 1.9) * .22) * uAspect);
    float ray = atan(c.y, c.x) / 6.28318 * floor(36. * size);
    phase = hash(vec2(floor(ray), 3.)) + length(c) * .35;
    cut = smoothstep(0., .08, abs(fract(ray) - .5) * 2. * length(c) * 3.);
  } else if (uKind < 1.5) {
    float bar = (q.x + q.y * .55) * 15. * size;
    phase = hash(vec2(floor(bar), 7.)) * .8 + p.y * .3;
    cut = smoothstep(0., .1, .5 - abs(fract(bar) - .5));
  } else if (uKind < 2.5) {
    vec2 g = q * 7. * size;
    vec2 id = floor(g);
    vec2 f = fract(g);
    float side = mod(id.x + id.y, 2.) < 1. ? step(f.x, f.y) : step(1. - f.x, f.y) + 2.;
    phase = hash(id + side * 17.);
  } else if (uKind < 3.5) {
    float w = q.y * 13. * size + sin(q.x * 9. + q.y * 3.) * .9;
    phase = hash(vec2(floor(w), 11.)) * .7 + p.x * .45;
    cut = smoothstep(0., .12, .5 - abs(fract(w) - .5));
  } else {
    vec2 g = q * 9. * size;
    vec2 id = floor(g);
    float r = hash(id);
    vec2 o = vec2(hash(id + 4.), hash(id + 9.)) * .4 + .3;
    phase = r;
    cut = .22 + .78 * smoothstep(.03, 0., length(fract(g) - o) - .12 - r * .16);
  }

  float turn = uTilt.x * .85 + uTilt.y * .6;
  float lit = .5 + .5 * cos(6.28318 * (phase + turn + dot(p, vec2(.22, .16))));
  lit = pow(lit, 2.6) * cut;

  vec2 light = vec2(.5 + uTilt.x * .55, (.42 + uTilt.y * .5) * uAspect);
  float near = exp(-dot(p - light, p - light) * 3.2);
  float glare = exp(-dot(p - light, p - light) * 13.) * .34;

  vec3 color = mix(spectrum(phase * .55 + turn * 1.1 + p.x * .5 + p.y * .3), vec3(1.), glare);
  float alpha = clamp(lit * (.24 + near * .62) + glare, 0., .88);

  // The project is the picture: over the art window the foil steps back
  vec2 inset = smoothstep(.034, .054, vec2(p.x, 1. - p.x));
  float art = inset.x * inset.y
    * smoothstep(uPicture.x - .01, uPicture.x + .01, p.y)
    * (1. - smoothstep(uPicture.y - .01, uPicture.y + .01, p.y));
  alpha *= 1. - art * .78;
  gl_FragColor = vec4(color * alpha, alpha);
}`;

export interface FoilSheet {
  canvas: HTMLCanvasElement;
  /**
   * The seed makes two cards with the same foil differ. `picture` is where the
   * art starts and ends, measured down the card in card widths.
   */
  setFoil: (foil: Foil, seed: number, picture?: [number, number]) => void;
  draw: (tiltX: number, tiltY: number) => void;
  /** Leave a still print of the current foil in this element. */
  print: (host: Element) => void;
  dispose: () => void;
}

/** One WebGL sheet, moved from card to card. Null when WebGL is unavailable. */
export function createFoilSheet(): FoilSheet | null {
  if (typeof WebGLRenderingContext === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.className = "foil-sheet";
  canvas.width = 480;
  canvas.height = 696;
  canvas.setAttribute("aria-hidden", "true");

  const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
  if (!gl) return null;

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uTilt = gl.getUniformLocation(program, "uTilt");
  const uKind = gl.getUniformLocation(program, "uKind");
  const uSeed = gl.getUniformLocation(program, "uSeed");
  const uPicture = gl.getUniformLocation(program, "uPicture");
  gl.uniform1f(gl.getUniformLocation(program, "uAspect"), canvas.height / canvas.width);

  const draw = (tiltX: number, tiltY: number) => {
    gl.uniform2f(uTilt, tiltX, tiltY);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  return {
    canvas,
    setFoil: (foil, seed, picture = [-2, -1]) => {
      gl.uniform2f(uPicture, ...picture);
      gl.uniform1f(uKind, KINDS.indexOf(foil));
      gl.uniform1f(uSeed, seed);
    },
    draw,
    print: (host) => {
      const still = document.createElement("canvas");
      still.className = "foil-still";
      still.width = canvas.width / 2;
      still.height = canvas.height / 2;
      draw(-0.2, -0.35);
      still.getContext("2d")?.drawImage(canvas, 0, 0, still.width, still.height);
      host.querySelector(".foil-still")?.remove();
      host.prepend(still);
    },
    dispose: () => {
      canvas.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
