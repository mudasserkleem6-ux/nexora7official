import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { brand } from "@/content/site";

// WebGL cannot read CSS tokens, so the core's light colours live here. They mirror
// --accent (electric blue) and --primary (violet) from src/styles.css.
const BLUE = 0x58c4ff;
const VIOLET = 0x8b6cff;
const WHITE = 0xf2f0ff;

/** Point on the ribbon's path: a lemniscate lifted in depth so the crossing never touches. */
function pathPoint(t: number, target: THREE.Vector3) {
  const s = Math.sin(t);
  const c = Math.cos(t);
  const d = 1 + s * s;
  return target.set((1.95 * c) / d, (1.95 * s * c) / d, 0.55 * s);
}

/** A twisting ribbon echoing the NEXORA7 mark, built as a flattened tube. */
function buildRibbon(segments: number, sides: number) {
  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  const p = new THREE.Vector3();
  const pa = new THREE.Vector3();
  const pb = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const b = new THREE.Vector3();
  const n = new THREE.Vector3();
  const up = new THREE.Vector3(0, 0, 1);
  const u = new THREE.Vector3();
  const v = new THREE.Vector3();
  const blue = new THREE.Color(BLUE);
  const violet = new THREE.Color(VIOLET);
  const col = new THREE.Color();
  const halfWidth = 0.21;
  const halfThickness = 0.028;

  for (let i = 0; i < segments; i++) {
    const t = (i / segments) * Math.PI * 2;
    pathPoint(t, p);
    pathPoint(t - 0.001, pa);
    pathPoint(t + 0.001, pb);
    tangent.subVectors(pb, pa).normalize();
    b.crossVectors(tangent, up).normalize();
    n.crossVectors(b, tangent).normalize();
    const twist = t; // one full turn around the loop, so the surface closes without a seam
    u.copy(b).multiplyScalar(Math.cos(twist)).addScaledVector(n, Math.sin(twist));
    v.copy(b).multiplyScalar(-Math.sin(twist)).addScaledVector(n, Math.cos(twist));
    col.copy(blue).lerp(violet, 0.5 - 0.5 * Math.cos(t));
    for (let j = 0; j < sides; j++) {
      const a = (j / sides) * Math.PI * 2;
      positions.push(
        p.x + u.x * Math.cos(a) * halfWidth + v.x * Math.sin(a) * halfThickness,
        p.y + u.y * Math.cos(a) * halfWidth + v.y * Math.sin(a) * halfThickness,
        p.z + u.z * Math.cos(a) * halfWidth + v.z * Math.sin(a) * halfThickness,
      );
      colors.push(col.r, col.g, col.b);
      const i2 = (i + 1) % segments;
      const j2 = (j + 1) % sides;
      indices.push(i * sides + j, i2 * sides + j, i2 * sides + j2, i * sides + j, i2 * sides + j2, i * sides + j2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function flareTexture() {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const glow = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  glow.addColorStop(0, "rgba(255,255,255,1)");
  glow.addColorStop(0.12, "rgba(200,225,255,0.55)");
  glow.addColorStop(0.45, "rgba(120,140,255,0.1)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = glow;
  g.fillRect(0, 0, size, size);
  // four-point star streaks, as on the logo
  for (const [w, h] of [
    [size, 3],
    [3, size * 0.7],
  ] as const) {
    const streak = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, Math.max(w, h) / 2);
    streak.addColorStop(0, "rgba(255,255,255,0.9)");
    streak.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = streak;
    g.fillRect((size - w) / 2, (size - h) / 2, w, h);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** The interactive 3D NEXORA core. Rotates on its own and leans gently toward the mouse. */
export default function NexoraCore() {
  const mount = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !small, alpha: true, powerPreference: "high-performance" });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    el.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 0, 8.2);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.45;

    const core = new THREE.Group();
    scene.add(core);

    const ribbonGeo = buildRibbon(small ? 220 : 360, small ? 14 : 22);
    const ribbonMat = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      metalness: 0.85,
      roughness: 0.16,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      iridescence: 1,
      iridescenceIOR: 1.5,
    });
    const ribbon = new THREE.Mesh(ribbonGeo, ribbonMat);
    ribbon.rotation.z = 0.32;
    core.add(ribbon);

    const flareTex = flareTexture();
    const flareMat = new THREE.SpriteMaterial({
      map: flareTex,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
    });
    const flare = new THREE.Sprite(flareMat);
    flare.scale.setScalar(1.7);
    pathPoint(0.42, flare.position).applyEuler(ribbon.rotation);
    core.add(flare);

    const ringMat = new THREE.LineBasicMaterial({ color: WHITE, transparent: true, opacity: 0.16 });
    const ringGeo = new THREE.BufferGeometry().setFromPoints(
      new THREE.EllipseCurve(0, 0, 2.9, 2.9).getPoints(160).map((q) => new THREE.Vector3(q.x, q.y, 0)),
    );
    const ringA = new THREE.LineLoop(ringGeo, ringMat);
    ringA.rotation.set(1.25, 0.2, 0);
    const ringB = new THREE.LineLoop(ringGeo, ringMat);
    ringB.rotation.set(1.05, -0.9, 0.3);
    ringB.scale.setScalar(1.18);
    scene.add(ringA, ringB);

    const count = small ? 260 : 900;
    const dust = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.3 + Math.random() * 3.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dust[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dust[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      dust[i * 3 + 2] = r * Math.cos(phi);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dust, 3));
    const dustMat = new THREE.PointsMaterial({
      color: WHITE,
      size: 0.022,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(dustGeo, dustMat);
    scene.add(particles);

    const key = new THREE.DirectionalLight(WHITE, 1.4);
    key.position.set(2, 4, 6);
    const blueLight = new THREE.PointLight(BLUE, 40, 20);
    blueLight.position.set(-4, 1.5, 3);
    const violetLight = new THREE.PointLight(VIOLET, 46, 20);
    violetLight.position.set(4, -2, 2);
    scene.add(key, blueLight, violetLight);

    function resize() {
      const w = el!.clientWidth;
      const h = el!.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // keep the whole core in frame on narrow screens
      camera.position.z = camera.aspect < 1 ? 8.2 / Math.max(camera.aspect, 0.5) : 8.2;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    }

    const pointer = { x: 0, y: 0 };
    function onPointer(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX / window.innerWidth - 0.5;
      pointer.y = e.clientY / window.innerHeight - 0.5;
    }

    let raf = 0;
    let visible = true;
    let prev = performance.now();
    let spin = 0.6;
    let leanX = 0;
    let leanY = 0;

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      if (!visible || document.hidden) return;
      const t = now / 1000;
      spin += dt * 0.22;
      leanX += (pointer.y * 0.5 - leanX) * 0.05;
      leanY += (pointer.x * 0.7 - leanY) * 0.05;
      core.rotation.y = spin + leanY;
      core.rotation.x = Math.sin(t * 0.35) * 0.14 + leanX;
      core.position.y = Math.sin(t * 0.6) * 0.08;
      particles.rotation.y = -t * 0.02 + leanY * 0.3;
      ringA.rotation.z = t * 0.05;
      ringB.rotation.z = -t * 0.035;
      flare.scale.setScalar(1.6 + Math.sin(t * 1.7) * 0.18);
      renderer.render(scene, camera);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    io.observe(el);
    core.rotation.set(0.1, spin, 0);
    resize();
    if (!reduced) {
      window.addEventListener("pointermove", onPointer, { passive: true });
      raf = requestAnimationFrame(frame);
    }
    el.dataset["ready"] = "true";

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      ribbonGeo.dispose();
      ribbonMat.dispose();
      flareTex.dispose();
      flareMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  if (failed) {
    return (
      <div className="grid size-full place-items-center">
        <img src={brand.mark} alt="" width={256} height={256} className="size-56" />
      </div>
    );
  }

  return <div ref={mount} data-testid="nexora-core" className="size-full [&>canvas]:size-full" />;
}
