// Mouse position tracking
let mouse = { x: 0, y: 0 };
let cursor = { x: 0, y: 0 };
let follower = { x: 0, y: 0 };

// Elements
const cursorEl = document.querySelector(".cursor");
const followerEl = document.querySelector(".cursor-follower");
const magneticElements = document.querySelectorAll(".magnetic-element");
const interactiveZones = document.querySelectorAll(".interactive-zone");
const morphingBlobs = document.querySelectorAll(".morphing-blob");
const textElements = document.querySelectorAll(".text-element");

// Create floating particles
const particleCount = 15;
for (let i = 0; i < particleCount; i++) {
  const particle = document.createElement("div");
  particle.className = "floating-particle";
  particle.style.left = Math.random() * window.innerWidth + "px";
  particle.style.top = Math.random() * window.innerHeight + "px";
  document.body.appendChild(particle);

  // Animate particles
  gsap.to(particle, {
    x: () => Math.random() * 200 - 100,
    y: () => Math.random() * 200 - 100,
    duration: () => Math.random() * 3 + 2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
}

// Create trail dots
const trailDots = [];
for (let i = 0; i < 8; i++) {
  const dot = document.createElement("div");
  dot.className = "trail-dot";
  document.body.appendChild(dot);
  trailDots.push({
    el: dot,
    x: 0,
    y: 0,
  });
}

// Mouse move handler
document.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

// Cursor animation loop
function animateCursor() {
  // Smooth cursor following
  cursor.x = gsap.utils.interpolate(cursor.x, mouse.x, 0.3);
  cursor.y = gsap.utils.interpolate(cursor.y, mouse.y, 0.3);

  follower.x = gsap.utils.interpolate(follower.x, mouse.x, 0.1);
  follower.y = gsap.utils.interpolate(follower.y, mouse.y, 0.1);

  gsap.set(cursorEl, { x: cursor.x, y: cursor.y });
  gsap.set(followerEl, { x: follower.x, y: follower.y });

  // Trail dots
  trailDots.forEach((dot, index) => {
    const delay = index * 0.05;
    dot.x = gsap.utils.interpolate(dot.x, mouse.x, 0.2 - delay);
    dot.y = gsap.utils.interpolate(dot.y, mouse.y, 0.2 - delay);

    gsap.set(dot.el, {
      x: dot.x,
      y: dot.y,
      opacity: ((8 - index) / 8) * 0.7,
      scale: ((8 - index) / 8) * 0.8,
    });
  });

  requestAnimationFrame(animateCursor);
}
animateCursor();

// Magnetic effect for elements
magneticElements.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    gsap.to(cursorEl, { scale: 2, duration: 0.3 });
    gsap.to(followerEl, { scale: 2.5, duration: 0.5 });
  });

  el.addEventListener("mouseleave", () => {
    gsap.to(cursorEl, { scale: 1, duration: 0.3 });
    gsap.to(followerEl, { scale: 1, duration: 0.5 });
    gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
  });

  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) * 0.3;
    const deltaY = (e.clientY - centerY) * 0.3;

    gsap.to(el, { x: deltaX, y: deltaY, duration: 0.3 });
  });
});

// Interactive zones
interactiveZones.forEach((zone, index) => {
  zone.addEventListener("mouseenter", () => {
    if (index === 0) {
      gsap.to(zone, { scale: 1.2, duration: 0.4, ease: "back.out(1.7)" });
    } else {
      gsap.to(zone, {
        backgroundColor: "#ff6b6b",
        borderColor: "#ff6b6b",
        duration: 0.4,
      });
    }
  });

  zone.addEventListener("mouseleave", () => {
    if (index === 0) {
      gsap.to(zone, { scale: 1, duration: 0.4 });
    } else {
      gsap.to(zone, {
        backgroundColor: "transparent",
        borderColor: "rgba(255, 255, 255, 0.3)",
        duration: 0.4,
      });
    }
  });
});

// Morphing blobs that follow mouse
morphingBlobs.forEach((blob, index) => {
  const tl = gsap.timeline({ repeat: -1, yoyo: true });
  tl.to(blob, {
    borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
    duration: 2,
    ease: "sine.inOut",
  }).to(blob, {
    borderRadius: "70% 30% 30% 70% / 70% 70% 30% 30%",
    duration: 2,
    ease: "sine.inOut",
  });

  // Mouse interaction
  document.addEventListener("mousemove", () => {
    const speed = 0.05 + index * 0.02;
    const x = (mouse.x - window.innerWidth / 2) * speed;
    const y = (mouse.y - window.innerHeight / 2) * speed;

    gsap.to(blob, {
      x: x,
      y: y,
      duration: 1.5,
      ease: "power2.out",
    });
  });
});

// Text elements that react to mouse distance
textElements.forEach((textEl) => {
  document.addEventListener("mousemove", () => {
    const rect = textEl.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distance = Math.sqrt(
      Math.pow(mouse.x - centerX, 2) + Math.pow(mouse.y - centerY, 2)
    );

    const maxDistance = 300;
    const proximity = Math.max(0, 1 - distance / maxDistance);

    gsap.to(textEl, {
      scale: 1 + proximity * 0.5,
      rotationY: (mouse.x - centerX) * 0.1,
      rotationX: (centerY - mouse.y) * 0.1,
      duration: 0.3,
    });
  });
});

// Click ripple effect
document.addEventListener("click", (e) => {
  const ripple = document.createElement("div");
  ripple.className = "ripple";
  ripple.style.left = e.clientX + "px";
  ripple.style.top = e.clientY + "px";
  ripple.style.width = "0px";
  ripple.style.height = "0px";
  document.body.appendChild(ripple);

  gsap.to(ripple, {
    width: "100px",
    height: "100px",
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
    onComplete: () => ripple.remove(),
  });

  // Cursor click animation
  gsap.to(cursorEl, {
    scale: 0.8,
    duration: 0.1,
    yoyo: true,
    repeat: 1,
  });
});

// Parallax effect on floating particles
document.querySelectorAll(".floating-particle").forEach((particle, index) => {
  document.addEventListener("mousemove", () => {
    const speed = ((index % 3) + 1) * 0.02;
    const x = (mouse.x - window.innerWidth / 2) * speed;
    const y = (mouse.y - window.innerHeight / 2) * speed;

    gsap.to(particle, {
      x: x,
      y: y,
      duration: 2,
      ease: "power1.out",
    });
  });
});

// Auto-rotating animation for the main text
gsap.to(".text-element", {
  backgroundPosition: "200% center",
  duration: 3,
  repeat: -1,
  ease: "none",
});
