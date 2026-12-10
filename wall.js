/* Fond d'écran : image, ou vidéo en boucle sans coupure (fondu enchaîné entre deux lectures). */
function startWall(el){
 const src=(window.WALLPAPER||{}).src;
 if(!src)return;
 if(!/\.(mp4|webm)$/i.test(src)){el.insertAdjacentHTML("beforeend",'<img src="'+src+'" alt="" style="position:absolute;inset:0">');return}
 const FADE=1.2;
 const mk=()=>{const v=document.createElement("video");v.src=src;v.muted=true;v.playsInline=true;v.preload="auto";v.setAttribute("aria-hidden","true");
  v.style.cssText="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0";el.appendChild(v);return v};
 let cur=mk(),nxt=mk(),busy=false;
 cur.style.opacity=1;cur.play().catch(()=>{});
 setInterval(()=>{
  const d=cur.duration;
  if(busy||!d||isNaN(d)||cur.currentTime<d-FADE)return;
  busy=true;nxt.currentTime=0;nxt.style.zIndex=2;cur.style.zIndex=1;
  nxt.play().then(()=>{nxt.style.transition="opacity "+FADE+"s linear";nxt.style.opacity=1}).catch(()=>{busy=false});
  setTimeout(()=>{cur.pause();cur.style.transition="none";cur.style.opacity=0;nxt.style.transition="none";[cur,nxt]=[nxt,cur];busy=false},FADE*1000+150);
 },120);
}
