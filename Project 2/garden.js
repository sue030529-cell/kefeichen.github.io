(()=>{
const home=document.querySelector('.home-hero'),root=document.createElement('div')
document.body.prepend(root)

const ui=root.attachShadow({mode:'open'})
ui.innerHTML=`<style>
:host{--ink:#462e56;color:var(--ink);font:600 15px/1.45 system-ui,sans-serif}
*{box-sizing:border-box}button,a,input{color:inherit;font:inherit;cursor:pointer;text-decoration:none}button{border:none;background:none;padding:0}
canvas{image-rendering:pixelated;display:block;width:100%}
section{position:relative;isolation:isolate;overflow:hidden;height:100svh;min-height:650px;text-align:center;background:linear-gradient(#a9dafa,#e2deff 39%,#ffdce5 67%)}
#sky{position:absolute;inset:0;height:100%;z-index:-1}
header{display:flex;align-items:center;justify-content:space-between;margin:clamp(18px,3vw,44px);font:bold 15px monospace;letter-spacing:2px}
header b{color:#db376b;font-size:23px;letter-spacing:4px;text-shadow:2px 2px white}
.box,nav span,aside,input{border:3px solid var(--ink);background:#fff9ec;box-shadow:0 4px var(--ink),inset 0 -4px #ffd7d9;padding:8px 16px;border-radius:6px}
h1{position:absolute;top:16%;width:100%;margin:0;font:1000 clamp(44px,6.1vw,106px)/1.25 system-ui;letter-spacing:.04em;color:#fff9ea;-webkit-text-stroke:7px var(--ink);paint-order:stroke fill;text-shadow:0 6px var(--ink),0 11px #f891b7}
h1 small{display:block;font:bold clamp(13px,1.4vw,21px) monospace;letter-spacing:.18em;color:var(--ink);-webkit-text-stroke:0;text-shadow:1px 2px #fff;margin-bottom:18px}
h1 em{font-style:normal;color:#ff91b6}
p{margin:0}section p{margin-top:25px;font-size:16px;letter-spacing:2px;color:var(--ink);text-shadow:none;-webkit-text-stroke:0}
nav{position:absolute;bottom:15%;left:50%;transform:translateX(-50%);width:min(86%,1170px);display:grid;grid-template-columns:repeat(5,1fr)}
nav a{display:grid;justify-items:center;align-content:end;gap:10px}
nav canvas{width:min(16vw,27svh,216px);transition:transform .18s steps(4)}
nav .sprout{position:relative;transform-origin:50% 95%;transition:transform .2s steps(5);pointer-events:none}
nav .sprout canvas+canvas{position:absolute;inset:0;transform-origin:50% 61%;animation:breeze var(--period) steps(9) var(--offset) infinite}
@keyframes breeze{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg) scaleY(1.035)}}
@media(prefers-reduced-motion:no-preference){
 nav a:is(:hover,:focus-visible) .sprout{transform:translateY(-4%) scale(1.06)}
 nav a:is(:hover,:focus-visible) .sprout canvas+canvas{animation:none;transform:rotate(var(--lean,-5deg)) scale(1.09)}
}
.sprout i{position:absolute;top:25%;width:6%;aspect-ratio:1;clip-path:polygon(25% 0,75% 0,75% 25%,100% 25%,100% 75%,75% 75%,75% 100%,25% 100%,25% 75%,0 75%,0 25%,25% 25%)}

nav span{min-width:105px;letter-spacing:1px}
nav a:is(:hover,:focus-visible) span,.box:hover{background:#ffb7d2}

#doll{position:fixed;bottom:16px;right:18px;width:90px;z-index:5000;animation:bob 2.5s steps(5) infinite;filter:drop-shadow(0 4px 0 #65447533)}
#doll span{display:block;font-size:12px;padding:4px;background:white}
@keyframes bob{50%{transform:translateY(-6px)}}
aside{position:fixed;bottom:145px;right:20px;width:min(350px,92vw);z-index:5001;padding:18px;max-height:65svh;overflow:auto;text-align:left}
#close{float:right;font-size:22px}article{margin:14px 0;font-size:14px;line-height:1.7;font-weight:500}
article a{display:block;color:#99385c;text-decoration:underline}
#quick button{background:#ffdeec;margin:3px;padding:5px 8px;font-size:13px;border-radius:5px}
form{display:flex;gap:8px;margin-top:12px}input{width:0;flex:1;cursor:text;box-shadow:none;padding:8px;font-size:16px}form button{font-size:22px}
@media(max-width:760px){section{min-height:680px}header{font-size:11px;letter-spacing:0}header b{font-size:15px}h1{top:14%;font-size:8.3vw;-webkit-text-stroke:4px var(--ink);text-shadow:0 4px var(--ink),0 7px #f891b7}section p{font-size:12px;margin-top:20px}nav{width:98%;bottom:15%;grid-template-columns:repeat(6,1fr);row-gap:3svh}nav:before{content:"";position:absolute;top:calc(min(31vw,18svh) - 9px);left:1%;width:98%;height:10px;background:#ffdcaa;border:2px solid #895667;box-shadow:inset 0 -4px #da946b;z-index:-1}nav a{grid-column:span 2;gap:2px}nav a:nth-child(4){grid-column:2/span 2}nav canvas{width:min(31vw,18svh)}nav span{min-width:0;padding:5px 9px;font-size:12px}#doll{width:62px;right:8px;bottom:10px}#doll span{font-size:10px}aside{bottom:112px;right:4vw}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
dialog{margin:0;padding:0;border:0;max-width:none;max-height:none;width:100%;height:100dvh;overflow:hidden;color:inherit;overscroll-behavior:none;touch-action:pinch-zoom}
dialog::backdrop{background:#dfe0ff}
dialog section{min-height:0;height:100%;touch-action:pinch-zoom}
nav a:focus-visible{outline:4px dashed #703893;outline-offset:2px}
@media(max-height:720px){h1{top:12%}h1 small{margin-bottom:8px}section p{margin-top:14px}nav{bottom:9%}}
@media(max-height:560px){header{margin:8px 14px}h1{top:15%;font-size:min(7vw,9vh)}h1 small,section p,nav:before{display:none}nav{bottom:8%;width:98%;grid-template-columns:repeat(5,1fr)}nav a,nav a:nth-child(4){grid-column:auto;gap:2px}nav canvas{width:min(18vw,36vh)}nav span{min-width:0;padding:4px;font-size:clamp(9px,2.5vw,13px);letter-spacing:0}}
#enter{position:absolute;bottom:4%;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:12px;white-space:nowrap;background:#ffbed9;font-weight:800;letter-spacing:1px}
#enter:is(:hover,:focus-visible){background:#fff4a7}
#enter svg{animation:nudge 1.2s steps(3) infinite}
@keyframes nudge{50%{transform:translateX(4px)}}
dialog{touch-action:auto}
dialog aside{overscroll-behavior:contain;max-height:min(65dvh,calc(100dvh - 160px))}
@media(max-width:760px){#enter{font-size:13px;padding:6px 12px;bottom:3%}dialog #doll{width:56px;right:5px}dialog aside{bottom:108px;max-height:calc(100dvh - 125px)}}
@media(max-height:720px){nav{bottom:16%}#enter{bottom:3%;font-size:12px;padding:5px 10px}}
@media(max-height:560px){nav{bottom:19%;width:89%}nav canvas{width:min(16vw,30vh)}dialog #doll{width:45px;right:3px;bottom:3px}dialog #doll span{display:none}#enter{padding:2px 8px;bottom:3%}dialog aside{bottom:12px;right:55px;width:min(340px,75vw);max-height:calc(100dvh - 24px)}}
@media(prefers-reduced-motion:reduce){#enter svg{animation:none}}
#doll:hover canvas{filter:drop-shadow(2px 0 white) drop-shadow(-2px 0 white)}aside{bottom:162px}@media(max-width:760px){aside{bottom:123px}dialog aside{bottom:118px}}@media(max-height:560px){aside,dialog aside{right:78px;bottom:10px;max-height:90dvh;width:min(340px,72vw)}}
@media(max-width:760px){
 :host{-webkit-text-size-adjust:100%;text-size-adjust:100%}
 dialog h1{font-size:clamp(23px,7.5vw,40px);letter-spacing:0}
 dialog h1 small{font-size:12px}
 dialog nav span{display:grid;place-items:center;min-width:min(24vw,104px);padding:5px 4px;min-height:32px;font:700 12px/1.25 system-ui;letter-spacing:0;white-space:nowrap;border-width:2px;box-shadow:0 3px var(--ink),inset 0 -3px #ffd7d9}
 #doll{width:48px;right:5px;bottom:max(8px,env(safe-area-inset-bottom))}
 #doll span{font-size:10px;padding:3px 0;border-width:2px;white-space:nowrap}
 aside,dialog aside{width:92vw;right:4vw;bottom:106px;max-height:calc(100dvh - 128px);font-size:14px}
}
@media(max-height:560px) and (max-width:760px){
 dialog h1{font-size:min(6vw,8vh)}
 dialog nav span{min-width:0;min-height:24px;font-size:clamp(9px,2.2vw,12px);padding:2px 3px}
 aside,dialog aside{bottom:10px;right:62px;width:min(340px,72vw);max-height:90dvh}
}
</style>
${home?'<dialog aria-labelledby="headline"><section><canvas id="sky"></canvas><header><div><b>♥♥♥</b> SUSAN / PORTFOLIO</div><button class="box" id="lang"></button></header><h1 id="headline"></h1><nav></nav><a id="enter" class="box" href="#about"><span></span><svg aria-hidden="true" width="24" height="18" viewBox="0 0 24 18"><path fill="currentColor" d="M0 7h15V4h-3V1h5v3h3v3h4v4h-4v3h-3v3h-5v-3h3v-3H0z"/></svg></a></section></dialog>':''}
<button id="doll" aria-expanded="false"><span class="box"></span><canvas></canvas></button>
<aside hidden><button id="close" aria-label="关闭 Close">×</button>✿ SUSAN · GUIDE<article aria-live="polite"></article><div id="quick"></div><form><input maxlength="150" required aria-label="提问 Ask Susan"><button aria-label="发送 Send">➤</button></form></aside>`
const $=s=>ui.querySelector(s),ink='#462e56'
function pen(c,w,h){
 c.width=w;c.height=h;let ctx=c.getContext('2d')
 return (x,y,a,b,col)=>{ctx.fillStyle=col;ctx.fillRect(Math.round(x),Math.round(y),a,b)}
}
function plant(c,i){
 const r=pen(c,64,64),[dark,mid,light]=[['#b53261','#ff679b','#ffbdd2'],['#b95326','#ffae25','#fff382'],['#673eab','#ab80ff','#eed4ff'],['#b54536','#ff7859','#ffcf97'],['#98516b','#fff0d3','#fffefa']][i]
 function oval(x,y,w,h,col){for(let j=-h;j<=h;j++){let k=Math.round(w*Math.sqrt(1-(j/(h+.4))**2));r(x-k,y+j,k*2+1,1,col)}}
 oval(32,60,21,2,'#698958')
 function flower(x,y,s){
 for(let j=0;j<42-y;j++){let a=x+(32-x)*j/(42-y);r(a-1,y+j,3,2,'#304941');r(a,y+j,1,1,'#84bc51')}
 for(let d of [-1,1])for(let j=0;j<10;j++){let k= Math.min(j,9-j,3);r(x+d*j, y+14-j-k,2,2*k+2,'#2f5947');r(x+d*j,y+14-j-k,1,k+1,'#8acf57')}
 if(i===0||i===3){
 for(let j=-s;j<=s;j++){let h=s+Math.round(Math.sqrt(s*s-j*j));let t=y-s+((j+s)%5<2?0:2);r(x+j,t,1,y+h-s+2-t,ink);if(Math.abs(j)<s)r(x+j,t+1,1,y+h-s-t,j<0?mid:dark)}
 r(x-s+2,y-s+3,2,s,light);r(x-1,y,3,3,mid)
 }else{
 let n=i===1?10:6
 for(let col of [ink,dark,mid])for(let k=0;k<n;k++){
 let t=k*Math.PI*2/n,a=x+Math.cos(t)*s*.66,b=y+Math.sin(t)*s*.66,q=Math.ceil(s*.43)+(col===ink?1:0)
 oval(a,b-(col===mid?1:0),q,q,col);if(col===mid)r(a-1,b-2,2,2,light)}
 oval(x,y,Math.ceil(s*.44),Math.ceil(s*.44),ink);oval(x,y,Math.ceil(s*.44)-1,Math.ceil(s*.44)-1,i===1?'#a05232':'#ffbe30');r(x-1,y-2,2,2,'#fff69b')
 }}
 ;[[[31,13,7],[17,23,6],[45,21,6]],[[33,15,11],[16,29,6],[48,30,5]],[[16,21,6],[45,17,7],[30,12,7],[32,28,8]],[[22,15,5],[40,11,5],[13,27,5],[33,24,6],[49,24,5]],[[31,12,7],[16,24,7],[46,25,7],[30,30,5]]][i].forEach(f=>flower(...f))
 const pot=['#ff98b7','#f58d5b','#95bafa','#ffe28d','#be96ef'][i]
 for(let j=0;j<21;j++){let w=j<6?17:15-Math.floor(j/5);r(32-w,39+j,w*2,1,ink);if(j!==0&&j!==5&&j<19){r(34-w,39+j,w*2-4,1,pot);r(36-w,39+j,2,1,'#fff4d2');r(27+w,39+j,3,1,'#b65a7955')}}
 r(28,49,3,3,ink);r(33,49,3,3,ink);r(29,51,6,2,ink);r(31,53,2,2,ink)
}
// Keep the ceramic pot grounded while the stems sway from the rim.
function animatePlant(link,index){
 const pot=link.firstChild,wrap=document.createElement('div'),flowers=document.createElement('canvas')
 wrap.className='sprout'
 link.prepend(wrap)
 wrap.append(pot,flowers)
 flowers.width=flowers.height=64
 flowers.getContext('2d').drawImage(pot,0,0,64,39,0,0,64,39)
 pot.getContext('2d').clearRect(0,0,64,39)
 wrap.style.setProperty('--period',[3.6,4.3,3.1,4.7,3.9][index]+'s')
 wrap.style.setProperty('--offset',(-index*1.37)+'s')
 const quiet=matchMedia('(prefers-reduced-motion: reduce)')
 function scatter(count){
   if(quiet.matches)return
   for(let j=0;j<count;j++){
     const petal=document.createElement('i')
     petal.style.background=[['#ff659b','#ffb6d5'],['#ffac23','#fff692'],['#a777f5','#f7d8ff'],['#ff7046','#ffcb84'],['#fffbeb','#fff089']][index][j%2]
     petal.style.left=(35+Math.random()*30)+'%'
     wrap.append(petal)
     const x=(j%2?1:-1)*wrap.offsetWidth*(.15+Math.random()*.36)
     const y=wrap.offsetWidth*(.16+Math.random()*.32)
     const flight=petal.animate([{transform:'scale(.4)'},{transform:'translate('+x*.65+'px,'+(-y)+'px) rotate(90deg)',offset:.52},{transform:'translate('+x+'px,12px) rotate(220deg)',opacity:0}],{duration:count>5?460:820,easing:'steps(12)'})
     flight.onfinish=()=>petal.remove()
   }
 }
 function greet(){if(!quiet.matches)scatter(4)}
 link.onpointerenter=e=>{if(e.pointerType!=='touch')greet()}
 link.onfocus=()=>{if(link.matches(':focus-visible'))greet()}
 link.onpointermove=e=>{
   if(quiet.matches||e.pointerType==='touch')return
   const box=link.getBoundingClientRect()
   wrap.style.setProperty('--lean',((e.clientX-box.left)/box.width-.5)*19+'deg')
 }
 link.onpointerleave=()=>wrap.style.removeProperty('--lean')
 link.onclick=e=>{
   if(quiet.matches||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
   e.preventDefault()
   if(picking)return
   picking=true
   scatter(12)
   wrap.animate([{transform:'scale(1.09,.86)'},{transform:'translateY(-13%) scale(.96,1.12)',offset:.54},{transform:'none'}],{duration:310,easing:'steps(8)'})
   setTimeout(()=>{
     picking=false
     if(link.isConnected&&$('dialog').open)location.assign(link.href)
   },315)
 }
}
let picking=false

function scene(){
 let c=$('#sky'),w=Math.ceil(c.clientWidth/4),h=Math.ceil(c.clientHeight/4),r=pen(c,w,h),seed=32,rand=()=> (seed=seed*16807%2147483647)/2147483647
 for(let j=0;j<11;j++){let x=rand()*w,y=rand()*h*.55;if(x>w*.18&&x<w*.82&&y<h*.4)continue
 for(let k=0;k<2;k++)for(let t=-22;t<=22;t++){let a=Math.round(Math.max(0,Math.sqrt(Math.max(0,110-t*t))+2,Math.sqrt(Math.max(0,49-(t-10)**2))+1,Math.sqrt(Math.max(0,36-(t+10)**2)))-Math.max(0,Math.abs(t)-16)*.45);r(x+t,y-a+k,1,a+3-k*3,k?'#fffdfc':'#c0b8f5')}}
 for(let x=0;x<w;x++){let y=h*.65+6*Math.sin(x*.07)+3*Math.sin(x*.16);r(x,y,1,h,'#88bc92');r(x,y+2,1,h,'#b8e6a2')}
 for(let x=0;x<w;x+=11){let y=h*.71;r(x,y,7,20,'#fff2cd');r(x+2,y-2,3,2,'#fff2cd');r(x,y+5,11,3,'#fff2cd')}
 r(0,h*.76,w,h,'#80bd81');r(0,h*.78,w,h,'#b3df88')
 for(let j=0;j<w*.8;j++){let x=rand()*w,y=(.78+rand()*.22)*h;r(x,y,2,1,'#8cc772');if(j%6===0){r(x,y-2,3,1,'#fff');r(x+1,y-3,1,3,'#fff');r(x+1,y-2,1,1,'#ffaf33')}}
 for(let j=0;j<40;j++){let x=rand()*w,y=rand()*h*.59;r(x,y,3,1,'white');r(x+1,y-1,1,3,'white')}
}
const r=pen($('#doll canvas'),30,34)
;['          #######','        ##bbbbbbb##','       #bbbbbbbbbbb#','      #bbhhbbbbbbbbb#','     #bbhbbbbbbbbbppb#','     #bbbbbbbbsbbppyp#','    #bbbbbbbssssbbppb#','    #bbbbbbssssssbbbb#','    #bbbbssssssssssbb#','    #bbbsssssssssssbb#','    #bbbss##ssss##sbb#','    #bbbss#wssss#wsbb#','    #bysrrssssssssrry#','    #bbssssssppssssbb#','    #bbbssssssssssbbb#','    #bbbb########bbbb#','    #bbbbbbssswbbbbbb#  ss','    #bbbbhbwwwbhbbbbb##sss','    #bbbbbhwwwbhbbbbbbbbb#','    #bbbbbhwwwbhbbbbbbbb#','    #bbbbbhwwwbhbbbb####','    #bbbbhwwwwwbhbbb#','    #bbbbhwwwwwbhbbb#','    #ssbbhwwwwwbhbbb#','     ##bbwwwwwwwbbb#','      #bwwgwwwgwwbb#','      #wwgwwwwwgwww#','     #wwwgwwwwwgwwww#','     ################','         #ss#  #ss#','         #ss#  #ss#','        #bbb#  #bbb#','        #####  #####'].forEach((line,y)=>[...line].forEach((k,x)=>{if(k!==' ')r(x,y+1,1,1,{'#':'#30263c',b:'#42384d',h:'#695575',s:'#ffdbbd',w:'#fffdfa',g:'#c6c5ed',p:'#ff6091',y:'#ffdf5c',r:'#ff9c92'}[k])}))
// Pixel puppetry: keep the original portrait, redraw the jacket, limbs and skirt per frame.
const actor=$('#doll canvas'),ctx=actor.getContext('2d'),rest=ctx.getImageData(0,0,30,34)
const head=document.createElement('canvas')
head.width=30;head.height=17;head.getContext('2d').putImageData(rest,0,0)
const calm=matchMedia('(prefers-reduced-motion: reduce)')
let nextPose=0, animation=0
// One pirouette: plié, rise onto the supporting toe, spot, open and land.
function pirouette(t,line){
 const clamp=n=>Math.max(0,Math.min(1,n))
 const smooth=n=>{n=clamp(n);return n*n*(3-2*n)}
 const turn=smooth((t-.16)/.68),angle=turn*Math.PI*2
 const front=Math.cos(angle),side=Math.sin(angle)
 const rise=smooth((t-.08)/.18)-smooth((t-.78)/.18)
 const bend=Math.round(2*Math.max(0,1-Math.abs(t-.09)/.09,1-Math.abs(t-.91)/.09))
 const x=14,y=bend-Math.round(rise),dark='#30263c',hair='#42384d',skin='#ffdbbd'
 ctx.clearRect(0,0,30,34)
 function limb(ax,ay,bx,by,cx,cy,col,w){
   for(const size of [w+2,w]){
     const c=size===w?col:dark
     line(ax,ay,bx,by,size,c);line(bx,by,cx,cy,size,c)
   }
 }
 const support=x-Math.round(3*(1-rise)),knee=x+Math.round((3+4*rise)*front+2*side)
 limb(x-1,24,support-bend,28,support,32,skin,2)
 r(support-1,31,3,3,dark);r(support,31,1,2,'#fb91ae')
 const toe=x+Math.round((3-2*rise)*front),ty=32-Math.round(4*rise)
 limb(x+2,24,knee,28-2*rise,toe,ty,skin,2)
 r(toe-1,ty,3,2,dark);r(toe,ty,1,1,'#ff97b8')
 // The hem opens as rotation picks up. Pleats travel across the skirt.
 const flare=Math.sin(turn*Math.PI)
 for(let j=0;j<=7;j++){
   const width=4+Math.round(j*(.7+.6*flare))
   for(let u=-width;u<=width;u++){
     const h=21+y+j-Math.round((flare*3+rise)*j/7)-Math.round(flare*2*(u/width)**2)
     r(x+u,h,1,2,Math.abs(u)===width?dark:Math.sin(u*1.1-angle*3)>.55?'#bcbce6':'#fffdfa')
     if(j===7)r(x+u,h+1,1,1,dark)
   }
 }
 r(9,15+y,11,7,dark);r(10,16+y,9,5,hair)
 if(front>0)r(12+side*3,16+y,Math.max(1,Math.round(5*front)),6,'#fffdfa')
 for(const d of [-1,1].sort((a,b)=>(b-a)*side)){
   const arm=1-rise,ex=x+d*(8+2*arm)*front+side*3,ey=18+y+arm
   const wrist=x+d*(1+11*arm)*front+side*7*rise
   if(front<-.25&&rise>.8)continue
   limb(x+d*4*front,17+y,ex,ey,wrist,19+y-3*arm,hair,3)
   r(wrist-1,18+y-3*arm,3,2,skin)
 }
 const yaw=smooth((turn-.16)/.68)*Math.PI*2,f=Math.cos(yaw),s=Math.sin(yaw)
 const offset=Math.round(s*6)
 if(f>.95)ctx.drawImage(head,1,y)
 else{
   for(let j=0;j<17;j++){
     const w=[3,5,6,7,8,8,9,9,9,9,9,9,9,9,9,8,7][j]
     r(x-w,j+1+y,2*w+1,1,dark);r(x-w+1,j+1+y,2*w-1,1,hair)
     if(j>5&&j<15&&f>-.45){
       const a=Math.min(7,Math.round(4+3*f)),lo=Math.max(-8,offset-a+Math.max(0,10-j)),hi=Math.min(8,offset+a)
       r(x+lo,j+y+1,hi-lo+1,1,skin)
     }
   }
   r(8,5+y,3,1,'#736481');r(10,4+y,2,1,'#736481')
   if(f>-.25){
     for(const d of [-1,1]){
       const eye=offset+d*3
       if(Math.abs(eye)>7)continue
       r(x+eye,11+y,2,2,dark);r(x+eye,13+y,2,1,'#ff999d')
     }
     r(x+offset,14+y,2,1,'#f16b8b')
   }else{
     for(let j=-1;j<=1;j++)line(14+j*4,8+y,14+j*5,16+y,1,'#574960')
   }
   if(s<.6){const pin=x+Math.round(f*6+s*3);r(pin-2,6+y,5,2,'#ff6091');r(pin-1,5+y,3,4,'#ff6091');r(pin,6+y,1,1,'#ffe465')}
 }
 for(let j=0;j<4;j++){
   const a=angle+j*Math.PI/2,px=14+Math.cos(a)*13,py=19+Math.sin(a)*5
   if(Math.abs(px-14)>9&&rise>.5){r(px-1,py,3,1,'#ff7da8');r(px,py-1,1,3,'#ffce42')}
 }
}

function poseFrame(kind,t){
 if(kind===0)return pirouette(t,stroke)
 const bow=kind===1,wave=kind===2
 const ease=Math.min(1,t*6,(1-t)*6)
 const dip=bow?Math.pow(Math.sin(Math.PI*t),1.5):0
 const dx=Math.round(wave?-ease:-dip)
 const dy=Math.round(dip*3)
 const x=13+dx,y=dy,outline='#30263c',black='#42384d',skin='#ffdbbd',white='#fffdfa'
 ctx.clearRect(0,0,30,34)
 function stroke(a,b,c,d,w,color){
   const n=Math.max(1,Math.abs(c-a),Math.abs(d-b))
   for(let j=0;j<=n;j++)r(a+(c-a)*j/n-Math.floor(w/2),b+(d-b)*j/n-Math.floor(w/2),w,w,color)
 }
 for(let side of [-1,1]){
   const foot=13+side*3+Math.round(dip*(side===1?-5:0))
   const ground=32-Math.round((side===1?dip:0))
   stroke(x+side*3,26+y,foot,ground,4,outline)
   stroke(x+side*3,26+y,foot,ground,2,skin)
   r(foot-2,ground-1,5,3,outline);r(foot-1,ground-1,3,1,'#775875')
 }
 r(x-8,14+y,17,10,outline);r(x-7,15+y,15,8,black)
 const spread=Math.round(4*dip)
 for(let j=0;j<12;j++){
   const w=3+Math.floor(j*.48)+Math.round(spread*j/11)
   const mid=x
   const row=17+y+j-Math.round(dip*j/11)
   for(let k=-w;k<=w;k++){
     let lift=Math.round(dip*Math.max(0,Math.abs(k)-4)*.52)
     r(mid+k,row-lift,1,2,Math.abs(k)===w?outline:Math.abs(k)===Math.floor(w*.6)&&j>5?'#cec9f3':white)
     if(j===11)r(mid+k,row-lift+1,1,1,outline)
   }
 }
 for(let side of [-1,1]){
   r(x+(side===1?3:-7),17+y,5,bow?6:8,black)
   stroke(x+side*3,17+y,x+side*4,23+y,1,'#776384')
   let a=x+side*6,b=18+y,c=x+side*9,d=23+y
   if(bow){c=x+side*(9+Math.round(dip*3));d=24+y-Math.round(dip*4)}
   if(wave&&side===1){c=25+Math.round(2*Math.sin(t*Math.PI*10));d=12}
   const elbow=Math.round((a+c)/2)+side,ey=Math.round((b+d)/2)+(bow?0:2)
   for(let width of [5,3]){
     let color=width===5?outline:black
     stroke(a,b,elbow,ey,width,color);stroke(elbow,ey,c,d,width,color)
   }
   r(c-1,d-1,3,3,skin)
 }
 ctx.drawImage(head,dx,y+Math.round(dip*2))
 if(dip>.5||wave&&t>.32&&t<.52){
   for(let eye of [10,16]){
     const yy=11+y+Math.round(dip*2)
     r(eye+dx,yy,2,2,skin);r(eye+dx,yy+1,2,1,outline)
   }
 }
 for(let j=0;j<3;j++){
   const f=(t*2+j/3)%1,u=j===1?26:1+j,v=Math.round(14-f*12)
   const color=['#ff5085','#d38719','#994dc6'][j]
   if(wave){r(u-1,v,1,1,color);r(u+1,v,1,1,color);r(u-1,v+1,3,1,color);r(u,v+2,1,1,color)}
   else {r(u-1,v,3,1,color);r(u,v-2,1,5,color)}
 }
}
function perform(kind){
 cancelAnimationFrame(animation)
 nextPose=(kind+1)%3
 const start=performance.now(),duration=calm.matches?900:[2240,1750,1500][kind]
 let last=-1
 function step(now){
   const t=Math.max(0,(now-start)/duration)
   if(t>=1){ctx.putImageData(rest,0,0);return}
   const frame=Math.floor(t*duration/(kind===0?52:85))
   if(frame!==last){poseFrame(kind,calm.matches?[.23,.5,.36][kind]:t);last=frame}
   animation=requestAnimationFrame(step)
 }
 step(start)
}

let en,serial=0
const say=(zh,eng)=>en?eng:zh
if(home){
 home.id='about'
 const gate=$('dialog')
 gate.oncancel=e=>e.preventDefault()
 function syncGate(){
   if(!location.hash){
     gate.append($('#doll'),$('aside'))
     $('aside').hidden=true
     $('#doll').setAttribute('aria-expanded','false')
     if(!gate.open)gate.showModal()
     document.body.classList.add('garden-lock')
     document.documentElement.style.overflow='hidden'
     scene()
   }else{
     gate.close()
     ui.append($('#doll'),$('aside'))
     $('aside').hidden=true
     $('#doll').setAttribute('aria-expanded','false')
     document.body.classList.remove('garden-lock')
     document.documentElement.style.overflow=''
     const target=document.getElementById(location.hash.slice(1))
     if(target){target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({behavior:'instant'})}
   }
 }
 addEventListener('hashchange',syncGate)
 addEventListener('pageshow',syncGate)
 syncGate()
 $('#lang').onclick=()=>document.getElementById('lang-toggle').click()
 addEventListener('resize',scene)
}
function render(){
 en=document.body.classList.contains('lang-en')
 serial++
 if(home){
 $('#enter span').textContent=say('进入主页','Enter portfolio')
 $('#lang').textContent=say('EN','中文')
 $('h1').innerHTML=say('<small>✦ SUSAN’S GARDEN ✦</small>欢迎来到<em>陈可非</em>的花园','<small>✦ WELCOME TO ✦</small><em>Susan’s</em> Garden')+'<p>'+say('点击一盆花，认识我多一点','Pick a flower to explore')+'</p>'
 $('nav').replaceChildren()
 ;['#about','Gallery.html','#experience','Resume.html','Contact.html'].forEach((href,i)=>{
 let a=document.createElement('a');a.href=href;a.innerHTML='<canvas></canvas><span>'+say(['关于我','作品集','成长经历','个人简历','联系我'],['About','Projects','Journey','Résumé','Contact'])[i]+'</span>';plant(a.firstChild,i);animatePlant(a,i);$('nav').append(a)})

 scene()
 }
 $('#doll').setAttribute('aria-label',say('可非表演和问答','Susan’s poses and chat'))
 $('#doll span').textContent=say('问问可非','Ask me')
 $('input').placeholder=say('想了解哪个项目？','Ask about a project')
 $('article').textContent=say('你好！我是可非的像素向导。想看品牌策划、AI 短片，还是了解我的经历？','Hi! I’m Susan’s pixel guide. Ask me about campaigns, AI films or internships.')
 $('#quick').replaceChildren()
 for(let q of say(['品牌策划','AI 短片','实习经历','联系我'],['Brand strategy','AI film','Internships','Contact'])){
 let b=document.createElement('button');b.textContent=q;b.onclick=()=>answer(q);$('#quick').append(b)}
}
function toggle(open){$('aside').hidden=!open;$('#doll').setAttribute('aria-expanded',open);if(open)$('input').focus();else $('#doll').focus()}
$('#doll').onclick=()=>{
 if($('aside').hidden){$('aside').hidden=false;$('#doll').setAttribute('aria-expanded','true')}
 perform(nextPose)
}
$('#close').onclick=()=>toggle(false)
ui.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
$('form').onsubmit=e=>{e.preventDefault();answer($('input').value.trim());$('input').value=''}
async function answer(q){
 const ticket=++serial,d=translations[en?'en':'zh'],out=$('article')
 const topics=[
 [/联系|邮箱|合作|email|contact|hire/i,say('可以在联系页找到邮箱和社交主页。','Find email and social links on the contact page.'),'Contact.html'],
 [/短片|动画|绽放|ai\b|film|bloom|视频/i,d['p3.desc'],'Gallery.html#ai-anime'],
 [/ssense|电商|交互|界面|ux|ui/i,d['p4.desc'],'Gallery.html#ssense'],
 [/宿舍|dorm|校园|增长/i,d['p2.desc'],'Gallery.html'],
 [/香|品牌|策划|欧莱雅|margiela|brand|marketing/i,d['p1.desc'],'Gallery.html#margiela'],
 ...['iqiyi','gp','kk'].map((k,i)=>[[/爱奇艺|iqiyi/i,/goldpulse/i,/快看|kuaikan/i][i],d[k+'.name']+' · '+d[k+'.role']+'。'+d[k+'.b1'],'Resume.html']),
 [/经历|履历|简历|实习|工作|intern|experience|resume/i,['iqiyi','gp','kk'].map(k=>d[k+'.name']+' · '+d[k+'.role']).join(' / '),'Resume.html'],
 [/项目|作品|推荐|project|portfolio/i,[1,2,3,4].map(i=>d['p'+i+'.title']).join(' / '),'Gallery.html'],
 [/你好|谁|学校|大学|专业|学历|介绍|教育|susan|about|study|education|hello|who/i,d['home.hero_bio'],'index.html#about']]
 const clean=t=>t.replace(/<[^>]*>/g,'')
 const match=topics.find(t=>t[0].test(q))
 function show(t,url){if(ticket!==serial)return;out.textContent=clean(t);if(url){let a=document.createElement('a');a.href=url;a.textContent=say('查看详情 ↗','Explore ↗');out.append(a)}}
 if(match)return show(match[1],match[2])
 show(say('我只了解作品集里的内容。试试问「有哪些项目」或「学了什么专业」？','Try asking about projects, education or internships.'))
 if(!q||!window.LanguageModel)return
 let model
 try{
 const opts={expectedInputs:[{type:'text',languages:['en']}],expectedOutputs:[{type:'text',languages:['en']}]}
 if(await LanguageModel.availability(opts)!=='available')return
 model=await LanguageModel.create(opts)
 const result=await model.prompt('Match the question to one portfolio topic. Return only its number or -1 if unrelated. '+topics.map((t,i)=>i+' '+clean(t[1])).join('\n')+'\nQuestion: '+q)
 const chosen=topics[result.trim()];if(chosen)show(chosen[1],chosen[2])
 }catch{}finally{model?.destroy()}
}
render()
function decorate(){
 document.querySelectorAll('.section-title,.subpage-title,.resume-section-title').forEach((el,i)=>{
   if(el.querySelector('canvas'))return
   const c=document.createElement('canvas');c.className='pixel-flower';c.setAttribute('aria-hidden','true');plant(c,i%5);el.prepend(c)
 })
}
decorate()
new MutationObserver(()=>{render();decorate()}).observe(document.body,{attributes:true,attributeFilter:['class']})
})()
