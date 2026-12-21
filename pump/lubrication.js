Triplex.lubrication=k=>{
 const {part,site,box,cyl,line,ring,flow,shell,group}=k;
 const oil=part('oil','Lubrication circuit','Services','Sump to bearings and guides','The pump circulates filtered oil to the gear and crosshead bearings. Oil drains to the sump. Splash also distributes oil inside the case.',[0,-.49,.48]);
 box(oil,'dark',-1.65,.54,0,1.96,.38,2.46);
 cyl(oil,'iron',-.91,.615,1.307,.175,.207,'z');
 cyl(oil,'gold',-.91,.615,1.423,.114,.064,'z');
 cyl(oil,'steel',-.39,.615,1.33,.132,.534);
 cyl(oil,'black',-.39,.886,1.33,.139,.066);
 cyl(oil,'oil',-1.62,.563,1.25,.093,.083,'z');ring(oil,'steel',-1.62,.563,1.293,.105,.02);
 const feed=[[-1.38,.582,1.315],[-.91,.61,1.315],[-.39,.61,1.315],[-.39,.87,1.315],[.53,.87,1.315],[.53,1.84,1.315],[.53,1.84,-1.043],[-1.7,1.84,-1.043],[-1.7,1.44,-1.043]];
 const drain=[[-1.7,1.39,-1.043],[-1.7,.62,-1.043],[-1.38,.582,1.315]];
 const tubes=shell(group(oil),'oil');
 line(tubes,'gold',feed,.033);line(tubes,'iron',drain,.038);
 flow(oil,feed,'oil',.046);flow(oil,drain,'oil',.046);
 for(const z of k.lanes){
  const spur=[[.53,1.84,z],[-.23,1.84,z],[-.23,1.69,z]];
  line(tubes,'gold',spur,.022);flow(oil,spur,'oil',.03);
 }
 const spray=part('spray','Liner spray','Services','At the back of each liner','A separate coolant supply washes and cools the liners. It is independent of the power-end oil system.',[.4,-.28,-.2]);
 box(spray,'blue',1.09,.533,0,1.02,.38,1.92);
 cyl(spray,'iron',1.17,.623,1.034,.145,.235,'z');
 line(spray,'blue',[[1.17,.62,1.15],[.718,.62,1.15],[.718,1.058,1.15],[.718,1.058,-.9]],.032);
 if(!site)for(const z of k.lanes)line(spray,'steel',[[.718,1.058,z],[.804,1.232,z]],.025);
};
