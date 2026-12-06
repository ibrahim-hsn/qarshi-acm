"use client";
import { useEffect, useRef } from "react";
const F = `precision mediump float;uniform vec2 r,m;uniform float t,d;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
void main(){vec2 uv=gl_FragCoord.xy/r,k=vec2(r.x/r.y,1.);float dm=distance(uv*k,m*k);
vec2 p=uv*k*2.4+(uv-m)*k*exp(-dm*3.5)*.5+vec2(t*.04,-t*.03);
float v=fbm(p)*10.,l=abs(fract(v)-.5),line=1.-smoothstep(.015,.06,l);
vec3 A=d>.5?vec3(.42,.56,1.):vec3(.12,.31,.85),B=d>.5?vec3(.21,.79,.75):vec3(.05,.56,.53),C=d>.5?vec3(.95,.72,.29):vec3(.88,.63,.06);
vec3 c=mix(mix(A,B,uv.x+fbm(p*.7)*.5),C,smoothstep(.45,.9,fbm(p*.5+7.)));
float a=line*(.16+.5*exp(-dm*3.))*smoothstep(0.,.9,1.-uv.y*.55);gl_FragColor=vec4(c*a,a);}`;
export default function Bg() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, gl = c.getContext("webgl", { premultipliedAlpha: true, antialias: false }); if (!gl) return;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}")); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, F)); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = n => gl.getUniformLocation(pr, n), still = matchMedia("(prefers-reduced-motion:reduce)").matches;
    let tm = { x: .7, y: .6 }, m = { ...tm }, raf, dark = 0;
    const theme = () => { dark = (document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light")) === "dark" ? 1 : 0; };
    const size = () => { c.width = innerWidth * .6; c.height = innerHeight * .6; gl.viewport(0, 0, c.width, c.height); };
    const move = e => { tm = { x: e.clientX / innerWidth, y: 1 - e.clientY / innerHeight }; };
    const draw = now => { m.x += (tm.x - m.x) * .06; m.y += (tm.y - m.y) * .06; gl.uniform2f(u("r"), c.width, c.height); gl.uniform2f(u("m"), m.x, m.y); gl.uniform1f(u("t"), still ? 20 : now / 1000); gl.uniform1f(u("d"), dark); gl.drawArrays(gl.TRIANGLES, 0, 3); if (!still && !document.hidden) raf = requestAnimationFrame(draw); else if (!still) raf = 0; };
    const vis = () => { if (!document.hidden && !raf && !still) raf = requestAnimationFrame(draw); };
    theme(); size(); raf = requestAnimationFrame(draw);
    const mo = new MutationObserver(() => { theme(); if (still) requestAnimationFrame(draw); }); mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    addEventListener("resize", size); addEventListener("pointermove", move); document.addEventListener("visibilitychange", vis);
    return () => { cancelAnimationFrame(raf); mo.disconnect(); removeEventListener("resize", size); removeEventListener("pointermove", move); document.removeEventListener("visibilitychange", vis); };
  }, []);
  return <canvas ref={ref} className="bgc" aria-hidden="true" />;
}
