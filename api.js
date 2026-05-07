// Silly HTTP Dog Viewer - Making HTTP Errors Adorable Since 2026
const sillyMessages = {
  100: "Continue... the dog is still loading!",
  200: "OK! That dog is PERFECT! 🐕",
  201: "Created! A brand new doggo exists!",
  204: "No Content... but the dog is still magnificent!",
  301: "Moved Permanently... the dog ran away!",
  302: "Found! We discovered this dog!",
  304: "Not Modified... the dog hasn't changed a bit!",
  400: "Bad Request... this dog is confused!",
  401: "Unauthorized... this is a SECRET dog!",
  403: "Forbidden... you cannot see this doggo!",
  404: "Not Found... the dog has LEFT THE BUILDING! 🚀",
  418: "I'm a teapot... this dog is SPICY! ☕",
  500: "Internal Server Error... the dog is broken!",
  502: "Bad Gateway... the dog took a wrong turn!",
  503: "Service Unavailable... the dog is napping!",
  418: "I'm a teapot... THIS DOG IS A TEAPOT! ☕"
};

function loadDog() {
  const code = document.getElementById("statusCode").value;
  const img = document.getElementById("apiImage");
  const dogName = document.getElementById("dogName");
  const sillyText = document.getElementById("sillyText");
  
  // Validate input
  if (!code || code < 100 || code > 599) {
    showError("Please enter a valid HTTP status code (100-599)!");
    return;
  }
  
  // Show loading state
  img.style.opacity = "0.5";
  dogName.textContent = "🐕 Loading the doggo...";
  
  // Try to load the image
  const tempImg = new Image();
  tempImg.onload = function() {
    img.src = `https://http.dog/${code}.jpg`;
    img.style.opacity = "1";
    dogName.textContent = `HTTP ${code} Doggo`;
    sillyText.textContent = sillyMessages[code] || `This is a dog! Status: ${code}`;
    confetti();
  };
  
  tempImg.onerror = function() {
    showError(`No doggo found for code ${code}! Try another status code!`);
  };
  
  tempImg.src = `https://http.dog/${code}.jpg`;
}

function showError(message) {
  const sillyText = document.getElementById("sillyText");
  sillyText.textContent = "❌ " + message;
  sillyText.style.color = "#ff6b6b";
  document.getElementById("apiImage").style.opacity = "1";
}

// Silly confetti effect
function confetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const particles = [];
  for (let i = 0; i < 50; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -10,
      vx: (Math.random() - 0.5) * 8,
      vy: Math.random() * 5 + 3,
      life: 1
    });
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach((p, i) => {
      p.y += p.vy;
      p.x += p.vx;
      p.life -= 0.02;
      
      ctx.globalAlpha = p.life;
      ctx.font = "30px Arial";
      ctx.fillText(["🐕", "🎉", "✨", "🐾"][Math.floor(Math.random() * 4)], p.x, p.y);
    });
    
    ctx.globalAlpha = 1;
    
    if (particles.some(p => p.life > 0)) {
      requestAnimationFrame(animate);
    }
  }
  
  animate();
}

// Allow Enter key to load dogs
document.addEventListener("DOMContentLoaded", function() {
  document.getElementById("statusCode").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
      loadDog();
    }
  });
});