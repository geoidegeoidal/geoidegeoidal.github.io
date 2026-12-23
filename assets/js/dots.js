// Flat dots on the GPU: n points that travel between stages. A stage gives position, size and colour per point.
const VS = `#version 300 es
in vec3 pa,pb,ca,cb;in float rn;uniform vec2 wh,mo;uniform float t,px,cl;out vec3 c;
void main(){
  float d=rn*.45,k=clamp((t-d)/.55,0.,1.);k=k*k*(3.-2.*k);
  vec3 p=mix(pa,pb,k);vec2 v=pb.xy-pa.xy;
  p.xy+=vec2(-v.y,v.x)*sin(k*3.14159)*.16*(rn-.5);
  p.xy+=vec2(sin(cl*.9+rn*40.),cos(cl*.7+rn*63.))*.7;
  vec2 q=p.xy-mo;p.xy+=normalize(q+.001)*smoothstep(60.,0.,length(q))*33.;
  c=mix(ca,cb,k);gl_Position=vec4(p.x/wh.x*2.-1.,1.-p.y/wh.y*2.,0.,1.);gl_PointSize=max(p.z,0.)*px;
}`;
const FS = `#version 300 es
precision highp float;in vec3 c;out vec4 o;
void main(){float d=length(gl_PointCoord-.5),w=fwidth(d),a=1.-smoothstep(.5-w,.5,d);if(a<.01)discard;o=vec4(c*a,a);}`;

// Throws when WebGL 2 is missing, so the page can show still images instead.
export function Dots(canvas, n) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false });
  if (!gl) throw new Error('WebGL 2 is not available');
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
    const shader = gl.createShader(type); gl.shaderSource(shader, source); gl.compileShader(shader); gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || 'shader error');
  gl.useProgram(program); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const buffers = {}, at = {};
  const attribute = (name, size) => {
    const slot = gl.getAttribLocation(program, name); buffers[name] = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffers[name]); gl.bufferData(gl.ARRAY_BUFFER, n * size * 4, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(slot); gl.vertexAttribPointer(slot, size, gl.FLOAT, false, 0, 0);
  };
  const send = (name, data) => { gl.bindBuffer(gl.ARRAY_BUFFER, buffers[name]); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data); };
  for (const name of ['pa', 'pb', 'ca', 'cb']) attribute(name, 3);
  attribute('rn', 1); send('rn', Float32Array.from({ length: n }, Math.random));
  for (const name of ['wh', 'mo', 't', 'px', 'cl']) at[name] = gl.getUniformLocation(program, name);
  gl.uniform2f(at.mo, -9999, -9999);
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { const b = canvas.getBoundingClientRect(); gl.uniform2f(at.mo, e.clientX - b.left, e.clientY - b.top); } });

  let stages = [], from = -1;
  return {
    size() {
      const ratio = Math.min(devicePixelRatio, 2), w = canvas.clientWidth, h = canvas.clientHeight;
      canvas.width = w * ratio; canvas.height = h * ratio; gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(at.wh, w, h); gl.uniform1f(at.px, ratio); from = -1;
    },
    set(list) { stages = list; from = -1; },
    // 1.4 means 40% of the way from stage 1 to stage 2
    go(value) {
      const i = Math.min(stages.length - 2, Math.max(0, Math.floor(value)));
      if (i !== from) { from = i; send('pa', stages[i].p); send('pb', stages[i + 1].p); send('ca', stages[i].c); send('cb', stages[i + 1].c); }
      gl.uniform1f(at.t, Math.min(1, Math.max(0, value - i)));
    },
    draw(clock) { gl.uniform1f(at.cl, clock); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, n); }
  };
}

export const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
export const ramp = (colours, v) => {
  const s = Math.min(.9999, Math.max(0, v)) * (colours.length - 1), i = s | 0, f = s - i;
  return colours[i].map((a, k) => a + (colours[i + 1][k] - a) * f);
};
// Tells whether a pixel falls inside a text, for figures written with dots
export function text(value, font, w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true }); let s = h;
  x.font = font.replace('$', s); s *= Math.min(1, w * .98 / x.measureText(value).width); x.font = font.replace('$', s);
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(value, w / 2, h / 2 + s * .04);
  const d = x.getImageData(0, 0, w, h).data;
  return (X, Y) => d[((Y | 0) * w + (X | 0)) * 4 + 3] > 120;
}
