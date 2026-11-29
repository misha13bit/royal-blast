const reduced=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??false;
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const cellAt=({r,c})=>document.querySelector('.cell[data-r="'+r+'"][data-c="'+c+'"]');
export async function animateSwap(a,b,accepted){
  if(reduced())return;
  const first=cellAt(a),second=cellAt(b);if(!first||!second)return;
  const dx=(second.getBoundingClientRect().left-first.getBoundingClientRect().left);
  const dy=(second.getBoundingClientRect().top-first.getBoundingClientRect().top);
  const run=(el,x,y)=>el.animate([{transform:"translate(0,0) scale(1)"},{transform:"translate("+x+"px,"+y+"px) scale(1.08)"},{transform:"translate("+x+"px,"+y+"px) scale(1)"}],{duration:accepted?190:240,easing:accepted?"cubic-bezier(.2,.85,.25,1)":"cubic-bezier(.3,1.6,.5,1)"});
  const animations=[run(first,dx,dy),run(second,-dx,-dy)];
  if(!accepted){await wait(100);first.animate([{filter:"brightness(1)"},{filter:"brightness(1.8)"},{filter:"brightness(1)"}],{duration:180});}
  await Promise.all(animations.map(x=>x.finished.catch(()=>{})));
}
export async function flashMatches(cascades=1){
  if(reduced())return;
  const board=document.getElementById("board");if(!board)return;
  board.classList.remove("resolving");void board.offsetWidth;board.classList.add("resolving");
  await wait(Math.min(220,110+Math.max(0,cascades-1)*28));board.classList.remove("resolving");
}
export function burst(parent,count=14){
  if(reduced()||!parent)return;
  const rect=parent.getBoundingClientRect(),layer=document.createElement("div");layer.className="particle-layer";layer.setAttribute("aria-hidden","true");
  for(let i=0;i<count;i++){const p=document.createElement("i"),angle=(Math.PI*2*i/count)+Math.random()*.18,distance=24+Math.random()*76;p.style.setProperty("--dx",Math.cos(angle)*distance+"px");p.style.setProperty("--dy",Math.sin(angle)*distance+"px");p.style.left=(rect.width/2+(Math.random()-.5)*rect.width*.65)+"px";p.style.top=(rect.height/2+(Math.random()-.5)*rect.height*.65)+"px";p.style.setProperty("--hue",String(35+Math.random()*45));layer.append(p);}
  parent.append(layer);setTimeout(()=>layer.remove(),850);
}
export function celebrate(){const root=document.querySelector(".app");if(!root)return;root.classList.remove("victory");void root.offsetWidth;root.classList.add("victory");burst(root,34);setTimeout(()=>root.classList.remove("victory"),1100);}
