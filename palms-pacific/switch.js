// Concept switcher for the pitch. Remove before launch.
(function(){
  var items=[["index.html","1","Full trolley"],["concept-2.html","2","Home is closer"],["concept-3.html","3","Sunday lunch"],["concept-4.html","4","Get a feed"],["concept-5.html","5","Same trolley"],["concept-6.html","6","Boysenberry to yam"]];
  var here=(location.pathname.split("/").pop()||"index.html");
  var s=document.createElement("style");
  s.textContent=".cs{position:fixed;left:14px;bottom:18px;z-index:65;display:flex;gap:8px;font:600 13px/1 system-ui,sans-serif}"+
    ".cs a{display:flex;align-items:center;gap:0;height:38px;min-width:38px;border-radius:19px;background:rgba(20,16,18,.88);color:#fff;text-decoration:none;overflow:hidden;box-shadow:0 4px 14px rgba(0,0,0,.25);transition:background .25s}"+
    ".cs b{flex:0 0 38px;text-align:center}.cs span{max-width:0;white-space:nowrap;transition:max-width .35s,padding .35s}"+
    ".cs a:hover span,.cs a:focus-visible span{max-width:200px;padding-right:16px}"+
    ".cs a.on{background:#fff;color:#141012}"+
    "@media(max-width:700px){.cs{left:8px;bottom:12px;gap:5px}.cs a{height:30px;min-width:30px;font-size:11px}.cs b{flex-basis:30px}.cs span{display:none}}";
  document.head.appendChild(s);
  var n=document.createElement("nav");n.className="cs";n.setAttribute("aria-label","Switch concept");
  n.innerHTML=items.map(function(i){return '<a href="'+i[0]+'"'+(i[0]===here?' class="on" aria-current="page"':'')+'><b>'+i[1]+'</b><span>'+i[2]+'</span></a>'}).join("");
  document.body.appendChild(n);
})();
