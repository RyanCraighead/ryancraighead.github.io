const Z = `precision highp float;\r
precision mediump sampler2D;\r
attribute vec2 aPosition;\r
varying vec2 vUv;\r
varying vec2 vL;\r
varying vec2 vR;\r
varying vec2 vT;\r
varying vec2 vB;\r
uniform vec2 texelSize;\r
void main() {\r
  vUv = aPosition * 0.5 + 0.5;\r
  vL = vUv - vec2(texelSize.x, 0.0);\r
  vR = vUv + vec2(texelSize.x, 0.0);\r
  vT = vUv + vec2(0.0, texelSize.y);\r
  vB = vUv - vec2(0.0, texelSize.y);\r
  gl_Position = vec4(aPosition, 0.0, 1.0);\r
}\r
\r
`, $ = `precision highp float;\r
precision mediump sampler2D;\r
varying vec2 vUv;\r
uniform sampler2D uTexture;\r
uniform sampler2D uWind;\r
uniform float value;\r
void main() {\r
  float pressure = texture2D(uWind, vUv).z;\r
  pressure *= 512.;\r
  pressure *= pressure;\r
  gl_FragColor = value * (texture2D(uTexture, vUv) + vec4(pressure));\r
}\r
\r
`, rr = `precision highp float;\r
precision mediump sampler2D;\r
varying vec2 vUv;\r
uniform sampler2D uTexture;\r
void main() {\r
  // Flip vertically to correct mirrored background (keep orientation otherwise)\r
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);\r
  vec3 color = texture2D(uTexture, uv).rgb * 0.1;\r
  color *= 0.5;\r
  color = min(color, 0.9);\r
  color = vec3(1.0) - color;\r
  color *= vec3(0.95, 0.9, 0.9);\r
  gl_FragColor = vec4(color, 1.0);\r
}\r
\r
`, er = `precision highp float;\r
precision mediump sampler2D;\r
varying vec2 vUv;\r
uniform sampler2D uTarget;\r
uniform float aspectRatio;\r
uniform vec3 color;\r
uniform vec2 point;\r
uniform float radius;\r
void main() {\r
  vec2 p = vUv - point.xy;\r
  p.x *= aspectRatio;\r
  vec3 splat = exp(-dot(p, p) / radius) * color;\r
  vec3 base = texture2D(uTarget, vUv).xyz;\r
  gl_FragColor = vec4(base + splat, 1.0);\r
}\r
\r
`, nr = `precision highp float;\r
precision mediump sampler2D;\r
varying vec2 vUv;\r
uniform sampler2D uVelocity;\r
uniform sampler2D uSource;\r
uniform sampler2D uWind;\r
uniform vec2 texelSize;\r
uniform float dt;\r
uniform float dissipation;\r
void main() {\r
  vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;\r
  float density = texture2D(uWind, vUv).w * 1.0;\r
  if (density > 0.99) {\r
    density = 0.0;\r
  }\r
  gl_FragColor = dissipation * (texture2D(uSource, coord) + vec4(density));\r
  gl_FragColor.a = 1.0;\r
}\r
\r
`, ir = `precision highp float;\r
precision mediump sampler2D;\r
varying vec2 vUv;\r
uniform sampler2D uVelocity;\r
uniform sampler2D uSource;\r
uniform sampler2D uWind;\r
uniform vec2 texelSize;\r
uniform float dt;\r
uniform float dissipation;\r
vec4 bilerp(in sampler2D sam, in vec2 p, in vec2 texel) {\r
  vec4 st;\r
  st.xy = floor(p - 0.5) + 0.5;\r
  st.zw = st.xy + 1.0;\r
  vec4 uv = st * texel.xyxy;\r
  vec4 a = texture2D(sam, uv.xy);\r
  vec4 b = texture2D(sam, uv.zy);\r
  vec4 c = texture2D(sam, uv.xw);\r
  vec4 d = texture2D(sam, uv.zw);\r
  vec2 f = p - st.xy;\r
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);\r
}\r
void main() {\r
  vec2 coord = gl_FragCoord.xy - dt * texture2D(uVelocity, vUv).xy;\r
  float density = texture2D(uWind, vUv).w;\r
  if (density > 0.99) density = 0.0;\r
  gl_FragColor = dissipation * (bilerp(uSource, coord, texelSize) + vec4(density));\r
  gl_FragColor.a = 1.0;\r
}\r
\r
`, tr = `precision highp float;\r
precision mediump sampler2D;\r
varying vec2 vUv;\r
varying vec2 vL;\r
varying vec2 vR;\r
varying vec2 vT;\r
varying vec2 vB;\r
uniform sampler2D uVelocity;\r
vec2 sampleVelocity(in vec2 uv) {\r
  vec2 m = vec2(1.0);\r
  if (uv.x < 0.0) { uv.x = 0.0; m.x = -1.0; }\r
  if (uv.x > 1.0) { uv.x = 1.0; m.x = -1.0; }\r
  if (uv.y < 0.0) { uv.y = 0.0; m.y = -1.0; }\r
  if (uv.y > 1.0) { uv.y = 1.0; m.y = -1.0; }\r
  return m * texture2D(uVelocity, uv).xy;\r
}\r
void main() {\r
  float L = sampleVelocity(vL).x;\r
  float R = sampleVelocity(vR).x;\r
  float T = sampleVelocity(vT).y;\r
  float B = sampleVelocity(vB).y;\r
  float div = 0.5 * (R - L + T - B);\r
  gl_FragColor = vec4(div, 0.0, 0.0, 1.0);\r
}\r
\r
`, or = `precision highp float;\r
precision mediump sampler2D;\r
varying vec2 vUv;\r
varying vec2 vL;\r
varying vec2 vR;\r
varying vec2 vT;\r
varying vec2 vB;\r
uniform sampler2D uVelocity;\r
void main() {\r
  float L = texture2D(uVelocity, vL).y;\r
  float R = texture2D(uVelocity, vR).y;\r
  float T = texture2D(uVelocity, vT).x;\r
  float B = texture2D(uVelocity, vB).x;\r
  float vorticity = R - L - T + B;\r
  gl_FragColor = vec4(vorticity, 0.0, 0.0, 1.0);\r
}\r
\r
`, ar = `precision highp float;\r
precision mediump sampler2D;\r
varying vec2 vUv;\r
varying vec2 vT;\r
varying vec2 vB;\r
uniform sampler2D uVelocity;\r
uniform sampler2D uCurl;\r
uniform float curl;\r
uniform float dt;\r
void main() {\r
  float T = texture2D(uCurl, vT).x;\r
  float B = texture2D(uCurl, vB).x;\r
  float C = texture2D(uCurl, vUv).x;\r
  vec2 force = vec2(abs(T) - abs(B), 0.0);\r
  force *= 1.0 / length(force + 0.00001) * curl * C;\r
  vec2 vel = texture2D(uVelocity, vUv).xy;\r
  gl_FragColor = vec4(vel + force * dt, 0.0, 1.0);\r
}\r
\r
`, ur = `precision highp float;\r
precision mediump sampler2D;\r
varying vec2 vUv;\r
varying vec2 vL;\r
varying vec2 vR;\r
varying vec2 vT;\r
varying vec2 vB;\r
uniform sampler2D uPressure;\r
uniform sampler2D uDivergence;\r
vec2 boundary(in vec2 uv) {\r
  uv = min(max(uv, 0.0), 1.0);\r
  return uv;\r
}\r
void main() {\r
  float L = texture2D(uPressure, boundary(vL)).x;\r
  float R = texture2D(uPressure, boundary(vR)).x;\r
  float T = texture2D(uPressure, boundary(vT)).x;\r
  float B = texture2D(uPressure, boundary(vB)).x;\r
  float divergence = texture2D(uDivergence, vUv).x;\r
  float pressure = (L + R + B + T - divergence) * 0.25;\r
  gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);\r
}\r
\r
`, vr = `precision highp float;\r
precision mediump sampler2D;\r
varying vec2 vUv;\r
varying vec2 vL;\r
varying vec2 vR;\r
varying vec2 vT;\r
varying vec2 vB;\r
uniform sampler2D uPressure;\r
uniform sampler2D uVelocity;\r
uniform sampler2D uWind;\r
uniform sampler2D uCells;\r
vec2 boundary(in vec2 uv) {\r
  uv = min(max(uv, 0.0), 1.0);\r
  return uv;\r
}\r
void main() {\r
  float L = texture2D(uPressure, boundary(vL)).x;\r
  float R = texture2D(uPressure, boundary(vR)).x;\r
  float T = texture2D(uPressure, boundary(vT)).x;\r
  float B = texture2D(uPressure, boundary(vB)).x;\r
  vec2 velocity = texture2D(uVelocity, vUv).xy;\r
  vec2 wind = texture2D(uWind, vUv).xy;\r
  vec2 cell = texture2D(uCells, vUv).xy;\r
  velocity.xy -= vec2(R - L, T - B);\r
  // Apply wind in native axes (no swap) so buoyancy acts vertically on-screen\r
  velocity.xy += wind * -25.0;\r
  int type = int((cell.r * 255.0) + 0.1);\r
  if (type == 1 || type == 5) { velocity = vec2(0.0); }\r
  if (type == 0 || type == 4 || type == 6) { } else { velocity = velocity * 0.95; }\r
  gl_FragColor = vec4(velocity, 0.0, 1.0);\r
}\r
\r
`, cr = `precision highp float;\r
precision mediump sampler2D;\r
varying vec2 vUv;\r
uniform sampler2D uTexture;\r
uniform sampler2D uPressure;\r
void main() {\r
  vec2 v = texture2D(uTexture, vUv).rg;\r
  float p = texture2D(uPressure, vUv).r;\r
  vec3 vp = vec3(v, p);\r
  vp = max(vp, vec3(-250.));\r
  vp = min(vp, vec3(250.));\r
  vp /= 500.;\r
  vp += vec3(0.5, 0.5, 0.);\r
  gl_FragColor = vec4(vp, 0.0);\r
}\r
\r
`;
function m(e, v, s) {
  const r = e.createShader(v);
  if (e.shaderSource(r, s), e.compileShader(r), !e.getShaderParameter(r, e.COMPILE_STATUS)) throw new Error(e.getShaderInfoLog(r) || "Shader compile failed");
  return r;
}
function p(e, v, s) {
  const r = e.createProgram();
  if (e.attachShader(r, v), e.attachShader(r, s), e.bindAttribLocation(r, 0, "aPosition"), e.linkProgram(r), !e.getProgramParameter(r, e.LINK_STATUS)) throw new Error(e.getProgramInfoLog(r) || "Link failed");
  const i = {}, o = e.getProgramParameter(r, e.ACTIVE_UNIFORMS);
  for (let f = 0; f < o; f++) {
    const u = e.getActiveUniform(r, f);
    i[u.name] = e.getUniformLocation(r, u.name);
  }
  return { prog: r, uniforms: i };
}
function R(e, v, s, r, i, o, f) {
  e.activeTexture(e.TEXTURE0 + v);
  const u = e.createTexture();
  e.bindTexture(e.TEXTURE_2D, u), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, f), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, f), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), e.texImage2D(e.TEXTURE_2D, 0, i.internalFormat, s, r, 0, i.format, o, null);
  const E = e.createFramebuffer();
  return e.bindFramebuffer(e.FRAMEBUFFER, E), e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, u, 0), e.viewport(0, 0, s, r), e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT), [u, E, v];
}
function w(e, v, s, r, i, o, f) {
  let u = R(e, v, s, r, i, o, f), E = R(e, v + 1, s, r, i, o, f);
  return { get read() {
    return u;
  }, get write() {
    return E;
  }, swap() {
    const b = u;
    u = E, E = b;
  } };
}
function sr({ canvas: e, universe: v, memory: s }) {
  const r = e.getContext("webgl2", { premultipliedAlpha: false });
  if (!r) return null;
  r.clearColor(0, 0, 0, 0);
  const i = v.width(), o = v.height();
  e.width = i, e.height = o, r.getExtension("EXT_color_buffer_float");
  const f = r.getExtension("OES_texture_float_linear"), u = r.HALF_FLOAT, E = { internalFormat: r.RGBA16F, format: r.RGBA }, b = { internalFormat: r.RG16F, format: r.RG }, h = { internalFormat: r.R16F, format: r.RED }, a = { baseVS: m(r, r.VERTEX_SHADER, Z), clear: m(r, r.FRAGMENT_SHADER, $), display: m(r, r.FRAGMENT_SHADER, rr), splat: m(r, r.FRAGMENT_SHADER, er), adv: m(r, r.FRAGMENT_SHADER, nr), advManual: m(r, r.FRAGMENT_SHADER, ir), divergence: m(r, r.FRAGMENT_SHADER, tr), curl: m(r, r.FRAGMENT_SHADER, or), vorticity: m(r, r.FRAGMENT_SHADER, ar), pressure: m(r, r.FRAGMENT_SHADER, ur), gradSub: m(r, r.FRAGMENT_SHADER, vr), velOut: m(r, r.FRAGMENT_SHADER, cr) }, n = { clear: p(r, a.baseVS, a.clear), display: p(r, a.baseVS, a.display), splat: p(r, a.baseVS, a.splat), adv: p(r, a.baseVS, f ? a.adv : a.advManual), divergence: p(r, a.baseVS, a.divergence), curl: p(r, a.baseVS, a.curl), vorticity: p(r, a.baseVS, a.vorticity), pressure: p(r, a.baseVS, a.pressure), gradSub: p(r, a.baseVS, a.gradSub), velOut: p(r, a.baseVS, a.velOut) }, G = r.createVertexArray();
  r.bindVertexArray(G);
  const M = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, M), r.bufferData(r.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), r.STATIC_DRAW);
  const I = r.createBuffer();
  r.bindBuffer(r.ELEMENT_ARRAY_BUFFER, I), r.bufferData(r.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), r.STATIC_DRAW), r.vertexAttribPointer(0, 2, r.FLOAT, false, 0, 0), r.enableVertexAttribArray(0);
  function T(x) {
    r.bindFramebuffer(r.FRAMEBUFFER, x), r.drawElements(r.TRIANGLES, 6, r.UNSIGNED_SHORT, 0);
  }
  const B = [];
  function O(x, D, g, U) {
    B.push({ x, y: D, radius: g, color: U });
  }
  const _ = f ? r.LINEAR : r.NEAREST, t = w(r, 0, i, o, b, u, _), l = w(r, 2, i, o, E, u, _), F = R(r, 4, i, o, h, u, r.NEAREST), S = R(r, 5, i, o, h, u, r.NEAREST), c = w(r, 6, i, o, h, u, r.NEAREST), d = R(r, 8, i, o, b, u, _), A = R(r, 10, i, o, b, u, _), z = R(r, 9, i, o, { internalFormat: r.RGBA, format: r.RGBA }, r.UNSIGNED_BYTE, _);
  let V = performance.now();
  function y(x, D = i, g = o) {
    const U = x.uniforms.texelSize;
    U && r.uniform2f(U, 1 / D, 1 / g);
  }
  function H() {
    var _a, _b, _c, _d, _e;
    (_a = v.width) == null ? void 0 : _a.call(v), (_b = v.height) == null ? void 0 : _b.call(v);
    const x = (_c = v.winds) == null ? void 0 : _c.call(v), D = (_d = v.burns) == null ? void 0 : _d.call(v), g = (_e = v.cells) == null ? void 0 : _e.call(v);
    if (typeof x != "number" || typeof D != "number" || typeof g != "number") return;
    const U = new Uint8Array(s.buffer, x, i * o * 4), Y = new Uint8Array(s.buffer, D, i * o * 4), k = new Uint8Array(s.buffer, g, i * o * 4), L = performance.now(), C = Math.min((L - V) / 1e3, 0.016);
    for (V = L, r.viewport(0, 0, i, o), r.activeTexture(r.TEXTURE0 + d[2]), r.bindTexture(r.TEXTURE_2D, d[0]), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA, i, o, 0, r.RGBA, r.UNSIGNED_BYTE, Y), r.activeTexture(r.TEXTURE0 + A[2]), r.bindTexture(r.TEXTURE_2D, A[0]), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA, i, o, 0, r.RGBA, r.UNSIGNED_BYTE, k); B.length; ) {
      const { x: X, y: K, radius: j, color: P } = B.shift();
      r.useProgram(n.splat.prog);
      const q = i / o, J = X / i, Q = K / o;
      n.splat.uniforms.aspectRatio && r.uniform1f(n.splat.uniforms.aspectRatio, q), n.splat.uniforms.point && r.uniform2f(n.splat.uniforms.point, J, Q), n.splat.uniforms.radius && r.uniform1f(n.splat.uniforms.radius, j), n.splat.uniforms.color && r.uniform3f(n.splat.uniforms.color, P[0], P[1], P[2]), r.activeTexture(r.TEXTURE0 + l.read[2]), r.bindTexture(r.TEXTURE_2D, l.read[0]), r.uniform1i(n.splat.uniforms.uTarget, l.read[2]), T(l.write[1]), l.swap();
    }
    r.useProgram(n.adv.prog), y(n.adv), r.uniform1f(n.adv.uniforms.dt, C), r.uniform1f(n.adv.uniforms.dissipation, 0.99), r.activeTexture(r.TEXTURE0 + t.read[2]), r.bindTexture(r.TEXTURE_2D, t.read[0]), r.uniform1i(n.adv.uniforms.uVelocity, t.read[2]), r.activeTexture(r.TEXTURE0 + t.read[2]), r.bindTexture(r.TEXTURE_2D, t.read[0]), r.uniform1i(n.adv.uniforms.uSource, t.read[2]), T(t.write[1]), t.swap(), r.useProgram(n.adv.prog), y(n.adv), r.uniform1f(n.adv.uniforms.dissipation, 0.98), r.activeTexture(r.TEXTURE0 + d[2]), r.bindTexture(r.TEXTURE_2D, d[0]), r.uniform1i(n.adv.uniforms.uWind, d[2]), r.activeTexture(r.TEXTURE0 + t.read[2]), r.bindTexture(r.TEXTURE_2D, t.read[0]), r.uniform1i(n.adv.uniforms.uVelocity, t.read[2]), r.activeTexture(r.TEXTURE0 + l.read[2]), r.bindTexture(r.TEXTURE_2D, l.read[0]), r.uniform1i(n.adv.uniforms.uSource, l.read[2]), T(l.write[1]), l.swap(), r.useProgram(n.curl.prog), y(n.curl), r.activeTexture(r.TEXTURE0 + t.read[2]), r.bindTexture(r.TEXTURE_2D, t.read[0]), r.uniform1i(n.curl.uniforms.uVelocity, t.read[2]), T(S[1]), r.useProgram(n.vorticity.prog), y(n.vorticity), r.uniform1f(n.vorticity.uniforms.curl, 15), r.uniform1f(n.vorticity.uniforms.dt, C), r.activeTexture(r.TEXTURE0 + t.read[2]), r.bindTexture(r.TEXTURE_2D, t.read[0]), r.uniform1i(n.vorticity.uniforms.uVelocity, t.read[2]), r.activeTexture(r.TEXTURE0 + S[2]), r.bindTexture(r.TEXTURE_2D, S[0]), r.uniform1i(n.vorticity.uniforms.uCurl, S[2]), T(t.write[1]), t.swap(), r.useProgram(n.divergence.prog), y(n.divergence), r.activeTexture(r.TEXTURE0 + t.read[2]), r.bindTexture(r.TEXTURE_2D, t.read[0]), r.uniform1i(n.divergence.uniforms.uVelocity, t.read[2]), T(F[1]), r.useProgram(n.clear.prog), r.uniform1f(n.clear.uniforms.value, 0.8), r.activeTexture(r.TEXTURE0 + d[2]), r.bindTexture(r.TEXTURE_2D, d[0]), r.uniform1i(n.clear.uniforms.uWind, d[2]), r.activeTexture(r.TEXTURE0 + c.read[2]), r.bindTexture(r.TEXTURE_2D, c.read[0]), r.uniform1i(n.clear.uniforms.uTexture, c.read[2]), T(c.write[1]), c.swap(), r.useProgram(n.pressure.prog), y(n.pressure), r.activeTexture(r.TEXTURE0 + F[2]), r.bindTexture(r.TEXTURE_2D, F[0]), r.uniform1i(n.pressure.uniforms.uDivergence, F[2]);
    const N = c.read[2];
    r.uniform1i(n.pressure.uniforms.uPressure, N), r.activeTexture(r.TEXTURE0 + N);
    for (let X = 0; X < 25; X++) r.bindTexture(r.TEXTURE_2D, c.read[0]), T(c.write[1]), c.swap();
    r.useProgram(n.velOut.prog), r.activeTexture(r.TEXTURE0 + t.read[2]), r.bindTexture(r.TEXTURE_2D, t.read[0]), r.uniform1i(n.velOut.uniforms.uTexture, t.read[2]), r.activeTexture(r.TEXTURE0 + c.read[2]), r.bindTexture(r.TEXTURE_2D, c.read[0]), r.uniform1i(n.velOut.uniforms.uPressure, c.read[2]), T(z[1]), r.readPixels(0, 0, i, o, r.RGBA, r.UNSIGNED_BYTE, U), r.useProgram(n.gradSub.prog), y(n.gradSub), r.activeTexture(r.TEXTURE0 + d[2]), r.bindTexture(r.TEXTURE_2D, d[0]), r.uniform1i(n.gradSub.uniforms.uWind, d[2]), r.activeTexture(r.TEXTURE0 + c.read[2]), r.bindTexture(r.TEXTURE_2D, c.read[0]), r.uniform1i(n.gradSub.uniforms.uPressure, c.read[2]), r.activeTexture(r.TEXTURE0 + t.read[2]), r.bindTexture(r.TEXTURE_2D, t.read[0]), r.uniform1i(n.gradSub.uniforms.uVelocity, t.read[2]), r.activeTexture(r.TEXTURE0 + A[2]), r.bindTexture(r.TEXTURE_2D, A[0]), r.uniform1i(n.gradSub.uniforms.uCells, A[2]), T(t.write[1]), t.swap(), r.useProgram(n.display.prog), r.bindFramebuffer(r.FRAMEBUFFER, null), r.viewport(0, 0, r.drawingBufferWidth, r.drawingBufferHeight), r.activeTexture(r.TEXTURE0 + l.read[2]), r.bindTexture(r.TEXTURE_2D, l.read[0]), r.uniform1i(n.display.uniforms.uTexture, l.read[2]), T(null), r.viewport(0, 0, i, o);
  }
  function W() {
  }
  return { update: H, destroy: W, splat: O };
}
export {
  sr as startFluid
};
