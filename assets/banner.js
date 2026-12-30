const city = document.querySelector(".city-frame");
const lines = city.querySelector(".lines");
const lights = city.querySelector(".lights");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

// Roof, street and skyline intersections in the original image's coordinates.
const points = {
  roof:[1566,505], east:[1676,355], tower:[1543,309], north:[1744,253],
  valley:[1328,377], school:[1263,386], ridge:[1453,209], avenue:[1834,402],
  campus:[1080,405], hall:[1004,358], mid:[1220,292], hill:[1073,269],
  far:[1957,374], west:[927,302], edge:[871,249], park:[723,347], quad:[632,426]
};
const routes = [
  ["roof","east",760,660], ["roof","valley",860,750], ["roof","tower",990,735],
  ["east","north",1420,470], ["east","avenue",1420,610], ["east","tower",1520,430],
  ["valley","school",1610,280], ["valley","tower",1660,630], ["valley","ridge",1780,810],
  ["tower","ridge",1725,535], ["tower","mid",1910,910], ["north","ridge",1890,930],
  ["avenue","far",2030,470], ["school","mid",1890,520], ["school","campus",1950,710],
  ["mid","hill",2410,710], ["mid","campus",2530,710], ["ridge","mid",2590,880],
  ["campus","hall",2660,405], ["hall","west",3065,440], ["hill","west",3120,600],
  ["west","edge",3505,325], ["west","park",3560,670], ["park","quad",4230,540]
];
const arrival = new Map([["roof",650]]);
function add(parent, tag, attrs) {
  const el = document.createElementNS(parent.namespaceURI,tag);
  for (const [key,val] of Object.entries(attrs)) el.setAttribute(key,val);
  parent.append(el);
  return el;
}
for(const [a,b,delay,duration] of routes){
  const d = "M" + points[a] + "L" + points[b];
  const segment = add(lines,"g",{"data-start":delay,"data-time":duration});
  add(segment,"path",{d,stroke:"#9fe9f9","stroke-width":1.65,pathLength:1,"stroke-dasharray":"1 1"});
  add(segment,"path",{d,stroke:"#e7ffff","stroke-width":3.2,pathLength:1,"stroke-dasharray":".18 1.1"});
  arrival.set(b, Math.min(arrival.get(b) ?? Infinity,delay+duration));
}
for (const [id,time] of arrival) {
  const [x,y] = points[id];
  add(lights,"use",{href:"#node",x,y,"data-start":time});
}
function animate(el, frames, duration, delay=0, easing="linear") {
  el.animate(frames,{duration,delay,easing,fill:"both"});
}
function play() {
  const facade=city.querySelector(".facade");
  const focus=window.innerWidth <= 736 ? 1.09 : 1.135;
  animate(city,[{transform:"scale("+focus+")"},{transform:"scale(1)"}],4900,0,"cubic-bezier(.23,.6,.31,1)");
  animate(facade,[{opacity:0},{opacity:.95,offset:.22},{opacity:.8,offset:.56},{opacity:0}],2820);
  for(const [i,path] of city.querySelectorAll(".linework path").entries()){
    path.setAttribute("stroke-dasharray","1 1");
    animate(path,[{strokeDashoffset:1},{strokeDashoffset:0}],820,60*i,"ease-in-out");
  }
  for(const path of city.querySelectorAll(".glazing,.mullions")) animate(path,[{opacity:0},{opacity:.75}],540,500);
  animate(lines,[{opacity:0},{opacity:1,offset:.16},{opacity:.92,offset:.7},{opacity:0}],4860);
  animate(lights,[{opacity:0},{opacity:1,offset:.14},{opacity:1}],850);
  for (const segment of lines.children) {
    const start=+segment.dataset.start, time=+segment.dataset.time;
    animate(segment.firstChild,[{strokeDashoffset:1,opacity:.78},{strokeDashoffset:0,opacity:.75}],time,start);
    animate(segment.lastChild,[{strokeDashoffset:.18},{strokeDashoffset:-1}],time,start);
  }
  for(const dot of lights.children){
    animate(dot,[{opacity:0},{opacity:1,offset:.22},{opacity:0}],730,+dot.dataset.start-110);
  }
}
reduced.addEventListener("change",()=>{
  if(reduced.matches) for(const effect of city.getAnimations({subtree:true})) effect.cancel();
});
const photo=city.querySelector("img");
function startOnEntry() {
  if(!reduced.matches && window.scrollY===0 && photo.naturalWidth) play();
}
if(photo.complete) startOnEntry();
else photo.addEventListener("load", startOnEntry, {once:true});
