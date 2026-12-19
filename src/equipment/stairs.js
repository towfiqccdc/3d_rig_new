const railHalf=.7;
const accessFlights=siteLayout.stairs;
for(const [x,z,dir] of accessFlights){
 const yMid=(FH+.2)/2,dz=d=>z+dir*d;
 const pt=(side,d,y)=>V(x+railHalf*side,y,dz(d));
 B(F,1.48,.14,1.6,subSteel,x,yMid-.07,dz(6.05)).userData.flight=true;
 for(const s of [-1,1]){
 for(const d of [5.34,6.76])B(F,.13,yMid-.34,.13,subDark,x+s*.69,.2+(yMid-.34)/2,dz(d));
 for(const h of [.55,1.04])strut(pt(s,5.25,yMid+h),pt(s,6.85,yMid+h),.032,rl,F);
 strut(pt(s,5.34,.35),pt(s,6.76,yMid-.17),.047,subDark,F);
 }
 for(let j=0;j<2;j++){
 const start=j*6.85,y=FH-j*(FH-.2)/2,rise=(FH-.2)/44;
 for(let i=1;i<22;i++){
 const pos=dz(start+(i-.5)*.25);
 B(F,1.4,.063,.25,0x737e89,x,y-rise*i-.0315,pos,.5).userData.flight=true;
 if(i===1||i===21)B(F,1.37,.005,.043,rl,x,y-rise*i+.002,pos+dir*.096).raycast=()=>{};
 }
 for(const s of [-1,1]){
 const p=(t,h)=>pt(s,start+t*5.25,y-22*rise*t+h);
 for(const h of [-.21,.55,1.04])strut(p(0,h),p(1,h),h<0?.091:.032,h<0?subDark:rl,F);
 for(let k=0;k<=5;k++)strut(p(k/5,-.21),p(k/5,1.04),.035,rl,F);
 }
 }
}
