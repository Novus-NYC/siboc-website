"use client";

import { useEffect, useRef } from "react";

// The vertex and instance indices trace one continuous crest per line.
const vertex = `#version 300 es
uniform float time;
out float light;
void main() {
  float x = float(gl_VertexID) / 240.;
  float row = float(gl_InstanceID) / 43.;
  float t = time * .24;
  float tide = sin(10. * x + t + row * 2.7);
  float swell = sin(5. * x - t * .7 + row * 2.);
  float y = .02 + .26 * row + .13 * tide + .09 * swell + .025 * sin(18. * x - t);
  y += .65 * pow(x, 5.) - .17 * sin(4. * x);
  gl_Position = vec4(x * 2. - 1., y * 2. - 1., 0., 1.);
  light = (.07 + .22 * row) * (.75 + .25 * cos(20. * x + t));
}`;

const fragment = `#version 300 es
precision mediump float;
in float light;
out vec4 color;
void main() { color = vec4(.4, .8, 1., light); }`;

export default function HarborWaves() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl2", { alpha: true, premultipliedAlpha: false });
    const program = gl?.createProgram();
    if (!canvas || !gl || !program) return;

    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);
    const time = gl.getUniformLocation(program, "time");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let last = 0;
    let elapsed = 0;

    const draw = () => {
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(time, elapsed);
      gl.drawArraysInstanced(gl.LINE_STRIP, 0, 241, 44);
    };
    const animate = (now: number) => {
      if (now - last >= 1000 / 30) {
        elapsed += Math.min(64, now - last) / 1000;
        last = now;
        draw();
      }
      frame = requestAnimationFrame(animate);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (visible && !reduced.matches && !document.hidden) frame = requestAnimationFrame(animate);
      else draw();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const resize = new ResizeObserver(() => {
      const scale = Math.min(devicePixelRatio, 1.5);
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    });
    observer.observe(canvas);
    resize.observe(canvas);
    reduced.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      resize.disconnect();
      reduced.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      cancelAnimationFrame(frame);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={ref} className="harbor" aria-hidden />;
}
