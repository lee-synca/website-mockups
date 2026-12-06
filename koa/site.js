/* shared by the home page, the box builder and the kitchen board */
const U="https://images.squarespace-cdn.com/content/v1/6a46eb20ef7dfa553aace8e1/";
const LOGO=U+"bf2516d1-9dd4-472f-9ff2-0a5a381eeef9/5.png?format=500w";
/* name, photo, what's in it, colour, dark text?, allergens, [centre x, centre y, radius] of the front cookie in the photo (as a share of the photo's width / height / width) */
const F=[
 ["Triple Choc","ed7b2c0e-c5a1-4438-bd4a-804cb57a3387/IMG_1964.JPG","Rich milk chocolate, 55% dark chocolate and Belgian white chocolate in buttery classic cookie dough.","#5b2f22",0,"Milk, Egg, Soy, Wheat, Gluten",[.652,.502,.221]],
 ["Double Choc","82fa38fd-2e4e-4113-90cf-9099ff001743/IMG_2317+2.png","55% dark chocolate and house made chocolate ganache in Dutch cocoa cookie dough.","#2a1613",0,"Milk, Egg, Soy, Wheat, Gluten",[.62,.497,.23]],
 ["Red Velvet","aea7b83d-0829-4031-918e-9d1bf289bb94/ChatGPT+Image+Aug+31%2C+2026%2C+11_37_38+AM.png","Belgian white chocolate and house made cream cheese in red velvet cookie dough.","#8d1f2d",0,"Milk, Egg, Soy, Wheat, Gluten",[.64,.5,.234]],
 ["Biscoff White Choc","f8d354f1-3f75-42f1-b902-68207d3b0675/IMG_2640.JPG","Belgian white chocolate, a creamy Biscoff centre and crushed Biscoff in Biscoff cookie dough.","#b56f2c",0,"Milk, Egg, Soy, Wheat, Gluten",[.631,.53,.22]],
 ["Crema di Pistacchio","21871deb-5a83-47cc-917f-47a44debaa71/IMG_2560.png","Belgian white chocolate, roasted pistachios and crema di pistacchio in pistachio cookie dough.","#a9b56b",1,"Milk, Egg, Soy, Wheat, Gluten, Nuts",[.622,.491,.216]],
 ["Roasted Mac","54cb0819-6855-44fe-93f0-257300f55374/IMG_2251.JPG","Belgian white chocolate and roasted macadamia nuts in buttery classic cookie dough.","#ecd29c",1,"Milk, Egg, Soy, Wheat, Gluten, Nuts",[.617,.544,.211]],
 ["Oreo Crème","0bc73b85-2091-495a-8dc7-7a2e51136d3f/IMG_5351.JPG","House made Oreo crème and Belgian chocolate in crushed Oreo cookie dough.","#1d1b1f",0,"Milk, Egg, Soy, Wheat, Gluten",[.647,.49,.219]],
 ["Salted Caramel Pretzel","70141208-1f44-420a-a25e-9bfd53c47bf5/IMG_2411.JPG","Italian Docello chocolate, crunchy salted pretzels and a salted caramel centre in buttery classic cookie dough.","#cc8a00",1,"Milk, Egg, Soy, Wheat, Gluten",[.614,.545,.236]],
 ["Berry Crumble","5fa35b75-386b-4ada-9df7-516f0dd1b505/IMG_2702.JPG","Oats, Belgian white chocolate and house made raspberry and strawberry compote under an oat crumble.","#a8324f",0,"Milk, Egg, Soy, Wheat, Gluten, Oats",[.62,.498,.226]],
 ["The Bounty","7f9d3d32-5586-4c25-af9e-7628622c5b3b/IMG_2794.JPG","Desiccated coconut, a coconut centre and Italian royal dark chocolate in Dutch cocoa cookie dough.","#b6e4e3",1,"Milk, Egg, Soy, Wheat, Gluten",[.625,.543,.21]],
 ["Carrot Cake","9ccbb6e7-5488-4ef1-9248-8a0f7926a05c/IMG_2828.JPG","Freshly grated carrot, Belgian white chocolate and house made cream cheese in buttery classic cookie dough.","#d2702a",0,"Milk, Egg, Soy, Wheat, Gluten, Pecan",[.622,.536,.228]],
 ["Cinnamon Roll","e5bbe066-6b6b-44ec-8c9a-db2cd0f06c8e/IMG_2764.JPG","House made cream cheese and a cinnamon sugar coating on ground cinnamon cookie dough.","#f1dfc0",1,"Milk, Egg, Soy, Wheat, Gluten",[.622,.527,.205]]
];
/* Koa's catering prices: half dozen, dozen, twenty four */
const PRICE={6:45,12:88,24:170},SIZES=[6,12,24];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* a round cookie, cut out of Koa's own product photo with a circle */
function ckStyle(i,w){const [cx,cy,r]=F[i][6],s=1/(2*r),W=s,H=s*1.5; /* photo size in cookie-diameters; photos are 2:3 */
  const px=(.5-cx*W)/(1-W)*100,py=(.5-cy*H)/(1-H)*100;
  return `background-image:url(${U+F[i][1]}?format=${w||500}w);background-size:${(W*100).toFixed(1)}% auto;background-position:${px.toFixed(2)}% ${py.toFixed(2)}%`}
