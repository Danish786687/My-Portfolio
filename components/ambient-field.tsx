"use client";

import { useEffect, useRef } from "react";

export default function AmbientField() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let active = true;
    let frame = 0;
    let renderer: import("three").WebGLRenderer | undefined;
    let observer: IntersectionObserver | undefined;
    let onResize: (() => void) | undefined;
    let onVisibility: (() => void) | undefined;
    let cleanupThree: (() => void) | undefined;

    import("three").then((THREE) => {
      if (!active) return;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
        renderer.setSize(host.clientWidth, host.clientHeight, false);
        renderer.setClearColor(0x000000, 0);
        renderer.domElement.setAttribute("aria-hidden", "true");
        host.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        const material = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          uniforms: { uTime: { value: 0 }, uResolution: { value: new THREE.Vector2(host.clientWidth, host.clientHeight) } },
          vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position,1.0); }`,
          fragmentShader: `
            precision mediump float;
            varying vec2 vUv;
            uniform float uTime;
            uniform vec2 uResolution;
            float glow(vec2 p, vec2 c, float r){ float d=length(p-c); return exp(-d*d/r); }
            void main(){
              vec2 uv=vUv;
              float aspect=uResolution.x/max(1.0,uResolution.y);
              vec2 p=uv-0.5; p.x*=aspect;
              vec2 drift=vec2(sin(uTime*0.14)*0.045, cos(uTime*0.19)*0.035);
              float a=glow(p, vec2(0.08,0.13)+drift, 0.28);
              float b=glow(p, vec2(-0.32,-0.18)-drift, 0.16);
              float ring=abs(length(p-vec2(0.02,0.05))-0.31);
              float halo=exp(-ring*34.0)*0.18;
              vec3 color=vec3(0.62,0.28,0.18)*a+vec3(0.34,0.16,0.12)*b+vec3(0.88,0.48,0.31)*halo;
              float alpha=clamp(a*0.20+b*0.12+halo*0.5,0.0,0.22);
              gl_FragColor=vec4(color,alpha);
            }
          `,
        });
        const plane = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
        scene.add(plane);
        const motionEnabled = () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches && document.documentElement.dataset.motion !== "off";
        let lastFrame = 0;
        const render = (timestamp: number) => {
          if (!active || !renderer) return;
          if (!motionEnabled()) {
            frame = 0;
            material.uniforms.uTime.value = 0;
            renderer.render(scene, camera);
            return;
          }
          frame = requestAnimationFrame(render);
          if (timestamp - lastFrame < 33) return;
          lastFrame = timestamp;
          material.uniforms.uTime.value = timestamp * 0.0003;
          renderer.render(scene, camera);
        };
        const startAnimation = () => {
          if (active && motionEnabled() && document.visibilityState === "visible" && host.getBoundingClientRect().bottom > 0 && !frame) frame = requestAnimationFrame(render);
        };
        const stopAnimation = () => {
          if (frame) cancelAnimationFrame(frame);
          frame = 0;
          material.uniforms.uTime.value = 0;
          renderer?.render(scene, camera);
        };
        observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) startAnimation();
          else stopAnimation();
        }, { threshold: 0.01 });
        observer.observe(host);
        onResize = () => {
          if (!renderer) return;
          renderer.setSize(host.clientWidth, host.clientHeight, false);
          material.uniforms.uResolution.value.set(host.clientWidth, host.clientHeight);
          renderer.render(scene, camera);
        };
        onVisibility = () => {
          if (document.visibilityState === "hidden") stopAnimation();
          else startAnimation();
        };
        const onMotionChange = () => motionEnabled() ? startAnimation() : stopAnimation();
        window.addEventListener("resize", onResize, { passive: true });
        document.addEventListener("visibilitychange", onVisibility);
        document.addEventListener("portfolio:motionchange", onMotionChange);
        cleanupThree = () => { observer?.disconnect(); window.removeEventListener("resize", onResize!); document.removeEventListener("visibilitychange", onVisibility!); document.removeEventListener("portfolio:motionchange", onMotionChange); plane.geometry.dispose(); material.dispose(); renderer?.dispose(); renderer?.domElement.remove(); };
      } catch { host.classList.add("webgl-unavailable"); }
    }).catch(() => host.classList.add("webgl-unavailable"));

    return () => { active = false; if (frame) cancelAnimationFrame(frame); cleanupThree?.(); observer?.disconnect(); };
  }, []);

  return <div className="ambient-field" aria-hidden="true" ref={hostRef}><div className="ambient-fallback" /></div>;
}
