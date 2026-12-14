// A hand-drawn skyline in a low-resolution canvas. All distances are in pixels.
(() => {
const canvas=document.getElementById('sky'), c=canvas.getContext('2d');
function paint(){
 const box=canvas.getBoundingClientRect(), small=box.width<730;
 const H=canvas.height=small?277:174, W=canvas.width=Math.round(H*box.width/box.height);
 const Y=H-39, T=Math.round(W*(small ? .715 : .764)), horizon=Y-4;
 let seed=2914;
 function rnd(){seed=seed*16807%2147483647;return (seed-1)/2147483646}
 function int(hi){return Math.floor(rnd()*hi)}
 function pick(arr){return arr[int(arr.length)]}
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 function disc(x,y,r,color){for(let j=-r;j<=r;j++){const f=Math.round(Math.sqrt(r*r-j*j));rect(x-f,y+j,2*f+1,1,color)}}
 function glow(x,y,r,color){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');rect(x-r,y-r,r*2,r*2,g)}
 function grad(x,y,X,Z,colors){const g=c.createLinearGradient(x,y,X,Z);for(const [index,color] of colors)g.addColorStop(index,color);return g}
 function ridge(x1,y1,x2,y2,col,h=1){let n=Math.max(Math.abs(x1-x2),Math.abs(y1-y2));for(let l=0;l<=n;l++){rect(x1+(x2-x1)*l/n,y1+(y2-y1)*l/n,1,h,col)}}
 function sparkle(x,y,big){let n=big?2:1;rect(x-n,y,n*2+1,1,'#ffd994');rect(x,y-n,1,n*2+1,'#ffe7ba');rect(x,y,1,1,'#fffbea')}
 rect(0,0,W,H,grad(0,0,0,horizon,[[0,'#0e1631'],[.24,'#233678'],[.46,'#4c4c99'],[.63,'#965ca5'],[.75,'#e97c91'],[.89,'#ffae76'],[1,'#ffda8f']]));
 glow(T-49,Y-11,85,'#ffaf6275');
 for(let n=0;n<W*.32;n++){
   let x=int(W),y=int(Y*.67);rect(x,y,1,1,pick(['#ffedd2bf','#ffffff40','#aaaaed91','#efd5bb66']))
 }
 for(const [x,y,n] of [[.09,.21,0],[.22,.13,0],[.37,.3,1],[.47,.13,0],[.54,.38,0],[.635,.14,1],[.749,.31,0],[.95,.23,0],[.88,.45,1],[.505,.51,1]])sparkle(Math.round(W*x),Math.round(y*Y),n);
 const moon=Math.round(W*(small ? .88 : .87)),my=small ? Y-96 : 29;
 glow(moon,my,34,'#ffcb8a4d');
 for(let x=-11;x<=11;x++)for(let y=-11;y<=11;y++)if(x*x+y*y<=109&&(x-4)**2+(y+4)**2>103)rect(moon+x,my+y,1,1,y>=6?'#ffd586':'#fff1be');
 // Lit edges of clouds at dusk
 function cloud(x,y,w,pal){
   for(let a=0;a<8;a++){
     let start=int(w*.85),len=4+int(w*.39),height=Math.ceil((1-Math.abs(start/w-.39))*w*(.03+rnd()*.15));
     for(let j=0;j<height;j+=2)rect(x+start+j,y-j,len-j*1.3+4,2,pal[0]);
     rect(x+start-1,y+2,len+3,1,pal[1])
   }
   for(let a=0;a<11;a++)rect(x+int(w*1.5)-8,y+2+int(6),int(w/3)+2,1,pal[int(2)])
 }
 const skyHigh=['#44488e','#605399'],skyPink=['#b767a2','#f38d9e'],skyLow=['#f18490','#ffb280'];
 cloud(T+30,Y-74,47,skyHigh);cloud(T-134,Y-77,31,skyHigh);cloud(T-47,Y-58,28,skyPink);
 cloud(T+23,Y-48,58,skyPink);cloud(T-200,Y-47,64,skyPink);cloud(T-105,Y-35,32,skyLow);
 cloud(T+43,Y-31,37,skyLow);cloud(T-68,Y-28,38,skyLow);
 for(let layer=0;layer<3;layer++){
   let peaks=[],base=Y-[28,18,12][layer];
   for(let i=0;i<=W+22;i+=17)peaks.push(int(20));
   for(let x=0;x<W;x++){
     let i=Math.floor(x/17),f=x/17-i;
     let yy=base-(peaks[i]*(1-f)+f*peaks[i+1])*.79+Math.sin(x*.21)*2+int(2);
     rect(x,yy,1,Y-yy,['#a55d92','#734f91','#474384'][layer]);
   }
 }
 // Distant dormitories
 for(let x=0;x<W;x+=8+int(7)){
   let h=11+int(16),w=6+int(11);
   rect(x,Y-h,w,h,'#494077');rect(x,Y-h,w,1,'#b77894');rect(x+2,Y-h-2,4,2,'#5b487b');
   for(let j=0;j<w-3;j+=3)for(let k=2;k<h;k+=3)if(rnd()>.3)rect(x+j+1,Y-h+k,1,1,pick(['#ffb27e','#e58996','#8572bc']))
 }
 function crown(x,y,r,pal){
   for(let k=0;k<9;k++){
     let u=x+(rnd()-.5)*r*1.6,v=y+(rnd()-.5)*r;
     disc(u,v,Math.ceil(r*(.3+rnd()*.44)),pal[0])
   }
   for(let k=0;k<10;k++)disc(x+(rnd()-.5)*r*1.8,y+rnd()*r,Math.ceil(r*(.38+rnd()*.45)),pal[1]);
   for(let k=0;k<r*3;k++)rect(x+int(2*r)-r,y-int(r*1.1)+int(r),int(3)+1,1,pal[2])
 }
 const far=['#323369','#27285b','#533d79'],mid=['#1a2254','#111939','#312b60'],near=['#101934','#0a1021','#1c2450'];
 for(let x=0;x<W;x+=9+int(5))crown(x,Y-10-int(6),7,far);
 function block(x,y,w,rows){
   let h=Y-y;
   rect(x,y,w,h,'#412d56');rect(x,y,w,2,'#8e5469');
   rect(x+1,y+2,w*.15,h-2,'#261f4a');
   for(let k=0;k<5;k++){rect(x-2+k*2,y-k,w+4-k*4,1,['#241c49','#673457','#a44d66','#c26070','#ff987e'][k])}
   for(let j=0;j<rows;j++){
     let a=y+4+j*6;
     rect(x,a-1,w,1,'#754564');rect(x,a+3,w,1,'#211e47');
     for(let l=x+2;l<x+w-3;l+=5){
       let bright=pick(['#ffca74','#ffc16b','#ff9661','#c8787f','#181f45','#1f2046']);
       rect(l,a,3,3,bright);rect(l+1,a,1,3,'#553254a3');rect(l,a+2,3,1,'#6c3b6240')
     }
   }
   for(let k=x;k<x+w;k+=20){rect(k,y+1,1,h-1,'#a66270');rect(k+1,y+1,1,h-1,'#231a3f')}
 }
 block(T-118,Y-18,41,2);block(T+54,Y-29,54,4);block(T-62,Y-24,60,3);block(T+9,Y-21,49,3);
 function tower(x,y){
   rect(x-11,y+12,23,Y-y-12,'#211d45');
   rect(x-9,y+13,18,Y-y-13,'#955064');rect(x-4,y+11,10,Y-y-11,'#553258');
   rect(x+6,y+11,4,Y-y-11,'#35224b');rect(x-10,y+11,2,Y-y-11,'#ff9563');
   for(let i=0;i<5;i++){
     let k=y+37+6*i;
     rect(x-7,k,3,4,'#ffbe66');rect(x-6,k,1,4,'#bb6562');
     rect(x-2,k,4,4,'#ef8155');rect(x-1,k,2,4,'#492542');
     rect(x+6,k,2,4,'#2d234d');
     rect(x-11,k-2,22,1,'#ea8268');rect(x-11,k-1,22,1,'#2b2244')
   }
   // Octagonal clock face, bell and cap
   rect(x-11,y+15,22,18,'#a25058');rect(x-9,y+16,17,17,'#5a3051');
   rect(x-11,y+16,2,16,'#ffb265');rect(x+8,y+16,2,16,'#392244');
   glow(x,y+24,14,'#ff974d88');disc(x,y+24,7,'#281d39');disc(x,y+24,6,'#ffd079');disc(x,y+24,5,'#ffedac');
   for(let k=0;k<12;k++){let a=k*Math.PI/6;rect(x+5.3*Math.sin(a),y+24+5.3*Math.cos(a),1,1,'#9c5d4c')}
   ridge(x-2,y+22,x,y+24,'#352039');ridge(x,y+24,x+3,y+21,'#352039');
   rect(x-9,y+3,18,10,'#ffa759');rect(x-7,y+4,14,8,'#ffd479');
   for(let k of [-10,-6,5,9]){rect(x+k,y+3,2,10,'#442245');rect(x+k,y+3,1,10,'#bb5756')}
   rect(x-1,y+5,3,4,'#7b3541');rect(x-2,y+8,5,2,'#673142');rect(x,y+10,1,1,'#4a2045');
   for(let k of [y+13,y+33,y+2]){rect(x-12,k,25,2,'#2d2145');rect(x-13,k-1,27,1,'#ff9761')}
   for(let i=0;i<6;i++){
     rect(x-12+i*2,y-i,25-i*4,1,'#30204d');rect(x-12+i*2,y-i,8-i,1,'#874063')
   }
   rect(x,y-10,1,6,'#35224a');rect(x,y-10,1,1,'#ffd575')
 }
 tower(T,Y-70);
 for(let x=2;x<W;x+=7+int(6)){let r=4+int(6);crown(x,Y-3-int(4),r,mid)}
 for(let x of [T-70,T+44,T+86,T-144])crown(x,Y-13,11,mid);
 rect(0,Y-4,W,5,'#161936');rect(0,Y-4,W,1,'#87506b');
 for(let x=T-182;x<W;x+=12+int(8)){
   rect(x,Y-9,1,6,'#151437');glow(x,Y-9,5,'#ff934a98');rect(x,Y-9,2,2,'#ffcd7c');rect(x,Y-9,1,1,'#ffffdb')
 }
 // Rippled reflections
 const reflection=c.getImageData(0,Y-39,W,39);
 rect(0,Y,W,39,grad(0,Y,0,H,[[0,'#443975'],[.64,'#1a2350'],[1,'#111932']]));
 for(let j=0;j<39;j++){
   let offset=int(4+j/4)-2-j/8;
   for(let x=0;x<W;x+=1+int(8)){
     let k=4*((38-j)*W+x),d=reflection.data;
     rect(x+offset,Y+j,1+int(7),1,'rgba('+d[k]+','+d[k+1]+','+d[k+2]+','+(.29+rnd()*.48)+')')
   }
 }
 for(let i=0;i<380;i++){
   let j=int(38);
   rect(int(W),Y+j,1+int(10),1,pick(['#a87bb654','#7a6aa653','#101837bf','#171a41b3','#141936b0']))
 }
 for(let i=0;i<52;i++){let j=int(35);rect(T+int(21)-11,Y+j,2+int(6),1,rnd()<.5?'#f599647a':'#ffd07958')}
 for(let x=W;x>=W*.857;x-=10)crown(x,H-2-int(10),9+Math.floor(0.31*(x-W*.857)),near);
 for(let x=-5;x<W*.46;x+=12)crown(x,H-6-int(14),14,near);
 for(let i=0;i<25;i++)rect(W-int(W*.09),H-int(23),1,1,pick(['#f3ac5e','#8d624d','#625780']));
 if(small)rect(0,0,W,H,grad(0,0,0,Y,[[0,'#0c1226'],[.48,'#101735e8'],[.71,'#15193732'],[1,'#15193700']]));
 else rect(0,0,W,H,grad(0,0,W,0,[[0,'#0c1226f7'],[.23,'#0e142cfa'],[.36,'#101839eb'],[.48,'#181e4985'],[.61,'#1c194500']]));
 rect(0,0,W,H,grad(0,0,0,H,[[0,'#0c12268c'],[.35,'#0c122600'],[.83,'#0d122100'],[1,'#0c1120bf']]));
}
new ResizeObserver(paint).observe(canvas);
paint();
})();
