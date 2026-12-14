/* Two typefaces only: Fraunces for bold text, DM Sans for regular text. */
(function(){
  var css=document.createElement('style');
  css.textContent=".tfb{font-family:'Fraunces',Georgia,serif !important;font-weight:700 !important;font-style:normal !important}"+
    ".tfr{font-family:'DM Sans',system-ui,sans-serif !important;font-weight:400 !important;font-style:normal !important}";
  document.head.appendChild(css);
  function mark(root){
    var els=(root||document.body).querySelectorAll('*');
    for(var i=0;i<els.length;i++){
      var e=els[i];
      if(e instanceof SVGElement||e.classList.contains('tfb')||e.classList.contains('tfr'))continue;
      var w=parseInt(getComputedStyle(e).fontWeight,10)||400;
      e.classList.add(w>=600?'tfb':'tfr');
    }
  }
  function run(){mark();new MutationObserver(function(){mark()}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
