// script.js

const searchBtn = document.getElementById("searchBtn");
const ingredientInput = document.getElementById("ingredientInput");
const resultsDiv = document.getElementById("results");
const earBtn = document.getElementById("earBtn");
const earCanvas = document.getElementById("earViz");
const suggestChips = document.getElementById("suggestChips");
const autocompletePanel = document.getElementById("autocomplete");
const surpriseBtn = document.getElementById("surpriseBtn");

// Suggestions data
const popularIngredients = [
  "tomato", "onion", "garlic", "basil", "chicken", "egg", "cheese", "spinach",
  "beef", "rice", "pasta", "mushroom", "lemon", "ginger", "potato", "carrot",
  "bell pepper", "cilantro", "yogurt", "avocado"
];

const surpriseCombos = [
  ["tomato", "basil", "mozzarella"],
  ["chicken", "lemon", "garlic"],
  ["beef", "mushroom", "onion"],
  ["spinach", "feta", "egg"],
  ["avocado", "cilantro", "lime"],
  ["pasta", "tomato", "parmesan"],
  ["rice", "ginger", "soy sauce"],
  ["potato", "cheese", "chive"],
];

function renderChips() {
  if (!suggestChips) return;
  suggestChips.innerHTML = popularIngredients.slice(0, 14).map(i => `
    <button class="chip" data-ingredient="${i}">${i}</button>
  `).join("");

  suggestChips.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => addIngredient(btn.dataset.ingredient));
  });
}

function addIngredient(ing) {
  const current = ingredientInput.value.trim();
  if (!current) {
    ingredientInput.value = ing;
  } else {
    const parts = current.split(',').map(s => s.trim()).filter(Boolean);
    if (!parts.includes(ing)) parts.push(ing);
    ingredientInput.value = parts.join(', ');
  }
}

function filterAutocomplete(query) {
  if (!autocompletePanel) return;
  const q = query.toLowerCase().trim();
  if (!q) { autocompletePanel.classList.add('hidden'); autocompletePanel.innerHTML = ''; return; }
  const matches = popularIngredients.filter(i => i.toLowerCase().includes(q)).slice(0, 8);
  if (matches.length === 0) { autocompletePanel.classList.add('hidden'); autocompletePanel.innerHTML = ''; return; }
  autocompletePanel.innerHTML = matches.map(m => `<div class="autocomplete-item" data-ingredient="${m}">${m}</div>`).join('');
  autocompletePanel.classList.remove('hidden');
  autocompletePanel.querySelectorAll('.autocomplete-item').forEach(el => {
    el.addEventListener('click', () => {
      addIngredient(el.dataset.ingredient);
      autocompletePanel.classList.add('hidden');
      ingredientInput.focus();
    });
  });
}

if (ingredientInput) {
  ingredientInput.addEventListener('input', () => filterAutocomplete(ingredientInput.value));
  ingredientInput.addEventListener('blur', () => setTimeout(() => autocompletePanel && autocompletePanel.classList.add('hidden'), 150));
}

if (surpriseBtn) {
  surpriseBtn.addEventListener('click', () => {
    const combo = surpriseCombos[Math.floor(Math.random() * surpriseCombos.length)];
    ingredientInput.value = combo.join(', ');
    searchBtn.click();
  });
}

renderChips();

// Magical cursor trail
let cursorTrail = [];
const maxTrailLength = 8;

function createCursorTrail() {
  const cursor = document.createElement('div');
  cursor.className = 'magic-cursor';
  document.body.appendChild(cursor);
  return cursor;
}

function updateCursorTrail(e) {
  cursorTrail.push({ x: e.clientX, y: e.clientY, time: Date.now() });
  
  if (cursorTrail.length > maxTrailLength) {
    cursorTrail.shift();
  }
  
  // Remove old trail elements
  const oldTrails = document.querySelectorAll('.magic-cursor');
  oldTrails.forEach(trail => {
    if (Date.now() - trail.dataset.time > 1000) {
      trail.remove();
    }
  });
  
  // Create new trail element
  const trail = createCursorTrail();
  trail.style.left = e.clientX - 10 + 'px';
  trail.style.top = e.clientY - 10 + 'px';
  trail.dataset.time = Date.now();
  
  // Add sparkle effect on click
  if (e.type === 'click') {
    createSparkle(e.clientX, e.clientY);
  }
}

