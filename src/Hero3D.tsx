import { useEffect, useRef, useState } from "react";
import {
  AmbientLight, DirectionalLight, Group, Mesh, PMREMGenerator,
  PerspectiveCamera, PointLight, Scene, WebGLRenderer, SRGBColorSpace, ACESFilmicToneMapping,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { grip, ironKit, plate, rod } from "./iron";

/** A dumbbell that turns slowly and leans towards the pointer. Drawing stops off screen and in hidden tabs. */
export default function Hero3D() {
  const box = useRef<HTMLDivElement>(null);
  const [go, setGo] = useState(false);

  // Setting up 3D stalls a slow machine for a moment: not while the opening film is playing.
  useEffect(() => {
    const timer = setInterval(() => {
      if (document.documentElement.classList.contains("intro")) return;
      setGo(true);
      clearInterval(timer);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const host = box.current;
    if (!host || !go) return;
    const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = ACESFilmicToneMapping;
    host.appendChild(renderer.domElement);
    // Without this the canvas shows at its buffer size: far too big on Retina and other high-density screens.
    renderer.domElement.style.width = renderer.domElement.style.height = "100%";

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

    const kit = ironKit();
    const bell = new Group();
    bell.add(rod(0.17, 4.4, kit.steel), grip(kit, 0.172, 1.7));
    for (const side of [-1, 1]) {
      for (const [r, w, at] of [[1.15, 0.36, 1.45], [0.95, 0.32, 1.83]]) {
        const p = plate(kit, r, w);
        p.position.x = side * at;
        bell.add(p);
      }
      bell.add(rod(0.3, 0.16, kit.volt, side * 1.16), rod(0.2, 0.3, kit.steel, side * 2.16));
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
      // Also rests while the intro covers the page.
      if (!onScreen || document.hidden || document.documentElement.classList.contains("intro")) {
        last = now;
        return;
      }
      turn += (now - last) / 1000;
      last = now;
      // Sways either side of a three-quarter view: a full turn would show it end-on, as a flat disc.
      bell.rotation.y = -0.45 + Math.sin(turn * 0.5) * 0.4 + px * 0.25;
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
      Object.values(kit).forEach((m) => m.dispose());
      scene.environment?.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [go]);

  return <div ref={box} className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] md:block" aria-hidden />;
}
