// Concept switcher for the pitch. Remove before launch.
(function(){
  var items=[["index.html","1","The sun sets"],["concept-2.html","2","Premium goods"],["concept-3.html","3","Three of us"],["concept-4.html","4","The back print"],["concept-5.html","5","Worn covers"],["concept-6.html","6","Luxury island"],["concept-7.html","7","The sun sets, band first"]];
  var here=(location.pathname.split("/").pop()||"index.html");
  var s=document.createElement("style");
  s.textContent=".cs{position:fixed;right:14px;bottom:104px;z-index:999;display:flex;gap:8px;font:600 13px/1 system-ui,sans-serif}"+
    ".cs a{display:flex;align-items:center;gap:0;height:38px;min-width:38px;border-radius:19px;background:rgba(20,22,21,.9);color:#fff;text-decoration:none;overflow:hidden;box-shadow:0 4px 14px rgba(0,0,0,.35);transition:background .25s}"+
    ".cs b{flex:0 0 38px;text-align:center}.cs span{max-width:0;white-space:nowrap;transition:max-width .35s,padding .35s}"+
    ".cs a:hover span,.cs a:focus-visible span{max-width:200px;padding-right:16px}"+
    ".cs a.on{background:#f0641e;color:#fff}"+
    "@media(max-width:700px){.cs{right:8px;bottom:96px;gap:5px}.cs a{height:30px;min-width:30px;font-size:11px}.cs b{flex-basis:30px}.cs span{display:none}}";
  document.head.appendChild(s);
  var n=document.createElement("nav");n.className="cs";n.setAttribute("aria-label","Switch concept");
  n.innerHTML=items.map(function(i){return '<a href="'+i[0]+'"'+(i[0]===here?' class="on" aria-current="page"':'')+'><b>'+i[1]+'</b><span>'+i[2]+'</span></a>'}).join("");
  document.body.appendChild(n);
})();
