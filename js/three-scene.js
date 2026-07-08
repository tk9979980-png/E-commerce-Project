// three-scene.js - Three.js Interactive 3D Background Sphere for Hero Section

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('three-bg-canvas-container');
  if (!container) return; // Only execute if canvas container exists

  // Standard checks for Three.js loading
  if (typeof THREE === 'undefined') {
    console.warn("Three.js is not loaded. Skipping 3D animation.");
    return;
  }

  // --- VARIABLES ---
  let scene, camera, renderer, particleSystem;
  let width = container.clientWidth;
  let height = container.clientHeight;
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  // --- INIT ---
  function init() {
    // 1. Scene
    scene = new THREE.Scene();

    // 2. Camera
    camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 30;

    // 3. Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 4. Geometry (Particle Sphere)
    const particleCount = 1200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorPrimary = new THREE.Color('#7c4dff');
    const colorAccent = new THREE.Color('#ffc107');

    for (let i = 0; i < particleCount; i++) {
      // Create sphere shell distribution
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 12 + Math.random() * 2; // shell thickness

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      // Interpolate colors between Primary and Accent
      const mixRatio = Math.random();
      const finalColor = colorPrimary.clone().lerp(colorAccent, mixRatio);
      
      colors[i * 3] = finalColor.r;
      colors[i * 3 + 1] = finalColor.g;
      colors[i * 3 + 2] = finalColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // 5. Material
    // Create circular particles via basic shader canvas simulation or flat squares with high pixel density
    const material = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    // 6. System
    particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);

    // 7. Event Listeners
    window.addEventListener('resize', onWindowResize);
    document.addEventListener('mousemove', onMouseMove);
    
    // Start loop
    animate();
  }

  // --- EVENTS ---
  function onWindowResize() {
    width = container.clientWidth;
    height = container.clientHeight;
    
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    
    renderer.setSize(width, height);
  }

  function onMouseMove(event) {
    // Standardized mouse coordinates between -1 and 1
    mouseX = (event.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
    mouseY = (event.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
  }

  // --- ANIMATE ---
  function animate() {
    requestAnimationFrame(animate);

    // Rotate particle system slowly
    if (particleSystem) {
      particleSystem.rotation.y += 0.0015;
      particleSystem.rotation.x += 0.0005;

      // Parallax interaction drift based on mouse
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      particleSystem.rotation.y += targetX * 0.01;
      particleSystem.rotation.x += targetY * 0.01;
    }

    renderer.render(scene, camera);
  }

  // Fire up
  init();
});
