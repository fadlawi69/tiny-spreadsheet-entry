import{readFileSync as R,writeFileSync as W,mkdirSync as M}from"node:fs";
const{MAKEFUN_INPUT_DIR:IN="/input",MAKEFUN_OUTPUT_DIR:OU="/output"}=process.env;
const DV="\0#DIV/0!",VE="\0#VALUE!",RE="\0#REF!",NM="\0#NAME?",NA="\0#N/A",NU="\0#NUM!",CI="\0#CIRC!",iE=v=>v&&v[0]==="\0";
function tN(v){if(typeof v!="string")return v===+v?v:v?1:0;if(iE(v))throw v;let m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);if(!m)throw VE;return m[2]?+m[1]/100:+m[1]}
function tT(v){if(iE(v))throw v;if(typeof v=="string")return v;if(v===null)return"";if(typeof v=="boolean")return v?"TRUE":"FALSE";return+v.toPrecision(15)+""}
function tB(v){if(typeof v!="string")return v===null?false:v===+v?v!==0:v;if(iE(v))throw v;let s=v.toLowerCase();if(s!="true"&&s!="false")throw VE;return s=="true";}
function cm(a,b){let k=x=>"nsb".indexOf((typeof x)[0]);if(typeof a!=typeof b)return k(a)-k(b);if(typeof a=="string"){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)}
function cp(a,o,b){if(iE(a))throw a;if(iE(b))throw b;a===null&&(a=typeof b=="number"?0:typeof b=="string"?"":false);b===null&&(b=typeof a=="number"?0:typeof a=="string"?"":false);let r=cm(a,b);return{"=":r==0,"<>":r!=0,"<":r<0,">":r>0,"<=":r<=0,">=":r>=0}[o]}
function ar(o,a,b){a=tN(a);b=tN(b);let r={"+":a+b,"-":a-b,"*":a*b,"/":b===0?DV:a/b,"^":a===0&&b===0?NU:a===0&&b<0?DV:Math.pow(a,b)}[o];if(!Number.isFinite(r))return iE(r)?r:NU;return r||0}
let S="",P=0,CR=[];
function pc(){while(S[P]===" ")P++;return S[P]}
function nm(){let m=/^\d+(\.\d+)?/.exec(S.slice(P));return P+=m[0].length,+m[0]}
function st(){let m=/^"((?:""|[^"])*)"/.exec(S.slice(P));P+=m[0].length;return m[1].replace(/""/g,'"')}
function tk(){let j=P;if(S[P]=="$")P++;while(S[P]&&/[A-Za-z0-9_$]/.test(S[P]))P++;return S.slice(j,P)}
function rf(t){let m=/^\$?([A-Za-z])\$?(\d+)$/.exec(t);return m?(+m[2]<<5)|(m[1].charCodeAt(0)&31):0}
function pR(){let c=pc();if(c>="0"&&c<="9")return nm();if(c=='"')return st();if(c=="("){P++;let x=pC();if(pc()==")")P++;return x}let t=tk(),u=t.toUpperCase(),r=rf(t),a=r>>5,b=r&31;if(pc()=="("){P++;let A=[];for(;pc()!=")";){A.push(pC());if(pc()!=",")break;P++}if(pc()==")")P++;let g=FD[u];if(!g)return NM;if(A.length<g[1]||A.length>g[2])return VE;return["c",g[0],u,A]}if(r){CR.push(r);if(pc()==":"){P++;let q=rf(tk()),d=q>>5,e=q&31;if(a>d)[a,d]=[d,a];if(b>e)[b,e]=[e,b];for(let i=a;i<=d;i++)for(let j=b;j<=e;j++)CR.push((i<<5)|j);return["R",a,b,d,e]}return["r",a,b,a,b]}return u=="TRUE"?true:u=="FALSE"?false:NM}
function pC(){let l=pB(0);for(;;){let j=(pc(),P);while("=<>".includes(S[P]))P++;if(P==j)break;let o=S.slice(j,P);l=[o,l,pB(0)]}return l}
function pB(d){let l=d==3?pU():pB(d+1);for(;;){let c=pc();if(!["&","+-","*/","^"][d].includes(c))break;P++;l=[c,l,d==3?pU():pB(d+1)]}return l}
function pU(){let c=pc();if(c=="-"||c=="+"){P++;return c=="-"?["~",pU()]:pU()}let x=pR();while(pc()=="%"){P++;x=["%",x]}return x}
function ev(n){if(!Array.isArray(n))return n;let t=n[0];if(t=="r")return cv((n[1]<<5)|n[2]);if(t=="R")return VE;if(t=="%")return tN(ev(n[1]))/100;if(t=="~")return -tN(ev(n[1]))||0;if(t=="c")return n[1](n[2],n[3]);let a=ev(n[1]);if(iE(a))throw a;let b=ev(n[2]);if(iE(b))throw b;if(t=="&")return tT(a)+tT(b);if("+-*/^".includes(t))return ar(t,a,b);return cp(a,t,b)}
let RA={},FA={},AS={},GF={},CY={},CA={};
function cv(id){if(FA[id]){if(id in CA)return CA[id];if(CY[id])return CA[id]=CI;try{return CA[id]=ev(AS[id])}catch(e){return CA[id]=iE(e)?e:VE}}return RA[id]===undefined?null:RA[id]}
function iR(a){return typeof a=="object"&&"rR".includes(a[0])}
function wk(a,f){if(a[0]=="r"){f(cv((a[1]<<5)|a[2]));return}for(let r=a[1];r<=a[3];r++)for(let c=a[2];c<=a[4];c++)f(cv((r<<5)|c))}
function gt(a){return Math.trunc(tN(ev(a)))}
function ag(f,A){let s=0,n=0,lo=1/0,hi=-1/0,ad=v=>{if(iE(v))throw v;if(v===+v){s+=v;n++;if(v<lo)lo=v;if(v>hi)hi=v}};for(const a of A)if(iR(a))wk(a,ad);else ad(tN(ev(a)));let r={SUM:s,AVERAGE:n?s/n:DV,MIN:n?lo:0,MAX:n?hi:0}[f];if(!Number.isFinite(r))return iE(r)?r:NU;return r||0}
function cn(x,A){let n=0;for(const a of A){if(iR(a))wk(a,v=>{if(v===+v)n++});else{let v;try{v=ev(a)}catch(e){continue}if(v===+v||typeof v=="boolean")n++;else if(typeof v=="string"){try{tN(v);n++}catch(e){}}}}return n}
function cc(x,A){let s="";for(const a of A){if(iR(a))wk(a,v=>{s+=tT(v)});else s+=tT(ev(a))}return s}
function fi(x,A){return tB(ev(A[0]))?ev(A[1]):A.length>2?ev(A[2]):false}
function vl(x,A){let v=ev(A[0]);if(iE(v))throw v;if(v===null)return NA;if(!iR(A[1]))return VE;let c=gt(A[2]);let ap=A.length>3?tB(ev(A[3]))?1:0:1;let d=A[1].slice(1);if(c<1)return VE;if(c>d[3]-d[1]+1)return RE;let p=mt(0,[A[0],["R",d[0],d[1],d[2],d[1]],ap]);return p===NA?NA:ix(0,[A[1],p,c])}
function ix(x,A){if(!iR(A[0]))return VE;let d=A[0].slice(1),h=d[2]-d[0]+1,w=d[3]-d[1]+1,rw=gt(A[1]),cl=A.length>2?gt(A[2]):1;if(A.length===2&&h===1&&w>1){cl=rw;rw=1}if(rw<1||cl<1)return VE;if(rw>h||cl>w)return RE;return cv(((d[0]+rw-1)<<5)|(d[1]+cl-1))}
function mt(x,A){let v=ev(A[0]);if(iE(v))throw v;if(v===null)return NA;if(!iR(A[1]))return VE;let t=A.length>2?gt(A[2]):1;if(t)t=t>0?1:-1;let d=A[1].slice(1);if(d[2]-d[0]+1>1&&d[3]-d[1]+1>1)return NA;let L=[];wk(["R",d[0],d[1],d[2],d[3]],v=>L.push(v));let b=-1;for(let i=0;i<L.length;i++){let c=L[i];if(c===null||iE(c)||typeof c!==typeof v)continue;let r=cm(c,v);if(t===0){if(r===0)return i+1}else if(t===1?r<=0:r>=0)b=i;else break}return b<0?NA:b+1}
function lf(f,A){let s=tT(ev(A[0]));let n=A.length>1?gt(A[1]):1;if(n<0)return VE;return f=="LEFT"?s.slice(0,n):s.slice(-n||s.length)}
function ln(x,A){return tT(ev(A[0])).length}
function dt(x,A){let y=gt(A[0]),m=gt(A[1]),d=gt(A[2]);if(y<1900||y>9999)return NU;let s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))return NU;return s}
function ym(f,A){let s=Math.floor(tN(ev(A[0])));if(!(s>=61&&s<=2958465))return NU;let q=new Date((s-25569)*864e5);return f=="YEAR"?q.getUTCFullYear():f=="MONTH"?q.getUTCMonth()+1:q.getUTCDate()}
const FD={SUM:[ag,1,999],AVERAGE:[ag,1,999],MIN:[ag,1,999],MAX:[ag,1,999],COUNT:[cn,1,999],CONCAT:[cc,1,999],IF:[fi,2,3],VLOOKUP:[vl,3,4],INDEX:[ix,2,3],MATCH:[mt,2,3],LEFT:[lf,1,2],RIGHT:[lf,1,2],LEN:[ln,1,1],DATE:[dt,3,3],YEAR:[ym,1,1],MONTH:[ym,1,1],DAY:[ym,1,1]};
function fm(v){return v===null?"0":v===+v?""+v:typeof v=="string"?iE(v)?v.slice(1):JSON.stringify(v):v?"TRUE":"FALSE"}
for(let k=1;k<=10;k++){RA={};FA={};AS={};GF={};CY={};CA={};let id=k<10?"i00"+k:"i010",ls=R(IN+"/"+id+"/workbook.txt","utf8").split(/[\t\n]/),od=[],ou="";for(let i=0;i+1<ls.length;i+=2){let rc=ls[i],ct=ls[i+1],cid=(+rc.slice(1)<<5)|(rc.charCodeAt(0)-64);if(ct[0]==="="){FA[cid]=1;od.push(cid);S=ct.slice(1);P=0;CR=[];AS[cid]=pC();GF[cid]=CR}else RA[cid]=ct[0]==="'"?ct.slice(1):ct==="TRUE"?true:ct==="FALSE"?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct}for(const c of od){let sn=[c],sk=GF[c].slice(),cy=false;while(sk.length){let x=sk.pop();if(x===c){cy=true;break}if(sn.includes(x))continue;sn.push(x);sk.push(...(GF[x]||[]))}if(cy)CY[c]=1}for(const c of od)ou+=String.fromCharCode(64+(c&31))+(c>>5)+"\t"+fm(cv(c))+"\n";M(OU+"/"+id,{recursive:true});W(OU+"/"+id+"/values.txt",ou)}