function createSparkle(x, y) {
  for (let i = 0; i < 3; i++) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.width = '3px';
    sparkle.style.height = '3px';
    sparkle.style.background = `hsl(${Math.random() * 60 + 200}, 50%, 60%)`;
    sparkle.style.borderRadius = '50%';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '9999';
    sparkle.style.animation = `sparkleFloat 0.8s ease-out forwards`;
    
    const angle = (i / 3) * Math.PI * 2;
    const distance = 20 + Math.random() * 15;
    const endX = x + Math.cos(angle) * distance;
    const endY = y + Math.sin(angle) * distance;
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
      sparkle.style.transform = `translate(${endX - x}px, ${endY - y}px)`;
      sparkle.style.opacity = '0';
    }, 10);
    
    setTimeout(() => sparkle.remove(), 800);
  }
}

// Add sparkle animation to CSS
const style = document.createElement('style');
style.textContent = `
  @keyframes sparkleFloat {
    0% { transform: translate(0, 0) scale(1); opacity: 1; }
    100% { transform: translate(var(--end-x, 0), var(--end-y, 0)) scale(0); opacity: 0; }
  }
`;
document.head.appendChild(style);

// Add magical interactions
document.addEventListener('mousemove', updateCursorTrail);
document.addEventListener('click', updateCursorTrail);

// Elegant loading animation
function showMagicalLoading() {
  const loadingTexts = [
    'Searching recipes...',
    'Finding culinary inspiration...',
    'Discovering flavors...',
    'Curating suggestions...',
    'Preparing results...'
  ];
  
  let textIndex = 0;
  const interval = setInterval(() => {
    if (resultsDiv) {
      resultsDiv.innerHTML = `<p class="text-slate-400 text-center">${loadingTexts[textIndex]}</p>`;
      textIndex = (textIndex + 1) % loadingTexts.length;
    }
  }, 1000);
  
  return interval;
}

// Subtle search effects
function createSearchParticles() {
  for (let i = 0; i < 6; i++) {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.left = Math.random() * window.innerWidth + 'px';
    particle.style.top = Math.random() * window.innerHeight + 'px';
    particle.style.width = '4px';
    particle.style.height = '4px';
    particle.style.background = `hsl(${Math.random() * 60 + 200}, 60%, 60%)`;
    particle.style.borderRadius = '50%';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '9998';
    particle.style.animation = `particleFloat 2s ease-out forwards`;
    particle.style.animationDelay = Math.random() * 1 + 's';
    
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 2000);
  }
}

// Add particle animation
const particleStyle = document.createElement('style');
particleStyle.textContent = `
  @keyframes particleFloat {
    0% { transform: translateY(0) rotate(0deg); opacity: 1; }
    100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
  }
`;
document.head.appendChild(particleStyle);

// Audio visualization setup
let audioContext;
let analyser;
let dataArray;
let mediaStream;
let rafId;

