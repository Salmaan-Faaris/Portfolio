const vertexSource = `
attribute vec2 aPosition;
void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }
`;

// Analytic light fields, not a video or a heavy 3D scene. Work stays on the GPU.
const fragmentSource = `
precision mediump float;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uHover;
uniform float uTime;
uniform float uLight;
uniform float uScroll;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec3 palette(float x) {
  return mix(vec3(.54,.29,.97), vec3(.12,.77,.91), smoothstep(-.6,.8,x));
}
void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  float aspect = uResolution.x / uResolution.y;
  vec2 p = (uv - .5) * vec2(aspect, 1.0);
  float t = uTime;
  vec2 offset = (uPointer - .5) * vec2(.23,.14) * uHover;
  vec2 cursor = (uPointer - .5) * vec2(aspect, 1.0);
  vec3 base = mix(vec3(.043,.051,.086), vec3(.961,.965,.984), uLight);
  vec3 energy = vec3(0.0);

  // A sculpted orbital-silk halo: moving highlights make the ribbons feel dimensional.
  vec2 q = p - vec2(aspect * .26, .025 + sin(uScroll * 2.0) * .04) - offset;
  float rotation = -.48 + sin(t * .07) * .13 + (uPointer.x - .5) * .15 * uHover;
  q = mat2(cos(rotation),-sin(rotation),sin(rotation),cos(rotation)) * q;
  q *= vec2(.88, 1.48);
  float angle = atan(q.y, q.x);
  float radius = length(q);
  float contour = .39 + sin(angle * 3.0 + t * .16) * .035 + cos(angle * 5.0 - t * .1) * .018;
  float distance = radius - contour;
  float illumination = .45 + .55 * pow(.5 + .5 * sin(angle * 2.0 - t * .22), 2.0);
  float silk = pow(.5 + .5 * cos(distance * 430.0 + sin(angle * 4.0 + t * .1) * 2.0), 14.0);
  float body = exp(-abs(distance) * 31.0) * .24;
  float fibers = silk * exp(-abs(distance) * 30.0) * .28;
  float rim = exp(-abs(distance + .018) * 170.0) * .35;
  float halo = exp(-abs(distance) * 7.0) * .055;
  energy += palette(sin(angle + t * .08)) * ((body + fibers + rim) * illumination + halo);

  // Long, luminous ribbons pass beneath the composition, with no hard viewport edge.
  for (int i = 0; i < 3; i++) {
    float k = float(i);
    float path = -.27 + .13 * sin(p.x * 2.7 + t * .10 + k * .3)
      + .065 * cos(p.x * 4.3 - t * .08 + k * .5) + k * .034;
    path += exp(-pow(p.x - cursor.x, 2.0) * 7.0) * (cursor.y + .27) * .28 * uHover;
    float d = p.y - path;
    float envelope = exp(-d * d * 520.0);
    float threads = pow(.5 + .5 * sin(d * 490.0 + p.x * 2.0 + t * .14), 18.0);
    float edge = exp(-abs(d) * 185.0);
    float sweep = .35 + .65 * pow(.5 + .5 * sin(p.x * 2.0 - t * .18 + k), 3.0);
    energy += palette(p.x + k * .4) * (threads * envelope * .14 + edge * .10) * sweep;
  }

  float mist = exp(-length((p - vec2(aspect * .23, .14)) * vec2(.9,1.3)) * 2.3);
  energy += vec3(.14,.13,.35) * mist * .17;
  vec2 cursorDelta = p - cursor;
  float cursorGlow = exp(-dot(cursorDelta, cursorDelta) * 14.0);
  energy += palette(cursorDelta.x * 3.0) * cursorGlow * .14 * uHover;
  vec2 starGrid = uv * uResolution / 92.0;
  vec2 cell = floor(starGrid);
  float seed = hash(cell);
  vec2 starOffset = vec2(seed, hash(cell + 9.3)) * .6 - .3;
  float starDistance = length(fract(starGrid) - .5 - starOffset);
  float stars = (1.0 - smoothstep(.004,.018,starDistance)) * step(.68,seed)
    * (.3 + .7 * pow(.5 + .5 * sin(t * .45 + seed * 20.0), 2.0));
  energy += vec3(.58,.7,.95) * stars * .55;
  energy *= mix(.65, 1.0, smoothstep(.5, 1.0, aspect));

  vec3 dark = base + energy;
  vec3 light = base - energy * vec3(.32,.37,.18);
  gl_FragColor = vec4(mix(dark, light, uLight), 1.0);
}
`;

