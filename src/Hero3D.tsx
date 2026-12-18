import { useEffect, useRef } from "react";
import {
  AmbientLight, CylinderGeometry, DirectionalLight, Group, Mesh, MeshStandardMaterial, PMREMGenerator,
  PerspectiveCamera, PointLight, Scene, WebGLRenderer, SRGBColorSpace, ACESFilmicToneMapping,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** A dumbbell that turns slowly and leans towards the pointer. Drawing stops off screen and in hidden tabs. */
export default function Hero3D() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = box.current;
    if (!host) return;
    const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = ACESFilmicToneMapping;
    host.appendChild(renderer.domElement);

    const scene = new Scene();
    const pmrem = new PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.add(new AmbientLight(0xffffff, 0.35));
    const key = new DirectionalLight(0xffffff, 3.2);
    key.position.set(3, 4, 5);
    scene.add(key);
    const volt = new PointLight(0xc8f31d, 90, 14);
    volt.position.set(-3.5, -1.5, 2.5);
    scene.add(volt);

    const iron = new MeshStandardMaterial({ color: 0x33372f, metalness: 0.75, roughness: 0.42 });
    const steel = new MeshStandardMaterial({ color: 0xc9ccd0, metalness: 1, roughness: 0.22 });
    const ring = new MeshStandardMaterial({ color: 0xc8f31d, metalness: 0.3, roughness: 0.45, emissive: 0x4a6004, emissiveIntensity: 0.35 });
    const part = (geo: CylinderGeometry, mat: MeshStandardMaterial, x: number) => {
      const m = new Mesh(geo, mat);
      m.rotation.z = Math.PI / 2;
      m.position.x = x;
      return m;
    };
    const bell = new Group();
    bell.add(part(new CylinderGeometry(0.12, 0.12, 4.6, 40), steel, 0));
    for (const side of [-1, 1]) {
      bell.add(part(new CylinderGeometry(1.15, 1.15, 0.34, 56), iron, side * 1.45));
      bell.add(part(new CylinderGeometry(0.9, 0.9, 0.3, 56), iron, side * 1.78));
      bell.add(part(new CylinderGeometry(1.19, 1.19, 0.08, 56), ring, side * 1.45));
      bell.add(part(new CylinderGeometry(0.19, 0.19, 0.5, 32), steel, side * 2.1));
    }
    bell.rotation.set(0.35, -0.5, -0.25);
    scene.add(bell);

    const camera = new PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.set(0, 0, 11);

    const size = () => {
      const { width, height } = host.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };
    size();
    const resize = new ResizeObserver(size);
    resize.observe(host);

    let px = 0;
    let py = 0;
    const move = (e: PointerEvent) => {
      px = (e.clientX / innerWidth - 0.5) * 2;
      py = (e.clientY / innerHeight - 0.5) * 2;
    };
    addEventListener("pointermove", move, { passive: true });

    let onScreen = true;
    const seen = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting));
    seen.observe(host);

    let frame = 0;
    let turn = 0;
    let last = performance.now();
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (!onScreen || document.hidden) {
        last = now;
        return;
      }
      turn += (now - last) / 1000;
      last = now;
      bell.rotation.y = -0.5 + turn * 0.35 + px * 0.25;
      bell.rotation.x = 0.35 + py * 0.15 + Math.sin(turn * 0.8) * 0.05;
      bell.position.y = Math.sin(turn * 1.1) * 0.12;
      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
      resize.disconnect();
      seen.disconnect();
      scene.traverse((o) => {
        if (o instanceof Mesh) o.geometry.dispose();
      });
      [iron, steel, ring].forEach((m) => m.dispose());
      scene.environment?.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={box} className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] md:block" aria-hidden />;
}
