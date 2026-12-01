import{mkdirSync,readdirSync,readFileSync,writeFileSync}from"node:fs";
const I=process.env.MAKEFUN_INPUT_DIR??"/input",O=process.env.MAKEFUN_OUTPUT_DIR??"/output",F=Math.floor;
const D0="\0#DIV/0!",V0="\0#VALUE!",R0="\0#REF!",N0="\0#NAME?",A0="\0#N/A",U0="\0#NUM!",C0="\0#CIRC!";
const e0=v=>typeof v=="string"&&v[0]=="\0";
const fin=x=>Number.isFinite(x)?x:U0;
const T=/\s*(?:(\d+\.?\d*)|("([^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(:\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s,c,r){let t=[],m;P.sr=0;T.lastIndex=0;while(m=T.exec(s))t.push(m[1]?[0,+m[1]]:m[2]?[0,m[2].slice(1,-1).replaceAll('""','"')]:m[4]?((a,b)=>b?[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:[1,a[0],a[1]])(...m[4].replaceAll("$","").split(":").map(q=>[q.charCodeAt(0)&31,+q.slice(1)])):m[6]?[3,m[6].toUpperCase()]:[4,m[7]]);t.some(q=>q[0]==2&&!(c<q[1]||c>q[3]||r<q[2]||r>q[4]))&&(P.sr=1);let i=0;const o=v=>t[i]?.[0]==4&&t[i][1]==v,B=(n,a)=>()=>{let l=n();while(t[i]?.[0]==4&&a.includes(t[i][1])){let p=t[i++][1];l=[8,p,l,n()]}return l},R=()=>{let q=t[i++];if(q[0]<3)return q;if(q[0]==3){if(o("(")){i++;let a=[];while(!o(")")){a.push(C());if(o(","))i++}i++;return[5,q[1],a]}return q[1]=="TRUE"||q[1]=="FALSE"?[0,q[1]=="TRUE"]:[6,q[1]]}if(q[1]=="("){let e=C();i++;return e}},U=()=>(o("-")||o("+"))?[7,t[i++][1],U()]:R(),Y=()=>{let a=U();while(o("%")){i++;a=[7,"%",a]}return a};let C=Y;for(let a of[["^"],["*","/"],["+","-"],["&"],["=","<>","<",">","<=",">="]])C=B(C,a);return C()}
const NT=/^\s*([+-]?[\d.]+([eE][+-]?\d+)?)\s*(%?)\s*$/;
function W(s){let M=new Map(),O2=[],cc=new Set(),st=[];for(let l of s.split("\n")){if(!l)continue;let t=l.indexOf("\t"),r=l.slice(0,t),c=r.charCodeAt(0)&31,n=+r.slice(1),x=[c,n];x[4]=r;let w=l.slice(t+1);if(w[0]=="="){x[2]=P(w.slice(1),c,n);if(P.sr)cc.add(x);O2.push(x)}else x[3]=w[0]=="'"?w.slice(1):w=="TRUE"?true:w=="FALSE"?false:+w==w?+w:w;M.set(n*32+c,x)}
const G=(c,r)=>{let x=M.get(r*32+c);if(!x)return null;if(x[2]===undefined)return x[3];if(cc.has(x))return C0;let j=st.indexOf(x);if(~j){for(let i=j;i<st.length;i++)cc.add(st[i]);return C0}if(x[3]===undefined){st.push(x);x[3]=ev(x[2])??0;st.pop()}return x[3]};
const N=v=>typeof v=="number"?v:v===null?0:e0(v)?v:typeof v=="boolean"?+v:(m=>m?+m[1]/(m[3]?100:1):V0)(NT.exec(v));
const S=v=>typeof v=="string"?v:v===null?"":e0(v)?v:typeof v=="boolean"?v?"TRUE":"FALSE":v===0?"0":+v.toPrecision(15)+"";
const Bo=v=>typeof v=="boolean"?v:e0(v)?v:v===null?false:typeof v=="number"?v!==0:(u=>u=="TRUE"?true:u=="FALSE"?false:V0)(v.toUpperCase());
const rk=v=>typeof v=="number"?0:typeof v=="string"?1:2;
const cp=(a,b)=>{if(a===null)a=b===null?0:z(b);if(b===null)b=z(a);let d=rk(a)-rk(b);if(d)return d<0?-1:1;if(rk(a)===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0};
const z=v=>typeof v=="number"?0:typeof v=="string"?"":false;
const rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const al=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(G(c,r));return o};
const ns=a=>{let o=[];for(let n of a){let q=rc(n),vs=q!==null?al(q):[N(ev(n))];for(let v of vs){if(e0(v))return v;if(q===null||v===+v)o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||v===null||e0(x)||e0(v)||rk(x)!==rk(v))continue;let o=cp(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wn=x=>{let v=N(ev(x));return e0(v)?v:Math.trunc(v)};
const oc=(a,l,h)=>a.length>=l&&a.length<=h;
const sd=(a,L)=>{if(!oc(a,1,2))return V0;let t=S(ev(a[0]));if(e0(t))return t;let n=a.length===2?wn(a[1]):1;if(e0(n))return n;if(n<0)return V0;return L?t.slice(0,n):n===0?"":t.slice(-n)};
const pt=(a,k)=>{if(!oc(a,1,1))return V0;let n=N(ev(a[0]));if(e0(n))return n;n=F(n);if(n<61||n>2958465)return U0;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const vl=a=>{let v=ev(a[0]);if(e0(v))return v;if(v===null)return A0;let q=rc(a[1]);return q===null?V0:[v,q]};
const ag=(a,k)=>{let x=ns(a);if(e0(x))return x;if(k<2)return k?x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):D0:fin(x.reduce((s,v)=>s+v,0));return x.length?x.reduce((m,v)=>k==2?v<m?v:m:v>m?v:m,x[0]):0};
const H={__proto__:null,
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q!==null){n+=al(q).filter(v=>v===+v).length;continue}let v=ev(x);if(typeof v=="number"||typeof v=="boolean"||typeof v=="string"&&!e0(N(v)))n++}return n},
IF:a=>{if(!oc(a,2,3))return V0;let c=Bo(ev(a[0]));if(e0(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!oc(a,3,4))return V0;let z=vl(a);if(e0(z))return z;let[v,q]=z,c=wn(a[2]);if(e0(c))return c;let p=a.length===4?Bo(ev(a[3])):true;if(e0(p))return p;if(c<1)return V0;if(c>q[3]-q[1]+1)return R0;let k=lk(v,al([2,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?A0:G(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!oc(a,2,3))return V0;let q=rc(a[0]);if(q===null)return V0;let r=wn(a[1]);if(e0(r))return r;let c=1;if(a.length===3){c=wn(a[2]);if(e0(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V0;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R0;return G(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!oc(a,2,3))return V0;let z=vl(a);if(e0(z))return z;let[v,q]=z,t=1;if(a.length===3){t=wn(a[2]);if(e0(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return A0;let k=lk(v,al(q),t);return k<0?A0:k+1},
CONCAT:a=>{let s="";for(let n of a){let q=rc(n);for(let v of q!==null?al(q):[ev(n)]){let t=S(v);if(e0(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!oc(a,1,1))return V0;let t=S(ev(a[0]));return e0(t)?t:t.length},
DATE:a=>{if(!oc(a,3,3))return V0;let p=a.map(wn),x=p.find(e0);if(x)return x;let[y,m,d]=p;if(y<1900||y>9999)return U0;let t=y*12+m-1,yy=F(t/12),s=Date.UTC(yy,t-yy*12,1)/864e5+d-1+25569;return s<61||s>2958465?U0:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bi(o,a,b){if(o==="&"){let s=S(a),t=S(b);return e0(s)?s:e0(t)?t:s+t}if(o==="="||o==="<>"||o==="<"||o===">"||o==="<="||o===">="){if(e0(a))return a;if(e0(b))return b;let p=cp(a,b);return eval(p+(o==="="?"==":o==="<>"?"!=":o)+"0")}let x=N(a);if(e0(x))return x;let y=N(b);if(e0(y))return y;if(o==="/")return y===0?D0:fin(x/y);if(o==="^"){if(x===0)return y===0?U0:y<0?D0:0;let p=Math.pow(x,y);return Number.isNaN(p)?U0:fin(p)}return fin(o==="+"?x+y:o==="-"?x-y:x*y)}
const EV=[n=>n[1],n=>G(n[1],n[2]),()=>V0,,,n=>{let f=H[n[1]];return f===undefined?N0:f(n[2])},()=>N0,n=>{let v=ev(n[2]);if(n[1]==="%"){let x=N(v);return e0(x)?x:x/100}if(n[1]==="+")return v;let x=N(v);return e0(x)?x:x===0?0:-x},n=>bi(n[1],ev(n[2]),ev(n[3]))];
function ev(n){return EV[n[0]](n)}
const fm=v=>e0(v)?v.slice(1):typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="string"?JSON.stringify(v):v===null?"0":String(v||0);
return O2.map(x=>x[4]+"\t"+fm(G(x[0],x[1]))+"\n").join("")}
for(let id of readdirSync(I)){let d=O+"/"+id;mkdirSync(d,{recursive:true});writeFileSync(d+"/values.txt",W(readFileSync(I+"/"+id+"/workbook.txt","utf8")))}
