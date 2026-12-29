const button = document.querySelector('[data-addon-video]');
button?.addEventListener('click',()=>{
 const player=document.createElement('iframe');
 player.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(button.dataset.addonVideo)+'?autoplay=1';
 player.title=button.dataset.videoTitle;
 player.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
 player.allowFullscreen=true;
 button.replaceWith(player);
 player.focus();
});