const ck=(i,cls,w)=>`<i class="ck${cls?" "+cls:""}" role="img" aria-label="${esc(F[i][0])} cookie" title="${esc(F[i][0])}" style="${ckStyle(i,w)}"></i>`;

/* page transition: a cookie rolls across and wipes the screen */
(function(){
  const f=document.createElement("div");f.className="wipe";f.setAttribute("aria-hidden","true");
  f.innerHTML=`<i>${ck(1,"wpk",750)}</i><b><img src="${LOGO}" alt=""></b>`;document.body.append(f);
  let arrived=false;try{arrived=sessionStorage.getItem("koa-wipe")==="1";sessionStorage.removeItem("koa-wipe")}catch(_){}
  if(arrived&&!calm){f.classList.add("shut","instant");setTimeout(()=>{f.classList.remove("instant");f.classList.add("out");f.classList.remove("shut");setTimeout(()=>{f.classList.add("instant");f.classList.remove("out");requestAnimationFrame(()=>requestAnimationFrame(()=>f.classList.remove("instant")))},700)},320)}
  document.addEventListener("click",e=>{const a=e.target.closest("a[data-wipe]");if(!a||calm||e.metaKey||e.ctrlKey)return;
    e.preventDefault();f.classList.add("shut");try{sessionStorage.setItem("koa-wipe","1")}catch(_){}
    setTimeout(()=>location.href=a.href,680)});
  addEventListener("pageshow",e=>{if(e.persisted)f.classList.remove("shut","instant","out")});
})();

/* reveal on scroll */
addEventListener("DOMContentLoaded",()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1});
  $$(".rv").forEach((e,i)=>{e.style.transitionDelay=(i%3)*70+"ms";io.observe(e)})});

/* Wellington time. Pickup window used for the demo: 10am to 4pm, Monday to Saturday */
const HRS={0:null,1:[10,16],2:[10,16],3:[10,16],4:[10,16],5:[10,16],6:[10,16]},WD=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const fmtT=x=>{const h=Math.floor(x),m=x%1?"30":"00";return ((h+11)%12+1)+":"+m+(h>=12?"pm":"am")};
function welly(dt){const p=new Intl.DateTimeFormat("en-NZ",{timeZone:"Pacific/Auckland",weekday:"short",day:"numeric",month:"short",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(dt||new Date()),g=t=>p.find(x=>x.type===t).value;
  return {d:WD.indexOf(g("weekday")),wd:g("weekday"),day:g("day"),mon:g("month"),h:(+g("hour")%24)+(+g("minute"))/60}}
