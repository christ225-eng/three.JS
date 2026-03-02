import * as THREE from "three";
import resize from "./resize";

const canvas = document.querySelector(".webgl");

const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000,
);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth, window.innerHeight);

const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: "red" });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

renderer.render(scene, camera);

resize(camera, renderer);



const group = new THREE.Group();
group.position.x = -2;
group.rotation.x = Math.PI / 4;
scene.add(group);

const redMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
const blueMaterial = new THREE.MeshBasicMaterial({ color: 0x0000ff });

const leftCube = new THREE.Mesh(geometry, redMaterial);
leftCube.position.x = -2;

const rightCube = new THREE.Mesh(geometry, blueMaterial);
rightCube.position.x = 2;

const topCube = new THREE.Mesh(geometry, material);
topCube.position.y = 2;

group.add(leftCube);
group.add(rightCube);
group.add(topCube);

group.position.y = 1;

renderer.render(scene, camera);

resize(camera, renderer);

function animate() {
    requestAnimationFrame(animate);
    group.rotation.x += 0.01;
    cube.rotation.y += 0.01;
    renderer.render(scene, camera);
}

animate();