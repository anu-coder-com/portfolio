import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function createModel(
  host: HTMLDivElement,
  cargo?: { name: string; color: string },
) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
  host.append(canvas);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(33, 1, 0.01, 50);
  camera.position.z = cargo ? 6 : 5.6;
  const group = new T.Group();
  const light = new T.DirectionalLight(0xffedd3, 2.4);
  light.position.set(2, 4, 5);
  scene.add(group, light, new T.HemisphereLight(0xfffff5, 0xc2bfca, 2));
  const textures: T.CanvasTexture[] = [];
  const materials: T.Material[] = [];
  const shapes: T.BufferGeometry[] = [];
  function piece(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: string,
    r = 0.02,
  ) {
    const geo = new RoundedBoxGeometry(w, h, d, 2, r);
    const mat = new T.MeshStandardMaterial({
      color,
      roughness: 0.55,
      metalness: 0.17,
    });
    shapes.push(geo);
    materials.push(mat);
    const mesh = new T.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    group.add(mesh);
  }
  function face(side: number) {
    const img = document.createElement("canvas");
    img.width = 1024;
    img.height = 600;
    const c = img.getContext("2d")!;
    c.fillStyle = cargo?.color ?? "#1f2726";
    c.beginPath();
    c.roundRect(0, 0, 1024, 600, cargo ? 6 : 50);
    c.fill();
    c.fillStyle = "#fff4dc";
    if (cargo) {
      c.textAlign = "center";
      c.font = "900 125px sans-serif";
      c.fillText(
        side === 1 ? cargo.name.toUpperCase() : "DELHI",
        512,
        346,
        920,
      );
    } else {
      c.font = "bold 42px monospace";
      c.fillText(
        side === 1 ? "DELHI    /    METRO PASS" : "CONTACT    /    DELHI",
        55,
        90,
      );
      c.fillStyle = "#e1432d";
      c.fillRect(0, 244, 1024, 86);
      c.strokeStyle = "#e1432d";
      c.lineWidth = 27;
      c.beginPath();
      c.arc(803, 287, 155, 0, Math.PI * 2);
      c.stroke();
      c.fillStyle = "#fff4dc";
      c.font = "bold 67px Georgia";
      c.fillText(
        side === 1 ? "Prince Gupta" : "prince.imao4@gmail.com",
        55,
        475,
        902,
      );
      c.font = "32px monospace";
      c.fillText(
        side === 1
          ? "FULL STACK DEVELOPER      110001"
          : "GITHUB.COM / PRINCEIMAO",
        57,
        540,
      );
    }
    const texture = new T.CanvasTexture(img);
    texture.colorSpace = T.SRGBColorSpace;
    textures.push(texture);
    const geo = new T.PlaneGeometry(cargo ? 2.25 : 3.85, cargo ? 1 : 2.28);
    const mat = new T.MeshBasicMaterial({ map: texture, transparent: true });
    shapes.push(geo);
    materials.push(mat);
    const mesh = new T.Mesh(geo, mat);
    mesh.position.z = side * (cargo ? 0.765 : 0.049);
    mesh.rotation.y = side > 0 ? 0 : Math.PI;
    group.add(mesh);
  }
  if (cargo) {
    piece(0, 0, 0, 4, 1.68, 1.38, cargo.color);
    for (const side of [1, -1]) {
      for (let i = 0; i <= 22; i++)
        piece((i - 11) * 0.17, 0, side * 0.7, 0.085, 1.56, 0.1, cargo.color);
      for (const y of [-0.8, 0.8])
        piece(0, y, side * 0.7, 4.04, 0.1, 0.12, cargo.color);
      for (const z of [-0.6, -0.35, 0.35, 0.6])
        piece(side * 2, 0, z, 0.08, 1.58, 0.06, "#c0beb5");
    }
  } else piece(0, 0, 0, 3.8, 2.24, 0.09, "#201b16", 0.05);
  face(1);
  face(-1);
  let x = cargo ? 0.24 : -0.08,
    y = cargo ? -0.46 : 0.16,
    raf = 0,
    grab = false,
    dx = 0,
    dy = 0,
    moved = 0;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  group.rotation.z = cargo ? 0 : -0.07;
  function paint() {
    cancelAnimationFrame(raf);
    const factor = reduce.matches || grab ? 1 : 0.18;
    group.rotation.y += (y - group.rotation.y) * factor;
    group.rotation.x += (x - group.rotation.x) * factor;
    renderer.render(scene, camera);
    if (Math.abs(y - group.rotation.y) + Math.abs(x - group.rotation.x) > 0.002)
      raf = requestAnimationFrame(paint);
  }
  const size = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    paint();
  });
  size.observe(host);
  const btn = host.parentElement!;
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    grab = true;
    moved = 0;
    btn.dataset.drag = "false";
    dx = e.clientX;
    dy = e.clientY;
  };
  canvas.onpointermove = (e) => {
    if (!grab) return;
    moved += Math.abs(e.clientX - dx) + Math.abs(e.clientY - dy);
    if (moved > 4) btn.dataset.drag = "true";
    y += (e.clientX - dx) * 0.014;
    x = Math.max(-0.95, Math.min(0.95, x + (e.clientY - dy) * 0.008));
    dx = e.clientX;
    dy = e.clientY;
    paint();
  };
  canvas.onlostpointercapture = () => {
    grab = false;
  };
  return {
    turn() {
      y += Math.PI;
      x = cargo ? 0.24 : 0;
      paint();
    },
    dispose() {
      cancelAnimationFrame(raf);
      size.disconnect();
      [...textures, ...materials, ...shapes].forEach((item) => item.dispose());
      renderer.dispose();
      canvas.remove();
    },
  };
}
