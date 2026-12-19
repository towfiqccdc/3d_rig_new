// ===================== CRANE DANGER ZONE WARNING (3-3-3 rule) =====================
window.CRZ=(()=>{const S=WK.S,D=window.CRZ_DATA;let armed=true,last=0,card=null;
const mk=()=>{const c=document.createElement('canvas');c.width=1300;c.height=640;const q=c.getContext('2d');
 q.fillStyle='#fff7ed';q.fillRect(0,0,1300,640);q.fillStyle='#dc2626';q.fillRect(0,0,1300,96);q.fillStyle='#fff';q.font='bold 54px Arial';q.textAlign='center';q.fillText('CAUTION: SUSPENDED LOAD',650,68);q.save();q.translate(250,0);
 // pictogram: hook, chains, load, two tag lines held by two crew
 q.strokeStyle='#16191d';q.fillStyle='#16191d';q.lineWidth=6;q.beginPath();q.moveTo(790,110);q.lineTo(790,170);q.stroke();
 q.fillStyle='#f2b705';q.fillRect(770,170,40,34);q.fillStyle='#16191d';q.lineWidth=4;
 q.beginPath();q.moveTo(790,204);q.lineTo(715,300);q.moveTo(790,204);q.lineTo(865,300);q.stroke();
 q.fillStyle='#9ca3af';q.fillRect(700,300,180,110);q.strokeRect(700,300,180,110);
 q.strokeStyle='#dc2626';q.lineWidth=6;q.setLineDash([14,10]);q.beginPath();q.moveTo(790,420);q.lineTo(790,560);q.stroke();q.setLineDash([]);
 q.lineWidth=8;q.beginPath();q.moveTo(745,455);q.lineTo(835,545);q.moveTo(835,455);q.lineTo(745,545);q.stroke();
 const man=(x,c)=>{q.fillStyle=c;q.beginPath();q.arc(x,470,18,0,7);q.fill();q.fillRect(x-16,490,32,60);q.fillRect(x-14,550,10,40);q.fillRect(x+4,550,10,40);q.fillStyle='#f2b705';q.fillRect(x-20,452,40,10)};
 man(600,'#1e3a5f');man(980,'#1e3a5f');
 q.strokeStyle='#1f9d55';q.lineWidth=4;q.beginPath();q.moveTo(700,400);q.lineTo(612,500);q.moveTo(880,400);q.lineTo(968,500);q.stroke();
 q.fillStyle='#1f9d55';q.font='bold 24px Arial';q.textAlign='center';q.fillText('TAG LINE',630,445);q.fillText('TAG LINE',950,445);q.restore();
 q.textAlign='left';q.fillStyle='#16191d';q.font='bold 36px Arial';
 const L=['Never stand or walk under a suspended load.','Stay out of the crane swing radius and the','red tape area.','Follow the approved lifting plan.','Keep clear of pinch points.','Take signals from the trained signalman only.','Keep in view of the operator.','Wait for the "ALL CLEAR" before you move in.'];
 const y0=150;[0,1,2,3,4,5,6,7].forEach(k=>{q.font=(k==2||k==4||k==6)?'34px Arial':'bold 36px Arial';q.fillStyle=(k==3||k==4)?'#166534':'#16191d';q.fillText(L[k],40,y0+k*52+(k>=3?14:0))});
 return c};
const sg={title:'Crane exclusion zone • Leave the marked area',sub:'Be cautious of suspended loads. Use tag lines. Leave the red tape area now.'};
const step=dt=>{if(!D||!S.on)return;const d=Math.hypot(S.x-D.x,S.z-D.z),inside=d<D.r-.3&&S.y<3.5;if(!inside){if(d>D.r+1.5)armed=true;return}
 if(S.pop||S.scr||S.slide)return;const now=performance.now();
 if(armed){armed=false;last=now;sg.tex={image:card||(card=mk())};POP.openImage(sg)}
 else if(now-last>7000){last=now;window.__toast('Crane danger zone: leave the marked area.')}};
return{step}})();
