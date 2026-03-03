import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { color, positionLocal, screenUV } from "three/tsl";
const w = window.innerWidth;
const h = window.innerHeight;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);
const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
camera.position.z = 5;
const renderer = new THREE.WebGPURenderer({ antialias: true });
renderer.setSize(w, h);
document.body.appendChild(renderer.domElement);

const ctrls = new OrbitControls(camera, renderer.domElement);
ctrls.enableDamping = true;

const geometry = new THREE.TorusKnotGeometry(1.0, 0.35, 256, 64);
const material = new THREE.MeshStandardNodeMaterial({
  color: 0xff0066,
});
material.colorNode = positionLocal.mul(2.0);
const knot = new THREE.Mesh(geometry, material);
scene.add(knot);

const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444);
scene.add(hemiLight);

// background
const bgColor = screenUV.y.mix(color(0x102050), color(0x102050));
const bgVignette = screenUV.distance(.35).remapClamp(0.0, 0.6).oneMinus();
const bgIntensity = 1;
scene.backgroundNode = bgColor.mul(bgVignette.mul(bgIntensity));

function animate() {
  requestAnimationFrame(animate);
  knot.rotation.x += 0.01;
  knot.rotation.y += 0.02;
  renderer.renderAsync(scene, camera);
  ctrls.update();
}

animate();

function handleWindowResize () {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', handleWindowResize, false);