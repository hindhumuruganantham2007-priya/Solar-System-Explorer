
import * as THREE from "three";

// PLANET INFORMATION
const planets = [
  {
    name: "Mercury", type: "Terrestrial Planet", color: "#a9a39b",
    size: 0.38, distance: 3.2, speed: 0.9,
    diameter: "4,879 km", day: "58.6 Earth days", moons: "0",
    description: "Mercury is the smallest planet and the closest planet to the Sun. It has a rocky surface and extreme temperatures."
  },
  {
    name: "Venus", type: "Terrestrial Planet", color: "#e5b66f",
    size: 0.58, distance: 4.7, speed: 0.7,
    diameter: "12,104 km", day: "243 Earth days", moons: "0",
    description: "Venus is known for its thick atmosphere and extremely hot surface. It is the hottest planet in our solar system."
  },
  {
    name: "Earth", type: "Terrestrial Planet", color: "#398eff",
    size: 0.62, distance: 6.3, speed: 0.55,
    diameter: "12,742 km", day: "24 hours", moons: "1",
    description: "Earth is our home planet. It has liquid water on its surface and is the only world currently known to support life."
  },
  {
    name: "Mars", type: "Terrestrial Planet", color: "#d96b45",
    size: 0.48, distance: 8.0, speed: 0.43,
    diameter: "6,779 km", day: "24.6 hours", moons: "2",
    description: "Mars is called the Red Planet because of its reddish surface. Scientists study it to understand whether life may once have existed there."
  },
  {
    name: "Jupiter", type: "Gas Giant", color: "#d9a77b",
    size: 1.25, distance: 10.7, speed: 0.25,
    diameter: "139,820 km", day: "9.9 hours", moons: "95",
    description: "Jupiter is the largest planet. It is famous for its Great Red Spot, a giant storm that has lasted for centuries."
  },
  {
    name: "Saturn", type: "Gas Giant", color: "#e5cb91",
    size: 1.05, distance: 13.7, speed: 0.19,
    diameter: "116,460 km", day: "10.7 hours", moons: "146",
    description: "Saturn is famous for its beautiful ring system, made mostly of ice, rock and dust particles."
  },
  {
    name: "Uranus", type: "Ice Giant", color: "#83d6db",
    size: 0.78, distance: 16.5, speed: 0.14,
    diameter: "50,724 km", day: "17.2 hours", moons: "28",
    description: "Uranus is an ice giant with a blue-green appearance. It rotates on its side compared with most other planets."
  },
  {
    name: "Neptune", type: "Ice Giant", color: "#416fe5",
    size: 0.75, distance: 19.0, speed: 0.11,
    diameter: "49,244 km", day: "16.1 hours", moons: "16",
    description: "Neptune is the farthest known planet from the Sun. It is known for its deep blue colour and powerful winds."
  }
];

// HTML ELEMENTS
const planetList = document.getElementById("planetList");
const planetSearch = document.getElementById("planetSearch");
const detailOrb = document.getElementById("detailOrb");

let selectedPlanet = "Earth";
let planetMeshes = [];
let renderer, scene, camera;
let raycaster, pointer;
let animationFrame;

// CREATE PLANET DIRECTORY
planets.forEach((planet, index) => {
  const button = document.createElement("button");
  button.className = "planet-button";
  button.innerHTML = `
    <span class="planet-dot" style="background:${planet.color};color:${planet.color}"></span>
    <span>
      <strong>${planet.name}</strong>
      <small>${planet.type}</small>
    </span>
  `;

  button.addEventListener("click", () => selectPlanet(planet.name));
  planetList.appendChild(button);
});

// SHOW PLANET INFORMATION
function selectPlanet(name) {
  const planet = planets.find(item => item.name === name);
  if (!planet) return;

  selectedPlanet = name;

  document.getElementById("planetType").textContent = planet.type.toUpperCase();
  document.getElementById("planetName").textContent = planet.name;
  document.getElementById("planetDescription").textContent = planet.description;
  document.getElementById("planetDiameter").textContent = planet.diameter;
  document.getElementById("planetDay").textContent = planet.day;
  document.getElementById("planetMoons").textContent = planet.moons;

  detailOrb.style.background =
    `radial-gradient(circle at 30% 25%, white, ${planet.color} 40%, #10152d 90%)`;
  detailOrb.style.boxShadow =
    `inset -20px -20px 35px rgba(0,0,0,.5), 0 0 45px ${planet.color}55`;

  document.querySelectorAll(".planet-button").forEach(button => {
    button.classList.toggle(
      "active",
      button.querySelector("strong").textContent === name
    );
  });
}