export default function startAurora(canvas) {
  canvas.parentElement.dataset.renderer = 'fallback';
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' });
  if (!gl) return () => {};
  const shaders = [];
  const shader = (type, source) => {
    const result = gl.createShader(type);
    gl.shaderSource(result, source); gl.compileShader(result);
    if (!gl.getShaderParameter(result, gl.COMPILE_STATUS)) { gl.deleteShader(result); return null; }
    shaders.push(result); return result;
  };
  const vertex = shader(gl.VERTEX_SHADER, vertexSource);
  const fragment = shader(gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertex || !fragment) { shaders.forEach(s => gl.deleteShader(s)); return () => {}; }
  const program = gl.createProgram();
  gl.attachShader(program, vertex); gl.attachShader(program, fragment); gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    shaders.forEach(s => gl.deleteShader(s)); gl.deleteProgram(program); return () => {};
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'aPosition');
  gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const uniforms = Object.fromEntries(['Resolution','Pointer','Hover','Time','Light','Scroll'].map(name => [name, gl.getUniformLocation(program, `u${name}`)]));
  let frame;
  let previous = 0;
  let lost = false;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const pointer = { x: .7, y: .5, targetX: .7, targetY: .5, hover: 0, targetHover: 0 };
  let motionTime = performance.now() / 1000;
  let previousDraw = performance.now();
  const draw = now => {
    if (lost) return;
    pointer.x += ((reduced.matches ? .7 : pointer.targetX) - pointer.x) * .09;
    pointer.y += ((reduced.matches ? .5 : pointer.targetY) - pointer.y) * .09;
    pointer.hover += ((reduced.matches || !fine.matches ? 0 : pointer.targetHover) - pointer.hover) * .1;
    motionTime += Math.min((now - previousDraw) / 1000, .1) * (reduced.matches ? .15 : 1);
    previousDraw = now;
    gl.uniform2f(uniforms.Resolution, canvas.width, canvas.height);
    gl.uniform2f(uniforms.Pointer, pointer.x, pointer.y);
    gl.uniform1f(uniforms.Hover, pointer.hover);
    gl.uniform1f(uniforms.Time, motionTime);
    gl.uniform1f(uniforms.Light, document.documentElement.dataset.theme === 'light' ? 1 : 0);
    gl.uniform1f(uniforms.Scroll, window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const loop = now => {
    if (now - previous >= (innerWidth < 600 ? 32 : 15)) { draw(now); previous = now; }
    frame = requestAnimationFrame(loop);
  };
  const resize = () => {
    // Cap fragment workload independently of device pixel density.
    const budget = innerWidth < 600 ? 650_000 : 1_200_000;
    const ratio = Math.min(devicePixelRatio || 1, innerWidth < 600 ? 1 : 1.25, Math.sqrt(budget / (innerWidth * innerHeight)));
    canvas.width = Math.round(innerWidth * ratio); canvas.height = Math.round(innerHeight * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height); draw(performance.now());
  };
  const visibility = () => { cancelAnimationFrame(frame); previousDraw = performance.now(); if (!document.hidden && !lost) frame = requestAnimationFrame(loop); };
  const move = event => {
    if (!fine.matches || event.pointerType === 'touch') return;
    pointer.targetX = event.clientX / innerWidth; pointer.targetY = 1 - event.clientY / innerHeight; pointer.targetHover = 1;
  };
  const leave = () => { pointer.targetHover = 0; };
  const contextLost = event => { event.preventDefault(); lost = true; cancelAnimationFrame(frame); canvas.parentElement.dataset.renderer = 'fallback'; };
  canvas.parentElement.dataset.renderer = 'webgl';
  resize(); visibility();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', move, { passive: true });
  document.addEventListener('pointerleave', leave);
  document.addEventListener('visibilitychange', visibility);
  canvas.addEventListener('webglcontextlost', contextLost);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize); window.removeEventListener('pointermove', move);
    document.removeEventListener('pointerleave', leave);
    document.removeEventListener('visibilitychange', visibility); canvas.removeEventListener('webglcontextlost', contextLost);
    gl.deleteBuffer(buffer); shaders.forEach(s => gl.deleteShader(s)); gl.deleteProgram(program);
  };
}
