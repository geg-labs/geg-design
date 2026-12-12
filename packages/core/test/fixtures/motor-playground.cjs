// Cópia literal do motor de cor do playground HTML (labs/exploracao-2026-12.html). Usada só para testar paridade.
const lin=c=>c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4;
const gam=c=>c<=0.0031308?12.92*c:1.055*c**(1/2.4)-0.055;
const hx=h=>{h=h.replace('#','');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255)};
const toHex=rgb=>'#'+rgb.map(c=>Math.round(Math.min(1,Math.max(0,c))*255).toString(16).padStart(2,'0')).join('').toUpperCase();
function toOk(hex){const[r,g,b]=hx(hex).map(lin);
  const l=Math.cbrt(0.4122214708*r+0.5363325363*g+0.0514459929*b),m=Math.cbrt(0.2119034982*r+0.6806995451*g+0.1073969566*b),s=Math.cbrt(0.0883024619*r+0.2817188376*g+0.6299787005*b);
  const L=0.2104542553*l+0.793617785*m-0.0040720468*s,A=1.9779984951*l-2.428592205*m+0.4505937099*s,B=0.0259040371*l+0.7827717662*m-0.808675766*s;
  return[L,Math.hypot(A,B),(Math.atan2(B,A)*180/Math.PI+360)%360]}
function okRgb(L,C,h){const a=C*Math.cos(h*Math.PI/180),b=C*Math.sin(h*Math.PI/180);
  const l=(L+0.3963377774*a+0.2158037573*b)**3,m=(L-0.1055613458*a-0.0638541728*b)**3,s=(L-0.0894841775*a-1.291485548*b)**3;
  return[4.0767416621*l-3.3077115913*m+0.2309699292*s,-1.2684380046*l+2.6097574011*m-0.3413193965*s,-0.0041960863*l-0.7034186147*m+1.707614701*s]}
function ok(L,C,h){let rgb=okRgb(L,C,h);for(let i=0;i<60&&rgb.some(c=>c<-1e-4||c>1+1e-4);i++){C*=0.95;rgb=okRgb(L,C,h)}return toHex(rgb.map(gam))}
const lum=hex=>{const[r,g,b]=hx(hex).map(lin);return 0.2126*r+0.7152*g+0.0722*b};
const cr=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)};
const mix=(a,b,t)=>{const A=hx(a),B=hx(b);return toHex(A.map((v,i)=>v+(B[i]-v)*t))};
const rgba=(f)=>{const[r,g,b]=hx(f[0]).map(v=>Math.round(v*255));return`rgb(${r} ${g} ${b} / ${f[1]})`};
const isHex=v=>/^#[0-9A-Fa-f]{6}$/.test(v);
const N=21;
const gradMin=(a,b,ink,fill)=>{let m=99;for(let k=0;k<N;k++){let bg=mix(a,b,k/(N-1));if(fill)bg=mix(bg,fill[0],fill[1]);m=Math.min(m,cr(ink,bg))}return m};

const STEPS=[50,100,200,300,400,500,600,700,800,900,950];
const LS=[.975,.945,.895,.83,.75,.67,.585,.505,.425,.345,.27];
const CF=[.12,.25,.5,.75,.92,1,1,.92,.8,.65,.5];
function ramp(hex){const[L,C,h]=toOk(hex);const c=Math.max(C,.03);
  const R=LS.map((l,i)=>ok(l,c*CF[i],h));let bi=0;LS.forEach((l,i)=>{if(Math.abs(l-L)<Math.abs(LS[bi]-L))bi=i});R[bi]=hex.toUpperCase();return{R,bi,h}}
const near=(R,hex)=>{const L=toOk(hex)[0];let k=0;R.forEach((c,i)=>{if(Math.abs(toOk(c)[0]-L)<Math.abs(toOk(R[k])[0]-L))k=i});return k};
const FUN={sucesso:[145,.15],aviso:[70,.15],info:[250,.14]};
function neutros(h,t,modo){const c=modo==='fixos'?.004:.012,hh=modo==='fixos'?260:h,n=(L,k=c)=>ok(L,k,hh);
  return t==='claro'
    ?{fundo:n(.968),superficie:'#FFFFFF','superficie-2':n(.975),texto:n(.21,c*1.6),'texto-2':n(.5,c*1.6),contorno:n(.915),'contorno-forte':n(.82),'borda-controle':n(.58,c*1.4),'neutro-tonal':n(.945),esqueleto:n(.925),trilho:n(.915),'interruptor-off':n(.82)}
    :{fundo:n(.16),superficie:n(.205),'superficie-2':n(.235),texto:n(.94),'texto-2':n(.72,c*1.6),contorno:n(.285),'contorno-forte':n(.42),'borda-controle':n(.62,c*1.4),'neutro-tonal':n(.28),esqueleto:n(.265),trilho:n(.285),'interruptor-off':n(.42)}}
