/* shared by the home page and the box builder */
const U="https://www.teelishbrownies.com.au/wp-content/uploads/";
const LOGO=U+"2025/01/Teelish-logo20251-1.png";
/* name, type, image, description, colour, dark text? */
const F=[
 ["Double Choc","Brownie","2021/08/Teelish-7.png","Our OG original chocolate brownie with white choc pieces.","#4a2c1d",0],
 ["Biscoff","Blondie","2021/08/Teelish-11.png","Caramel blondie smothered with Biscoff spread and crushed Biscoff biscuits.","#c4622a",0],
 ["Malteser","Brownie","2021/08/Teelish-37.png","Chocolate brownie smothered with crushed Maltesers.","#cf2f2a",0],
 ["Caramilk","Blondie","2021/08/Teelish-1a.png","Caramel blondie topped with real Caramilk.","#f0c04d",1],
 ["Milo","Brownie","2021/08/Teelish-50.png","Chocolate brownie smothered with Milo.","#1c7a47",0],
 ["Banoffee","Blondie","2021/08/Teelish-59.png","Banana blondie topped with caramel, crushed biscuits and fresh cream.","#f5dc8a",1],
 ["M&M","Brownie","2021/08/Teelish-43.png","Chocolate brownie topped with Nutella and M&M Minis.","#2f6fd0",0],
 ["Red Velvet","Blondie","2021/08/Teelish-15.png","Our tangy twist on the traditional Red Velvet.","#9c1c33",0],
 ["Mudcake","Brownie","2021/08/Teelish-20.png","Rich chocolate brownie with a dark chocolate ganache.","#1e1411",0],
 ["Twix","Blondie","2021/08/Teelish-32.png","Caramel blondie filled with Twix, topped with white choc ganache and caramel.","#b9781f",0],
 ["Nutella","Brownie","2021/08/Teelish-68.png","Nutella based brownie. Enough said.","#8a3a1e",0],
 ["Peanutella","Blondie","2021/08/peanutella.png","Peanut butter and Nutella based blondie.","#dba35c",1],
 ["Mars Bar","Brownie","2021/08/Teelish-64.png","Chocolate brownie stuffed with chunks of Mars.","#17161b",0],
 ["Coconut Caramel","Blondie","2021/08/Teelish-53.png","Chewy coconut and caramel based blondie.","#f3e2c4",1],
 ["German Chocolate","Brownie","2021/08/Teelish-25a.png","Chocolate brownie with a thick caramel coconut topping.","#6b4a2a",0],
 ["Snickers","Brownie","2021/09/snickers-1.png","Chocolate brownie filled with chunks of Snickers.","#27457f",0]
];
const PRICE={6:27,10:42,18:72};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* box-fold page transition: flaps close, the next page opens them */
(function(){
  const f=document.createElement("div");f.className="fold";f.setAttribute("aria-hidden","true");
  f.innerHTML=`<i class="t"></i><i class="b"></i><b><img src="${LOGO}" alt=""></b>`;document.body.append(f);
  let arrived=false;try{arrived=sessionStorage.getItem("tl-fold")==="1";sessionStorage.removeItem("tl-fold")}catch(_){}
  if(arrived&&!calm){f.classList.add("shut","instant");setTimeout(()=>{f.classList.remove("instant");f.classList.remove("shut")},380)}
  document.addEventListener("click",e=>{const a=e.target.closest("a[data-fold]");if(!a||calm||e.metaKey||e.ctrlKey)return;
    e.preventDefault();f.classList.add("shut");try{sessionStorage.setItem("tl-fold","1")}catch(_){}
    setTimeout(()=>location.href=a.href,720)});
  addEventListener("pageshow",e=>{if(e.persisted)f.classList.remove("shut","instant")});
})();

/* reveal on scroll */
addEventListener("DOMContentLoaded",()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1});
  $$(".rv").forEach((e,i)=>{e.style.transitionDelay=(i%3)*70+"ms";io.observe(e)})});

/* Sydney opening hours */
const HRS={0:[14,22],1:[13,22],2:[13,22],3:[13,22],4:[13,22],5:[13,22],6:[12,23]},WD=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const fmtT=x=>{const h=Math.floor(x),m=x%1?"30":"00";return ((h+11)%12+1)+":"+m+(h>=12?"pm":"am")};
function sydney(dt){const p=new Intl.DateTimeFormat("en-AU",{timeZone:"Australia/Sydney",weekday:"short",day:"numeric",month:"short",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(dt||new Date()),g=t=>p.find(x=>x.type===t).value;
  return {d:WD.indexOf(g("weekday")),wd:g("weekday"),day:g("day"),mon:g("month"),h:(+g("hour")%24)+(+g("minute"))/60}}
