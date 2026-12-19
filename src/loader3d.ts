import {
  ACESFilmicToneMapping, AmbientLight, DirectionalLight, Group, Mesh, PerspectiveCamera, PMREMGenerator, PointLight, Scene, SRGBColorSpace,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { grip, ironKit, plate, rod } from "./iron";

/** When each pair of plates hits the bar, and when the bar is lifted (seconds). Loader.tsx counts on the same clock. */
export const HITS = [0.6, 1.15, 1.7, 2.25];
export const LIFT = 2.85;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, v: number) => a + (b - a) * v;

/** A barbell in the dark. Plates slam on one pair at a time, the view shakes, then the bar is lifted out of sight. */
export function startLoader(host: HTMLElement) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  host.appendChild(renderer.domElement);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.add(new AmbientLight(0xffffff, 0.3));
  const key = new DirectionalLight(0xffffff, 2.8);
  key.position.set(2, 5, 4);
  scene.add(key);
  const volt = new PointLight(0xc8f31d, 80, 18);
  volt.position.set(-5, -1.5, 3);
  scene.add(volt);

  const kit = ironKit();
  const bar = new Group();
  bar.add(rod(0.11, 9.6, kit.steel), grip(kit, 0.112, 2.6));
  for (const side of [-1, 1]) bar.add(rod(0.2, 0.18, kit.steel, side * 2.3));
  const sizes = [[1.5, 0.42], [1.28, 0.38], [1.04, 0.34], [0.8, 0.3]];
  let x = 2.62;
  const pairs = sizes.map(([r, w]) => {
    const at = x + w / 2;
    x += w + 0.04;
    return [-1, 1].map((side) => {
      const p = plate(kit, r, w);
      p.userData = { side, at: at * side };
      bar.add(p);
      return p;
    });
  });
  scene.add(bar);

  const camera = new PerspectiveCamera(34, 1, 0.1, 60);
  let distance = 15;
  const size = () => {
    const { width, height } = host.getBoundingClientRect();
    renderer.setSize(width, height, false);
    camera.aspect = width / Math.max(height, 1);
    distance = 15 * Math.max(1, 1.6 / camera.aspect);
    camera.updateProjectionMatrix();
  };
  size();
  const resize = new ResizeObserver(size);
  resize.observe(host);

  let frame = 0;
  const t0 = performance.now();
  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    const t = (now - t0) / 1000;

    pairs.forEach((pair, i) => {
      // Each pair flies in from the side over the last 0.3s before its hit.
      const k = clamp((t - HITS[i] + 0.3) / 0.3);
      for (const p of pair) {
        p.visible = k > 0;
        p.position.x = p.userData.at + p.userData.side * (1 - k * k) * 9;
      }
    });
    // A jolt after each hit that dies away quickly.
    let jolt = 0;
    for (const h of HITS) if (t > h) jolt += Math.exp(-(t - h) * 14) * Math.sin((t - h) * 70);
    const up = clamp((t - LIFT) / 0.9);
    bar.position.y = -jolt * 0.16 + up * up * up * 9;
    bar.rotation.z = jolt * 0.012;
    bar.rotation.y = lerp(0.5, 0.22, clamp(t / 2.5));
    bar.rotation.x = 0.12;
    camera.position.set(jolt * 0.12, 0.4, distance - clamp(t / 4) * 1.2);
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  };
  frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    scene.traverse((o) => o instanceof Mesh && o.geometry.dispose());
    Object.values(kit).forEach((m) => m.dispose());
    scene.environment?.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