function funcionais(t){const o={};
  for(const[k,[h,C]]of Object.entries(FUN)){o[k]=t==='claro'?ok(.5,C,h):ok(.8,C*.8,h);o[k+'-suave']=t==='claro'?ok(.965,.03,h):ok(.28,.05,h);o['sobre-'+k+'-suave']=t==='claro'?ok(.42,C*.9,h):ok(.87,C*.6,h)}
  return Object.assign(o,t==='claro'?{erro:'#C62A1E','erro-suave':'#FDECEA','sobre-erro':'#FFFFFF','sobre-erro-suave':'#B3261E'}:{erro:'#FF7A6E','erro-suave':'#3A1C1A','sobre-erro':'#2A0906','sobre-erro-suave':'#FF8A7E'})}
function header(R,bi,t){
  const W='#FFFFFF',D=mix(R[10],'#000000',.55),cands=[];
  const range=t==='claro'?[1,2,3,4,5,6,7,8]:[5,6,7,8],target=t==='claro'?bi-.5:7.5;
  for(const i of range)for(const sp of[1,2]){const a=R[i],b=R[Math.min(i+sp,10)],ctr=i+sp/2;
    for(const ink of[W,D]){const fills=ink===W?[['#FFFFFF',.16],['#000000',.14],['#000000',.22]]:[['#FFFFFF',.3],['#FFFFFF',.5]];
      if(gradMin(a,b,ink)<4.5)continue;const f=fills.find(f=>gradMin(a,b,ink,f)>=4.5);if(!f)continue;
      cands.push({a,b,ink,f,score:Math.abs(ctr-target)+(ink===W?0:.25)+(sp===1?.3:0)})}}
  cands.sort((x,y)=>x.score-y.score);const c=cands[0]||{a:R[7],b:R[9],ink:W,f:['#000000',.25]};
  const W8=cr(R[8],W)>=4.5?R[8]:R[9];
  return{'cabecalho-inicio':c.a,'cabecalho-fim':c.b,'sobre-cabecalho':c.ink,'cabecalho-chip-tonal':rgba(c.f),'cabecalho-chip-borda':c.ink===W?'rgb(255 255 255 / .35)':'rgb(0 0 0 / .22)','cabecalho-chip-fundo':c.ink===W?W:c.ink,'cabecalho-chip-texto':c.ink===W?W8:R[1]}}
function build(hex,neu,ov){
  const{R,bi,h}=ramp(hex);
  let pl=bi;while(pl<10&&cr(R[pl],'#FFFFFF')<4.5)pl++;
  const pd=bi>=3&&bi<=5?bi:4;const sd=cr(R[pd],R[10])>=4.5?R[10]:'#000000';
  const claro={...neutros(h,'claro',neu),primaria:R[pl],'sobre-primaria':'#FFFFFF','primaria-suave':R[1],'sobre-primaria-suave':cr(R[8],R[1])>=4.5?R[8]:R[9],'primaria-sutil':R[0],'bolinha-ligada':'#FFFFFF',...funcionais('claro'),...header(R,bi,'claro'),'icone-inicio':R[Math.max(bi-1,3)],'icone-fim':R[Math.min(bi+2,9)],'sombra-superficie':'0 1px 2px rgb(20 24 22 / .06), 0 4px 12px -4px rgb(20 24 22 / .14)','borda-superficie':'1px solid transparent','sombra-menu':'0 10px 28px rgb(0 0 0 / .18)',veu:'rgb(0 0 0 / .4)'};
  const escuro={...neutros(h,'escuro',neu),primaria:R[pd],'sobre-primaria':sd,'primaria-suave':R[9],'sobre-primaria-suave':R[2],'primaria-sutil':mix(R[10],R[9],.35),'primaria-texto':R[3],'bolinha-ligada':sd,...funcionais('escuro'),...header(R,bi,'escuro'),'icone-inicio':R[Math.max(bi-1,3)],'icone-fim':R[Math.min(bi+2,9)],'sombra-superficie':'none','borda-superficie':'1px solid rgb(255 255 255 / .07)','sombra-menu':'0 10px 28px rgb(0 0 0 / .5)',veu:'rgb(0 0 0 / .55)'};
  const gen={claro:{...claro},escuro:{...escuro}};
  Object.assign(claro,ov?.claro||{});Object.assign(escuro,ov?.escuro||{});
  for(const[t,x]of[['claro',claro],['escuro',escuro]]){const o=ov?.[t]||{},i=near(R,x.primaria);
    if(!o['primaria-hover'])x['primaria-hover']=t==='claro'?R[Math.min(i+1,10)]:R[Math.max(i-1,0)];
    if(!o['primaria-pressionada'])x['primaria-pressionada']=t==='claro'?R[Math.min(i+2,10)]:R[Math.max(i-2,0)];
    if(!o['primaria-texto'])x['primaria-texto']=t==='claro'?x.primaria:(gen.escuro['primaria-texto']);
    if(!o.foco)x.foco=x.primaria}
  return{hex:hex.toUpperCase(),R,bi,claro,escuro}}
module.exports={build,cr,toOk};