// SEARCH PLANETS
planetSearch.addEventListener("input", () => {
  const searchValue = planetSearch.value.toLowerCase().trim();

  document.querySelectorAll(".planet-button").forEach(button => {
    const name = button.querySelector("strong").textContent.toLowerCase();
    button.style.display = name.includes(searchValue) ? "flex" : "none";
  });
});

selectPlanet("Earth");

// THREE.JS SCENE
const canvasContainer = document.getElementById("solarCanvas");

scene = new THREE.Scene();
scene.background = new THREE.Color(0x080b20);

camera = new THREE.PerspectiveCamera(
  45,
  canvasContainer.clientWidth / canvasContainer.clientHeight,
  0.1,
  150
);

camera.position.set(0, 21, 27);
camera.lookAt(0, 0, 0);

renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
canvasContainer.appendChild(renderer.domElement);

// LIGHTS
const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
scene.add(ambientLight);

const sunLight = new THREE.PointLight(0xffd7a0, 250, 100);
sunLight.position.set(0, 0, 0);
scene.add(sunLight);

// SUN
const sunGeometry = new THREE.SphereGeometry(1.45, 48, 48);
const sunMaterial = new THREE.MeshBasicMaterial({ color: 0xffc45c });
const sun = new THREE.Mesh(sunGeometry, sunMaterial);
scene.add(sun);

const sunGlow = new THREE.PointLight(0xffa52f, 4, 30);
sunGlow.position.set(0, 0, 0);
scene.add(sunGlow);

// SUN GLOW EFFECT
const glowGeometry = new THREE.SphereGeometry(1.8, 32, 32);
const glowMaterial = new THREE.MeshBasicMaterial({
  color: 0xffa52f,
  transparent: true,
  opacity: 0.12
});
scene.add(new THREE.Mesh(glowGeometry, glowMaterial));

// STAR FIELD
const starGeometry = new THREE.BufferGeometry();
const starPositions = [];

for (let i = 0; i < 1800; i++) {
  starPositions.push(
    (Math.random() - 0.5) * 100,
    (Math.random() - 0.5) * 65,
    (Math.random() - 0.5) * 100
  );
}

starGeometry.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(starPositions, 3)
);

const starMaterial = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 0.09,
  transparent: true,
  opacity: 0.85
});

const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

// CREATE ORBIT RINGS
function createOrbit(distance) {
  const points = [];
  for (let i = 0; i <= 150; i++) {
    const angle = (i / 150) * Math.PI * 2;
    points.push(
      new THREE.Vector3(
        Math.cos(angle) * distance,
        0,
        Math.sin(angle) * distance
      )
    );
  }

  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const material = new THREE.LineBasicMaterial({
    color: 0x7777bb,
    transparent: true,
    opacity: 0.35
  });

  const orbit = new THREE.Line(geometry, material);
  scene.add(orbit);
}

// CREATE PLANETS
planets.forEach((planet, index) => {
  createOrbit(planet.distance);

  const geometry = new THREE.SphereGeometry(planet.size, 40, 40);

  const material = new THREE.MeshStandardMaterial({
    color: planet.color,
    roughness: 0.85,
    metalness: 0.05
  });

  const mesh = new THREE.Mesh(geometry, material);

  mesh.userData = {
    name: planet.name,
    distance: planet.distance,
    speed: planet.speed,
    angle: index * 0.8
  };

  scene.add(mesh);
  planetMeshes.push(mesh);

  // SATURN RINGS
  if (planet.name === "Saturn") {
    const ringGeometry = new THREE.RingGeometry(1.35, 2.1, 80);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xd6c19b,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.8
    });

    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = -Math.PI / 2.4;
    mesh.add(ring);
  }
});

// PLANET CLICK DETECTION
raycaster = new THREE.Raycaster();
pointer = new THREE.Vector2();

renderer.domElement.addEventListener("click", event => {
  const rect = renderer.domElement.getBoundingClientRect();

  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(pointer, camera);

  const hits = raycaster.intersectObjects(planetMeshes);

  if (hits.length > 0) {
    selectPlanet(hits[0].object.userData.name);
  }
});

// ANIMATION
const clock = new THREE.Clock();

