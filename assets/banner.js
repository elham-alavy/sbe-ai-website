const city = document.querySelector(".city-frame");
const photo = city.querySelector("img");
const network = city.querySelector(".traces");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

// The links are in the photograph. Only the light travels between their endpoints.
const campus = [1080, 405];
const school = [1263, 386];
const valley = [1328, 377];
const tower = [1543, 309];
const avenue = [1834, 402];
const east = [1676, 355];
const roof = [1566, 505];

function pulse([x, y], [endX, endY], delay, duration) {
  const light = document.createElementNS(network.namespaceURI, "circle");
  light.setAttribute("r", 19);
  light.setAttribute("fill", "url(#pulse)");
  network.append(light);

  light.animate([
    { transform: `translate(${x}px, ${y}px)`, opacity: 0 },
    { opacity: 0.96, offset: 0.15 },
    { opacity: 0.96, offset: 0.82 },
    { transform: `translate(${endX}px, ${endY}px)`, opacity: 0 }
  ], { delay, duration, fill: "backwards" });
}

function startOnEntry() {
  if (reduced.matches || window.scrollY !== 0 || !photo.naturalWidth) return;

  const zoom = window.innerWidth <= 736 ? 1.025 : 1.035;
  city.animate([
    { transform: `scale(${zoom})` },
    { transform: "scale(1)" }
  ], { duration: 4900, easing: "cubic-bezier(.24,.44,.4,1)" });

  pulse(campus, school, 100, 1280);
  pulse(valley, tower, 480, 1610);
  pulse(avenue, east, 1490, 1260);
  pulse(tower, east, 2070, 1080);
  pulse(east, roof, 3120, 1550);
}

reduced.addEventListener("change", () => {
  if (reduced.matches) {
    for (const effect of city.getAnimations({ subtree: true })) effect.cancel();
  }
});

if (photo.complete) startOnEntry();
else photo.addEventListener("load", startOnEntry, { once: true });
