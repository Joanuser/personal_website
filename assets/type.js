/* One typeface (Host Grotesk), two weights (600 bold, 400 regular), three sizes (large, medium, small).
   Text inside mockups and screenshots-in-HTML keeps its own size, since those are pictures. */
(function(){
  var css=document.createElement('style');
  css.textContent=
    ".tfb{font-family:'Host Grotesk',system-ui,sans-serif !important;font-weight:600 !important;font-style:normal !important}"+
    ".tfr{font-family:'Host Grotesk',system-ui,sans-serif !important;font-weight:400 !important;font-style:normal !important}"+
    ".tsL{font-size:clamp(26px,2.6vw,34px) !important;line-height:1.18 !important;letter-spacing:-.02em !important}"+
    ".tsM{font-size:22px !important;line-height:1.3 !important;letter-spacing:-.01em !important}"+
    ".tsS{font-size:17px !important;line-height:1.55 !important;letter-spacing:normal !important}"+
    ".tsS.tfb{letter-spacing:.01em !important}";
  document.head.appendChild(css);
  var KEEP='svg,video,.sim,.ph,.hunt,.umchip,.wlogo,.orglogo,.qr,.pinbox,[data-keep-type]';
  function mark(root){
    var els=(root||document.body).querySelectorAll('*');
    for(var i=0;i<els.length;i++){
      var e=els[i];
      if(e instanceof SVGElement||(e.hasAttribute('data-tm')&&(e.classList.contains('tfb')||e.classList.contains('tfr'))))continue;
      var cs=getComputedStyle(e);
      var w=parseInt(cs.fontWeight,10)||400;
      var size=parseFloat(cs.fontSize)||16;
      e.classList.add(w>=600?'tfb':'tfr');
      if(!e.closest(KEEP)) e.classList.add(size>=34?'tsL':(size>=20?'tsM':'tsS'));
      e.setAttribute('data-tm','1');
    }
  }
  function run(){mark();new MutationObserver(function(){mark()}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
