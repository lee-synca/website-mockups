// Concept switcher for comparing the three studio homepages. Remove before launch.
(function(){
  // Inside the all-in-one page (studio-concepts.html) the bar up top does the switching, so no corner
  // switcher here; links that leave the concept open in a new tab instead of inside the frame.
  if(window.top!==window.self){
    document.addEventListener("click",function(e){
      var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;
      var h=a.getAttribute("href");
      if(h.charAt(0)==="#"||/^(mailto|tel):/.test(h))return;
      e.preventDefault();window.open(a.href,"_blank","noopener");
    },true);
    return;
  }
  var items=[["studio-1.html","1","Fine is the problem"],["studio-2.html","2","Nothing boring on"],["studio-3.html","3","We need to talk"],["studio-4.html","4","In your DMs"],["studio-5.html","5","You've been booked"],["studio-6.html","6","On mute"],["studio-7.html","7","I can do that"]];
  var here=(location.pathname.split("/").pop()||"studio-1").replace(/\.html$/,"");
  var s=document.createElement("style");
  s.textContent=".cs{position:fixed;right:14px;bottom:16px;z-index:999;display:flex;gap:8px;font:600 13px/1 system-ui,sans-serif}"+
    ".cs a{display:flex;align-items:center;height:38px;min-width:38px;border-radius:19px;background:rgba(11,13,16,.9);color:#F2F4EF;text-decoration:none;overflow:hidden;border:1px solid #2A3039;box-shadow:0 4px 14px rgba(0,0,0,.3)}"+
    ".cs b{flex:0 0 36px;text-align:center}.cs span{max-width:0;white-space:nowrap;transition:max-width .35s,padding .35s}"+
    ".cs a:hover span,.cs a:focus-visible span{max-width:200px;padding-right:16px}"+
    ".cs a.on{background:#F2F4EF;color:#0B0D10}"+
    "@media(max-width:700px){.cs{right:8px;bottom:70px;flex-direction:column;gap:5px}.cs a{height:30px;min-width:30px;font-size:11px}.cs b{flex-basis:28px}.cs span{display:none}}";
  document.head.appendChild(s);
  var n=document.createElement("nav");n.className="cs";n.setAttribute("aria-label","Switch concept");
  n.innerHTML=items.map(function(i){return '<a href="'+i[0]+'"'+(i[0].replace(/\.html$/,"")===here?' class="on" aria-current="page"':'')+'><b>'+i[1]+'</b><span>'+i[2]+'</span></a>'}).join("");
  document.body.appendChild(n);
})();