function animate() {
  animationFrame = requestAnimationFrame(animate);

  const elapsed = clock.getElapsedTime();

  planetMeshes.forEach(mesh => {
    const data = mesh.userData;
    const angle = data.angle + elapsed * data.speed * 0.12;

    mesh.position.x = Math.cos(angle) * data.distance;
    mesh.position.z = Math.sin(angle) * data.distance;

    mesh.rotation.y += 0.003;
  });

  sun.rotation.y += 0.001;
  stars.rotation.y += 0.00004;

  renderer.render(scene, camera);
}

animate();

// RESPONSIVE CANVAS
const resizeObserver = new ResizeObserver(() => {
  const width = canvasContainer.clientWidth;
  const height = canvasContainer.clientHeight;

  if (!width || !height) return;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
});

resizeObserver.observe(canvasContainer);

// DARK / LIGHT MODE
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent =
    document.body.classList.contains("light") ? "☾" : "☼";
});

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// SPACE QUIZ
const questions = [
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Neptune"],
    answer: "Mars"
  },
  {
    question: "Which is the largest planet in our solar system?",
    options: ["Earth", "Saturn", "Jupiter", "Uranus"],
    answer: "Jupiter"
  },
  {
    question: "Which planet is famous for its rings?",
    options: ["Mercury", "Mars", "Saturn", "Venus"],
    answer: "Saturn"
  },
  {
    question: "Which planet is closest to the Sun?",
    options: ["Earth", "Mercury", "Venus", "Mars"],
    answer: "Mercury"
  },
  {
    question: "Which planet is our home?",
    options: ["Earth", "Neptune", "Jupiter", "Uranus"],
    answer: "Earth"
  }
];

const quizModal = document.getElementById("quizModal");
const questionText = document.getElementById("questionText");
const questionCount = document.getElementById("questionCount");
const answerOptions = document.getElementById("answerOptions");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuestion = document.getElementById("nextQuestion");
const quizProgress = document.getElementById("quizProgress");

let currentQuestion = 0;
let score = 0;
let answered = false;

function openQuiz() {
  currentQuestion = 0;
  score = 0;
  quizModal.classList.add("show");
  quizModal.setAttribute("aria-hidden", "false");
  loadQuestion();
}

function closeQuiz() {
  quizModal.classList.remove("show");
  quizModal.setAttribute("aria-hidden", "true");
}

function loadQuestion() {
  answered = false;

  const question = questions[currentQuestion];

  questionCount.textContent =
    `QUESTION ${currentQuestion + 1} OF ${questions.length}`;

  questionText.textContent = question.question;
  quizFeedback.textContent = "";
  answerOptions.innerHTML = "";

  quizProgress.style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  nextQuestion.disabled = true;
  nextQuestion.textContent =
    currentQuestion === questions.length - 1 ? "See Results →" : "Next Question →";

  question.options.forEach(option => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.textContent = option;

    button.addEventListener("click", () => {
      if (answered) return;
      answered = true;

      const correct = option === question.answer;

      if (correct) {
        score++;
        button.classList.add("correct");
        quizFeedback.textContent = "Correct answer! Excellent work. ✦";
      } else {
        button.classList.add("wrong");
        quizFeedback.textContent = `Not quite! The correct answer is ${question.answer}.`;
      }

      [...answerOptions.children].forEach(answer => {
        answer.disabled = true;
        if (answer.textContent === question.answer) {
          answer.classList.add("correct");
        }
      });

      nextQuestion.disabled = false;
    });

    answerOptions.appendChild(button);
  });
}

function showResults() {
  questionCount.textContent = "MISSION COMPLETED";
  questionText.textContent = "Your Cosmic Score ✦";
  answerOptions.innerHTML = "";
  quizFeedback.textContent =
    `You scored ${score} out of ${questions.length}!`;

  nextQuestion.textContent = "Play Again ↻";
  nextQuestion.disabled = false;
  quizProgress.style.width = "100%";

  nextQuestion.onclick = openQuiz;
}

function handleNextQuestion() {
  if (!answered) return;

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showResults();
  }
}

document.getElementById("startQuiz").addEventListener("click", openQuiz);
document.getElementById("closeQuiz").addEventListener("click", closeQuiz);

nextQuestion.addEventListener("click", () => {
  if (questionCount.textContent === "MISSION COMPLETED") {
    openQuiz();
  } else {
    handleNextQuestion();
  }
});

quizModal.addEventListener("click", event => {
  if (event.target === quizModal) closeQuiz();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeQuiz();
});