function startVisualization() {
  if (!earCanvas) return;
  const ctx = earCanvas.getContext("2d");
  const { width, height } = earCanvas;

  function draw() {
    rafId = requestAnimationFrame(draw);
    if (!analyser) return;
    analyser.getByteFrequencyData(dataArray);

    ctx.clearRect(0, 0, width, height);

    const centerX = width / 2;
    const centerY = height / 2;
    const maxRadius = Math.min(width, height) / 2 - 6;

    // Ambient glow
    const avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
    const glow = Math.min(1, avg / 160);
    const gradient = ctx.createRadialGradient(centerX, centerY, 12, centerX, centerY, maxRadius);
    gradient.addColorStop(0, `rgba(20,184,166,${0.35 + glow * 0.35})`);
    gradient.addColorStop(1, `rgba(13,148,136,0.05)`);
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, maxRadius, 0, Math.PI * 2);
    ctx.fill();

    // Circular bars
    const bars = 48;
    for (let i = 0; i < bars; i++) {
      const angle = (i / bars) * Math.PI * 2;
      const magnitude = dataArray[i] / 255; // 0..1
      const inner = maxRadius * 0.55;
      const outer = inner + 22 + magnitude * 26;
      const x1 = centerX + Math.cos(angle) * inner;
      const y1 = centerY + Math.sin(angle) * inner;
      const x2 = centerX + Math.cos(angle) * outer;
      const y2 = centerY + Math.sin(angle) * outer;
      ctx.strokeStyle = `rgba(13,148,136,${0.3 + magnitude * 0.6})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
  }
  draw();
}

function stopVisualization() {
  if (rafId) cancelAnimationFrame(rafId);
  if (earCanvas) earCanvas.getContext("2d").clearRect(0, 0, earCanvas.width, earCanvas.height);
}

// Speech Recognition
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;
let listening = false;

async function startListening() {
  try {
    // Mic stream for visualization
    mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const source = audioContext.createMediaStreamSource(mediaStream);
    analyser = audioContext.createAnalyser();
    analyser.fftSize = 128;
    dataArray = new Uint8Array(analyser.frequencyBinCount);
    source.connect(analyser);
    startVisualization();

    // Recognition
    if (SpeechRecognition) {
      recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.interimResults = true;
      recognition.continuous = false;

      let transcriptFinal = "";

      recognition.onresult = (event) => {
        let interim = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          if (res.isFinal) transcriptFinal += res[0].transcript;
          else interim += res[0].transcript;
        }
        ingredientInput.value = (transcriptFinal + " " + interim).trim();
      };

      recognition.onend = () => {
        stopListening();
        // Auto-search if we captured something
        const spoken = ingredientInput.value.trim();
        if (spoken) {
          searchBtn.click();
        }
      };

      recognition.onerror = () => {
        stopListening();
      };

      recognition.start();
    } else {
      // Fallback: keep visualization only
    }
    earBtn.classList.add("listening");
    listening = true;
  } catch (e) {
    console.error(e);
    alert("Microphone permission is required to use voice input.");
    stopListening();
  }
}

function stopListening() {
  earBtn.classList.remove("listening");
  listening = false;
  stopVisualization();
  if (recognition) {
    try { recognition.stop(); } catch (_) {}
  }
  if (audioContext) {
    try { audioContext.close(); } catch (_) {}
    audioContext = null;
  }
  if (mediaStream) {
    mediaStream.getTracks().forEach(t => t.stop());
    mediaStream = null;
  }
  analyser = null;
  dataArray = null;
}

if (earBtn) {
  earBtn.addEventListener("click", () => {
    if (listening) stopListening();
    else startListening();
  });
}

searchBtn.addEventListener("click", async () => {
  const ingredients = ingredientInput.value.trim();
  if (!ingredients) {
    alert("Please enter at least one ingredient!");
    return;
  }

  // Show magical loading with particles
  createSearchParticles();
  const loadingInterval = showMagicalLoading();

  try {
    // 💡 VERCEL CHANGE: Call the Vercel API Route at /api/recipes
    const res = await fetch(`/api/recipes?ingredients=${ingredients}`);
    const data = await res.json();

    clearInterval(loadingInterval);
    
    if (data.error) {
        resultsDiv.innerHTML = `<p class="text-red-500 text-center">Error: ${data.error}. Check the console for details.</p>`;
        return;
    }
    
    if (data.length === 0) {
      resultsDiv.innerHTML = `<p class="text-red-500 text-center">No recipes found. Try different ingredients.</p>`;
      return;
    }

    resultsDiv.innerHTML = data
      .map(
        recipe => `
        <div class="card-magic rounded-xl overflow-hidden">
          <img src="${recipe.image}" alt="${recipe.title}" class="w-full h-40 object-cover">
          <div class="p-4">
            <h2 class="text-lg font-semibold mb-2">${recipe.title}</h2>
            <a href="https://spoonacular.com/recipes/${recipe.title
              .toLowerCase()
              .replace(/ /g, "-")}-${recipe.id}" 
               target="_blank" 
               class="hover:underline">
              View Recipe
            </a>
          </div>
        </div>
      `
      )
      .join("");
  } catch (err) {
    clearInterval(loadingInterval);
    resultsDiv.innerHTML = `<p class="text-red-500 text-center">Error fetching recipes. Please try again later.</p>`;
    console.error(err);
  }
});