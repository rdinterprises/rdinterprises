(function(){
  var loader=document.querySelector('.site-loader');
  if(!loader)return;
  var started=Date.now();
  function hide(){var wait=Math.max(0,450-(Date.now()-started));setTimeout(function(){loader.classList.add('is-hidden');setTimeout(function(){if(loader.parentNode)loader.parentNode.removeChild(loader);},550);},wait);}
  if(document.readyState==='complete'){hide();}else{window.addEventListener('load',hide,{once:true});}
  setTimeout(hide,5000);
})();
