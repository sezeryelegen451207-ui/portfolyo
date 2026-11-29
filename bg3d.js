import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

const canvas = document.getElementById("bg3d");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canvas) {
  try {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 14;

    const group = new THREE.Group();
    scene.add(group);

    const shapes = [
      { geo: new THREE.IcosahedronGeometry(2.6, 0), color: 0x6366f1, pos: [-7, 2.5, -2] },
      { geo: new THREE.TorusKnotGeometry(1.1, 0.32, 100, 14), color: 0xa855f7, pos: [7.5, 3, -4] },
      { geo: new THREE.OctahedronGeometry(1.7, 0), color: 0x22d3ee, pos: [6, -3.5, -1] },
      { geo: new THREE.TorusGeometry(1.5, 0.42, 12, 44), color: 0x6366f1, pos: [-6.5, -3, -3] },
      { geo: new THREE.DodecahedronGeometry(1.2, 0), color: 0xa855f7, pos: [0, 5.5, -6] },
    ];

    shapes.forEach(({ geo, color, pos }, i) => {
      const mesh = new THREE.Mesh(
        geo,
        new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0.35 })
      );
      mesh.position.set(pos[0], pos[1], pos[2]);
      mesh.userData = {
        speed: 0.15 + i * 0.05,
        phase: i * 1.7,
        floatAmp: 0.4 + i * 0.12,
        baseY: pos[1],
      };
      group.add(mesh);
    });

    const particleCount = 220;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 3;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({ color: 0x94a3b8, size: 0.07, transparent: true, opacity: 0.7 })
    );
    scene.add(particles);

    const mouse = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    window.addEventListener("mousemove", (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    function onResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let running = true;

    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      if (running) clock.getDelta();
    });

    function animate() {
      requestAnimationFrame(animate);
      if (!running) return;

      const t = clock.getElapsedTime();
      mouse.x += (target.x - mouse.x) * 0.04;
      mouse.y += (target.y - mouse.y) * 0.04;

      group.rotation.y = mouse.x * 0.25;
      group.rotation.x = mouse.y * 0.18;

      group.children.forEach((mesh) => {
        if (!mesh.userData.speed) return;
        mesh.rotation.x += 0.0018 * mesh.userData.speed * 2;
        mesh.rotation.y += 0.0025 * mesh.userData.speed * 2;
        mesh.position.y = mesh.userData.baseY + Math.sin(t * 0.6 + mesh.userData.phase) * mesh.userData.floatAmp;
      });

      particles.rotation.y = t * 0.02;
      particles.rotation.z = mouse.x * 0.05;

      renderer.render(scene, camera);
    }

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      animate();
    }
  } catch (err) {
    canvas.remove();
  }
}
