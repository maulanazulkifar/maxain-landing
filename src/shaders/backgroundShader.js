/* ==========================================================================
   WEBGL BACKGROUND SHADER
   High-performance atmospheric fog, noise grain, and cinematic smoke drift
   ========================================================================== */

export function initBackgroundShader(canvasId = 'bg-shader-canvas') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  function syncSize() {
    const parent = canvas.parentElement || document.body;
    const w = parent.clientWidth || window.innerWidth;
    const h = parent.clientHeight || window.innerHeight;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => syncSize());
    ro.observe(canvas.parentElement || document.body);
  }
  syncSize();

  const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
  if (!gl) {
    console.warn('WebGL not supported on this device. Fallback to CSS background.');
    return;
  }

  const vs = `
    attribute vec2 a_position;
    varying vec2 v_texCoord;
    void main() {
      v_texCoord = a_position * 0.5 + 0.5;
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `;

  const fs = `
    precision highp float;
    varying vec2 v_texCoord;
    uniform float u_time;
    uniform vec2 u_resolution;
    uniform vec2 u_mouse;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      vec2 shift = vec2(100.0);
      mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
      for (int i = 0; i < 4; ++i) {
        v += a * noise(p);
        p = rot * p * 2.0 + shift;
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = v_texCoord;
      vec2 normMouse = u_mouse / max(u_resolution, vec2(1.0));
      
      // Slow cinematic drift
      float t = u_time * 0.04;
      
      // Atmospheric displacement using mouse influence
      vec2 p = uv * 2.2 + (normMouse - 0.5) * 0.15;
      
      float q = fbm(p + vec2(t * 0.2, t * 0.1));
      float r = fbm(p + 1.0 * q + vec2(1.7, 9.2) + 0.15 * t);
      float f = fbm(p + 1.0 * r);

      // Deep Charcoal & Black film palette with slight gold undertone
      vec3 colorBase = vec3(0.047, 0.051, 0.059);  // #0c0f0f
      vec3 colorMid  = vec3(0.082, 0.086, 0.094);  // #151618
      vec3 colorGlow = vec3(0.18, 0.16, 0.12);     // subtle warm gold haze

      vec3 color = mix(colorBase, colorMid, clamp(f * f * 2.0, 0.0, 1.0));
      color = mix(color, colorGlow, clamp(pow(r, 3.0), 0.0, 0.3));

      // Vignette effect
      float vignette = 1.0 - length(uv - 0.5) * 1.1;
      color *= smoothstep(-0.1, 0.85, vignette);

      // Subtle real-time film grain
      float grain = (hash(uv + fract(u_time * 10.0)) - 0.5) * 0.025;
      color += grain;

      gl_FragColor = vec4(color, 1.0);
    }
  `;

  function createShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  const prog = gl.createProgram();
  const vShader = createShader(gl.VERTEX_SHADER, vs);
  const fShader = createShader(gl.FRAGMENT_SHADER, fs);
  if (!vShader || !fShader) return;

  gl.attachShader(prog, vShader);
  gl.attachShader(prog, fShader);
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  const pos = gl.getAttribLocation(prog, 'a_position');
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uRes = gl.getUniformLocation(prog, 'u_resolution');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');

  let mouseX = canvas.width / 2;
  let mouseY = canvas.height / 2;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = window.innerHeight - e.clientY;
  });

  let animationFrameId;
  function render(time) {
    syncSize();
    gl.viewport(0, 0, canvas.width, canvas.height);
    if (uTime) gl.uniform1f(uTime, time * 0.001);
    if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
    if (uMouse) gl.uniform2f(uMouse, mouseX, mouseY);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    animationFrameId = requestAnimationFrame(render);
  }

  animationFrameId = requestAnimationFrame(render);

  return () => {
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
  };
}
