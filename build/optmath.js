/* optmath.js — 연습실 계산 모듈 (외부 라이브러리 없음, 페이지와 검산 스크립트가 함께 쓴다)
   ① 미분 네 뜻 예시 곡선 f(x) = x³ − 3x + 3
   ② 지형 세 개와 세 걸음법(바닐라 SGD · 모멘텀 SGD · Adam) */
var OM=(function(){
'use strict';
/* ── 1차원 예시 곡선 ── */
var C={f:function(x){return x*x*x-3*x+3;},d:function(x){return 3*x*x-3;}};
/* 1차원 경사하강: x ← x − η f'(x). 발산하면 멈춘다 */
function gd1(x0,eta,n){var x=x0,P=[[x,C.f(x)]];for(var i=0;i<n;i++){x=x-eta*C.d(x);if(!isFinite(x)||Math.abs(x)>6){P.push([x,C.f(x)]);break;}P.push([x,C.f(x)]);}return P;}

/* ── 지형 ── f(x,y)와 기울기 g, 도착점 m, 출발점 s */
var TER={
  valley:{name:'휘어진 골짜기',A:8,B:0.4,c:0.3,xg:2.5},
  bowl:{name:'둥근 그릇'},
  ravine:{name:'곧고 좁은 골짜기'}};
(function(){var V=TER.valley;V.m=[V.xg,V.c*V.xg*V.xg];V.s=[-2.5,V.c*6.25+0.15];
  V.f=function(x,y){var r=y-V.c*x*x;return 0.5*V.A*r*r+0.5*V.B*(x-V.xg)*(x-V.xg);};
  V.g=function(x,y){var r=y-V.c*x*x;return [-2*V.c*x*V.A*r+V.B*(x-V.xg),V.A*r];};
  V.floor=function(x){return V.c*x*x;};
  var Bw=TER.bowl;Bw.m=V.m;Bw.s=V.s;
  Bw.f=function(x,y){var dx=x-Bw.m[0],dy=y-Bw.m[1];return 0.5*(dx*dx+dy*dy);};
  Bw.g=function(x,y){return [x-Bw.m[0],y-Bw.m[1]];};
  var R=TER.ravine;R.m=V.m;R.s=V.s;R.A=8;R.B=0.08;
  R.f=function(x,y){var dx=x-R.m[0],dy=y-R.m[1];return 0.5*R.B*dx*dx+0.5*R.A*dy*dy;};
  R.g=function(x,y){return [R.B*(x-R.m[0]),R.A*(y-R.m[1])];};})();

var TOL=0.1,NMAX=800;
/* 걸음법 하나로 달리기. p={eta,beta,lam} (Adam·AdamW는 β₁ 0.9, β₂ 0.999, RMSprop은 ρ 0.9 고정)
   opt: 'sgd' 바닐라 · 'mom' 모멘텀 · 'adagrad' · 'rmsprop' · 'adam' · 'adamw'
   돌려주는 값: {path:[[x,y]...], steps: 도착한 걸음 수 또는 null, out: 튕겨 나갔으면 true} */
function race(T,opt,p,n){n=n||NMAX;var x=T.s[0],y=T.s[1],vx=0,vy=0,mx=0,my=0,sx=0,sy=0,Gx=0,Gy=0,P=[[x,y]],steps=null,out=false;
  var EPS=1e-8;
  for(var t=1;t<=n;t++){var g=T.g(x,y),gx=g[0],gy=g[1];
    if(opt==='sgd'){x-=p.eta*gx;y-=p.eta*gy;}
    else if(opt==='mom'){vx=p.beta*vx+gx;vy=p.beta*vy+gy;x-=p.eta*vx;y-=p.eta*vy;}
    else if(opt==='adagrad'){/* 기울기 제곱을 그냥 쌓는다 → 보폭이 줄기만 한다 */
      Gx+=gx*gx;Gy+=gy*gy;x-=p.eta*gx/(Math.sqrt(Gx)+EPS);y-=p.eta*gy/(Math.sqrt(Gy)+EPS);}
    else if(opt==='rmsprop'){/* 최근 것에 무게를 둔 평균 → 보폭이 다시 커질 수도 있다 */
      sx=0.9*sx+0.1*gx*gx;sy=0.9*sy+0.1*gy*gy;x-=p.eta*gx/(Math.sqrt(sx)+EPS);y-=p.eta*gy/(Math.sqrt(sy)+EPS);}
    else{/* adam · adamw */
      mx=0.9*mx+0.1*gx;my=0.9*my+0.1*gy;sx=0.999*sx+0.001*gx*gx;sy=0.999*sy+0.001*gy*gy;
      var c1=1-Math.pow(0.9,t),c2=1-Math.pow(0.999,t),lam=(opt==='adamw')?(p.lam||0):0;
      x-=p.eta*((mx/c1)/(Math.sqrt(sx/c2)+EPS)+lam*x);y-=p.eta*((my/c1)/(Math.sqrt(sy/c2)+EPS)+lam*y);}
    if(!isFinite(x)||!isFinite(y)||Math.abs(x)>9||Math.abs(y)>9){out=true;break;}
    P.push([x,y]);
    if(Math.hypot(x-T.m[0],y-T.m[1])<TOL){steps=t;break;}}
  return {path:P,steps:steps,out:out};}
/* 세 식구의 기본 설정: X1·X2는 같은 보폭 η, X2는 관성 β, X3(Adam)은 자기 보폭 */
var DEF={eta:0.06,beta:0.7,etaA:0.15};
function all(T,s){s=s||DEF;return {x1:race(T,'sgd',{eta:s.eta}),x2:race(T,'mom',{eta:s.eta,beta:s.beta}),x3:race(T,'adam',{eta:s.etaA})};}
function rank(R){var k=['x1','x2','x3'].filter(function(q){return R[q].steps;}).sort(function(a,b){return R[a].steps-R[b].steps;});return k;}

/* ── 여섯 걸음법 ── 족보 구간에서 쓴다. 걸음법마다 자기 보폭을 쓰므로 공정한 달리기 시합은 아니다 */
var SIX=[
  {k:'sgd',   name:'바닐라 SGD', eta:0.06, extra:'—'},
  {k:'mom',   name:'모멘텀',     eta:0.06, beta:0.7, extra:'β 0.7'},
  {k:'adagrad',name:'AdaGrad',  eta:1.5,  extra:'—'},
  {k:'rmsprop',name:'RMSprop',  eta:0.05, extra:'ρ 0.9'},
  {k:'adam',  name:'Adam',      eta:0.15, extra:'β₁ 0.9 · β₂ 0.999'},
  {k:'adamw', name:'AdamW',     eta:0.15, lam:0.01, extra:'λ 0.01'}];
function six(T){var o={};SIX.forEach(function(s){o[s.k]=race(T,s.k,{eta:s.eta,beta:s.beta,lam:s.lam});});return o;}
function rank6(R){return SIX.map(function(s){return s.k;}).filter(function(q){return R[q].steps;})
  .sort(function(a,b){return R[a].steps-R[b].steps;});}

/* ── 드문 입력 ── 가중치 둘: 0번은 매 걸음 나오고 기울기가 크다(c 10), 1번은 50걸음마다 나오고 기울기가 작다(c 1).
   손실은 가중치마다 ½·c·(w − 1)², 목표는 둘 다 1. 보폭 하나를 모두에게 똑같이 쓰면
   자주 나오는 쪽이 튕기지 않도록 보폭을 작게 잡아야 하고, 그러면 드문 쪽이 느리게 배운다. */
var SP={c:[10,1],every:[1,50],N:300};
function sparse(opt,eta,N){N=N||SP.N;var w=[0,0],G=[0,0],s=[0,0],EPS=1e-8,snap=[];
  for(var t=1;t<=N;t++){for(var j=0;j<2;j++){ if(t%SP.every[j]!==0)continue;
      var g=SP.c[j]*(w[j]-1);
      if(opt==='sgd'){w[j]-=eta*g;}
      else if(opt==='adagrad'){G[j]+=g*g;w[j]-=eta*g/(Math.sqrt(G[j])+EPS);}
      else{s[j]=0.9*s[j]+0.1*g*g;w[j]-=eta*g/(Math.sqrt(s[j])+EPS);}}
    snap.push({t:t,w:[w[0],w[1]],step:[eta/(Math.sqrt(G[0])+EPS),eta/(Math.sqrt(G[1])+EPS)],G:[G[0],G[1]]});}
  return {w:w,snap:snap,blown:!isFinite(w[0])||Math.abs(w[0])>5};}

return {C:C,gd1:gd1,TER:TER,race:race,all:all,rank:rank,DEF:DEF,TOL:TOL,NMAX:NMAX,
  SIX:SIX,six:six,rank6:rank6,SP:SP,sparse:sparse};
})();
if(typeof module!=='undefined')module.exports=OM;
