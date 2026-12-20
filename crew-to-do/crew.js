(()=>{
const stage=document.querySelector('.cast'),actors=[...stage.querySelectorAll('button')];
const labels={
 he:['הסקרן','המצחיק','הכועס'],ar:['الفضولي','المرح','الغاضب'],en:['Curious','Funny','Grumpy'],de:['Neugierig','Lustig','Grummelig'],ru:['Любопытный','Весельчак','Ворчун'],uk:['Допитливий','Веселун','Буркотун'],fr:['Curieux','Rigolo','Grognon'],es:['Curioso','Gracioso','Gruñón'],it:['Curioso','Buffo','Scontroso']};
function translate(){actors.forEach((b,i)=>b.setAttribute('aria-label',(labels[document.documentElement.lang]||labels.en)[i]))}
translate();new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const names=['mint','lilac','peach'];
let timer,visible=false,order=0;
const ready=new Set();
function schedule(delay){
 clearTimeout(timer);
 if(!visible||document.hidden||reduce.matches||!ready.size)return;
 timer=setTimeout(()=>{const i=[1,0,2][order++%3];if(ready.has(i))start(i);else schedule(350)},delay)
}
const sprites=actors.map((b,i)=>{
 const sheet=new Image(),canvas=document.createElement('canvas');
 canvas.width=canvas.height=320;canvas.setAttribute('aria-hidden','true');b.append(canvas);
 const ctx=canvas.getContext('2d');
 const sprite={busy:false};
 function layer(n,alpha){
 if(alpha<=0)return;
 ctx.globalAlpha=alpha;
 ctx.drawImage(sheet,320*(n%10),320*Math.floor(n/10),320,320,0,0,320,320)
 }
 function pose(frame){
 const n=Math.floor(frame),f=frame-n,fade=Math.max(0,Math.min(1,(frame-93)/6)),blend=fade*fade*(3-2*fade);
 ctx.clearRect(0,0,320,320);ctx.globalCompositeOperation='lighter';
 layer(n,(1-f)*(1-blend));layer(Math.min(n+1,99),f*(1-blend));layer(0,blend);
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
 }
 sprite.run=()=>{
 if(sprite.busy||!ready.has(i))return;
 sprite.busy=true;let startTime=null;
 function draw(t){
 if(startTime===null)startTime=t;
 let frame=(t-startTime)/50;
 if(frame<5)frame*=frame*(2-frame/5)/5;
 if(frame>=99){pose(0);sprite.busy=false;if(!sprites.some(s=>s.busy))schedule(1100);return}
 pose(frame);requestAnimationFrame(draw)
 }
 requestAnimationFrame(draw)
 };
 sheet.onload=()=>{pose(0);ready.add(i);if(ready.size===3&&visible&&!sprites.some(s=>s.busy))schedule(1500)};
 sheet.src=(window.CTD_BASE||'')+'clips/'+names[i]+'.webp';
 b.onclick=()=>start(i);return sprite
});
function start(i){clearTimeout(timer);sprites[i].run()}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule(1500)},{threshold:.12}).observe(stage);
document.addEventListener('visibilitychange',()=>schedule(1000));reduce.addEventListener('change',()=>schedule(1000));
})();
/* Blend only the connected light background of the Kids mark. */
const logo=document.querySelector('.kidbrand');
if(logo)logo.decode().then(()=>{
 const n=logo.naturalWidth,h=logo.naturalHeight,cv=document.createElement('canvas');cv.width=n;cv.height=h;
 const g=cv.getContext('2d');g.drawImage(logo,0,0);const pic=g.getImageData(0,0,n,h),d=pic.data;
 const seen=new Uint8Array(n*h),queue=[];
 function visit(j){
 if(j<0||j>=seen.length||seen[j])return;
 seen[j]=1;
 const p=j*4,r=d[p],green=d[p+1],blue=d[p+2];
 if(r<193||green<205||blue<148||green-blue<7||r>green+10)return;
 queue.push(j);d[p+3]=Math.round(255*Math.max(0,Math.min(1,(222-Math.min(r,green))/28)))
 }
 for(let j=0;j<n;j++){visit(j);visit(n*(h-1)+j)}
 for(let j=0;j<h;j++){visit(j*n);visit(j*n+n-1)}
 for(let a=0;a<queue.length;a++){const j=queue[a];visit(j-1);visit(j+1);visit(j-n);visit(j+n)}
 g.putImageData(pic,0,0);logo.src=cv.toDataURL();
}).catch(()=>{});

