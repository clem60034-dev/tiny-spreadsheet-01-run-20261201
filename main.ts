import*as F from'node:fs';
const Z={d:{e:'#DIV/0!'},v:{e:'#VALUE!'},r:{e:'#REF!'},n:{e:'#NAME?'},a:{e:'#N/A'},u:{e:'#NUM!'},c:{e:'#CIRC!'}};
const L=Math.floor,z=k=>Z[k],q=v=>typeof v?.e=='string',E0=-2209161600000,C2=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const tk=s=>{const o=[];for(const m of s.matchAll(TR))o.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]]);return o};
let S=[],R=[];
const P2={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const pf=s=>{S=[];R=[];const t=tk(s);let i=0;
const o=v=>i<t.length&&t[i][0]==4&&t[i][1]==v;
const e=v=>{if(!o(v))throw 0;i++};
const g=()=>{const k=t[i++];if(!k)throw 0;
if(k[0]<2)return[0,k[1]];
if(k[0]==2){const[p,w]=k[1].split(':');if(w===undefined){const[c,r]=C2(k[1]);S.push(r*32+c);return[1,c,r]}const a=C2(p),c=C2(w),n=[2,Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])];R.push(n);return n}
if(k[0]==3){if(o('(')){i++;const A=[];if(!o(')')){A.push(j());while(o(',')){i++;A.push(j())}}e(')');return[4,k[1],A]}if(k[1]=='TRUE'||k[1]=='FALSE')return[0,k[1]=='TRUE'];return[3,k[1]]}
if(k[0]==4&&k[1]=='('){const x=j();e(')');return x}throw 0};
const u=()=>{if(o('-')||o('+')){const p=t[i++][1];return[6,p,u()]}let a=g();while(o('%')){i++;a=[7,a]}return a};
const j=(p=0)=>{let a=u();while(i<t.length&&t[i][0]==4&&P2[t[i][1]]>=p){const o=t[i++][1];a=[5,o,a,j(P2[o]+1)]}return a};
const r=j();if(i<t.length)throw 0;return[r,S,R]};
const wb=text=>{const at={},fs=[];for(const l of text.split('\n')){if(!l)continue;const p=l.split('\t'),m=/^([A-Z])(\d+)$/.exec(p[0]);const k=p[1],ap=k[0]=="'",f=!ap&&k[0]=='=';let a=null,s=[],r=[];if(f){try{const w=pf(k.slice(1));a=w[0];s=w[1];r=w[2]}catch{a=[0,z('n')]}}const[c,rr]=C2(m[0]);const cl=[m[0],c,rr,k,f,a,f?undefined:ap?k.slice(1):k=='TRUE'?true:k=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(k)?+k:k,s,r];at[rr*32+c]=cl;if(f)fs.push(cl)}
for(const f of fs){const o=new Set;for(const k of f[7]){const g=at[k];if(g&&g[4])o.add(g)}for(const w of f[8])for(const g of fs)if(g[1]>=w[1]&&g[1]<=w[3]&&g[2]>=w[2]&&g[2]<=w[4])o.add(g);f[9]=[...o]}
for(const f of fs){const s=new Set([f]),t=[...f[9]];let c=0;while(t.length){const w=t.pop();if(w===f){c=1;break}if(s.has(w))continue;s.add(w);t.push(...w[9])}if(c)f[10]=1}
const fi=x=>Number.isFinite(x)?x:z('u');
const cv=(c,r)=>{const x=at[r*32+c];if(x===undefined)return null;if(!x[4])return x[6];if(x[10])return z('c');if(x[6]===undefined)x[6]=ev(x[5])??0;return x[6]};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(q(v))return v;if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:z('v')};
const tt=v=>{if(typeof v=='string')return v;if(v===null)return'';if(q(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+(+v.toPrecision(15))};
const tb=v=>{if(typeof v=='boolean')return v;if(q(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:z('v')};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const zv=w=>typeof w=='number'?0:typeof w=='string'?'':false;
const od=(a,b)=>{if(a===null)a=zv(b);if(b===null)b=zv(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){const p=a.toLowerCase(),w=b.toLowerCase();return p<w?-1:p>w?1:0}const g=+a,h=+b;return g<h?-1:g>h?1:0};
const ro=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const co=w=>{const o=[];for(let r=w[2];r<=w[4];r++)for(let c=w[1];c<=w[3];c++)o.push(cv(c,r));return o};
const lk=(v,ls,t)=>{let f=-1;for(let k=0;k<ls.length;k++){const x=ls[k];if(x===null||v===null||q(x)||q(v)||rk(x)!==rk(v))continue;const o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const wn=x=>{const v=tn(ev(x));return q(v)?v:Math.trunc(v)};
const cc=(a,l,h)=>a.length>=l&&a.length<=h;
const ag=(a,k)=>{const o=[];for(const x of a){const w=ro(x);if(w!==null){for(const v of co(w)){if(q(v))return v;if(typeof v=='number')o.push(v)}}else{const v=tn(ev(x));if(q(v))return v;o.push(v)}}let s=0,m=o.length?o[0]:0,M=m;for(const v of o){s+=v;if(v<m)m=v;if(v>M)M=v}return k==0?fi(s):k==1?o.length?fi(s/o.length):z('d'):k==2?m:M};
const sd=(a,l)=>{if(!cc(a,1,2))return z('v');const t=tt(ev(a[0]));if(q(t))return t;const n=a.length==2?wn(a[1]):1;if(q(n))return n;if(n<0)return z('v');return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{if(!cc(a,1,1))return z('v');let n=tn(ev(a[0]));if(q(n))return n;n=L(n);if(n<61||n>2958465)return z('u');const d=new Date(E0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const LU=(a,mode)=>{if(!cc(a,mode==0?3:2,mode==0?4:3))return z('v');let v,w;if(mode==1)w=ro(a[0]);else{v=ev(a[0]);if(q(v))return v;if(v===null)return z('a');w=ro(a[1])}if(w===null)return z('v');
if(mode==0){const c=wn(a[2]);if(q(c))return c;const p=a.length==4?tb(ev(a[3])):true;if(q(p))return p;if(c<1)return z('v');if(c>w[3]-w[1]+1)return z('r');const k=lk(v,co([2,w[1],w[2],w[1],w[4]]),p?1:0);return k<0?z('a'):cv(w[1]+c-1,w[2]+k)}
if(mode==1){let r=wn(a[1]);if(q(r))return r;let c=1;if(a.length==3){c=wn(a[2]);if(q(c))return c}else if(w[2]==w[4]&&w[3]>w[1]){c=r;r=1}if(r<1||c<1)return z('v');if(r>w[4]-w[2]+1||c>w[3]-w[1]+1)return z('r');return cv(w[1]+c-1,w[2]+r-1)}
let t=1;if(a.length==3){t=wn(a[2]);if(q(t))return t;t=Math.sign(t)}if(w[2]!==w[4]&&w[1]!==w[3])return z('a');const k=lk(v,co(w),t);return k<0?z('a'):k+1};
const FN={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const w=ro(x);if(w!==null){for(const v of co(w))if(typeof v=='number')n++;continue}const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!q(tn(v))))n++}return n},
IF:a=>{if(!cc(a,2,3))return z('v');const c=tb(ev(a[0]));if(q(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>LU(a,0),INDEX:a=>LU(a,1),MATCH:a=>LU(a,2),
CONCAT:a=>{let s='';for(const x of a){const w=ro(x);for(const v of w!==null?co(w):[ev(x)]){const t=tt(v);if(q(t))return t;s+=t}}return s},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{if(!cc(a,1,1))return z('v');const t=tt(ev(a[0]));return q(t)?t:t.length},
DATE:a=>{if(!cc(a,3,3))return z('v');const p=a.map(x=>wn(x));for(const v of p)if(q(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return z('u');const ms=y*12+(m-1),yy=L(ms/12),mo=ms-yy*12+1;const s=L((Date.UTC(yy,mo-1,d)-E0)/864e5);return s>=61&&s<=2958465?s:z('u')},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){
case 0:return n[1];case 1:return cv(n[1],n[2]);case 2:return z('v');case 3:return z('n');
case 6:{const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return q(x)?x:x==0?0:-x}
case 7:{const x=tn(ev(n[1]));return q(x)?x:x/100}
case 4:return(FN[n[1]]||(()=>z('n')))(n[2]);
case 5:{const a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o=='&'){const s=tt(a);if(q(s))return s;const t=tt(b);return q(t)?t:s+t}
if('<><=>='.includes(o)){if(q(a))return a;if(q(b))return b;const c=od(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const x=tn(a);if(q(x))return x;const y=tn(b);if(q(y))return y;
if(o=='/')return y==0?z('d'):fi(x/y);
if(o!='^')return fi({'+':x+y,'-':x-y,'*':x*y}[o]);
if(x==0&&y==0)return z('u');if(x==0&&y<0)return z('d');const p=Math.pow(x,y);return p!=p?z('u'):fi(p)}}
}
const fm=v=>{if(q(v))return v.e;if(typeof v=='boolean')return v?'TRUE':'FALSE';if(typeof v=='string')return JSON.stringify(v);if(v===null)return'0';return''+(v==0?0:v)};
return fs.map(x=>[x[0],fm(cv(x[1],x[2]))])};
const IN=process.env.MAKEFUN_INPUT_DIR||'/input',OU=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of F.readdirSync(IN)){const v=wb(F.readFileSync(IN+'/'+id+'/workbook.txt','utf8'));F.mkdirSync(OU+'/'+id,{recursive:true});F.writeFileSync(OU+'/'+id+'/values.txt',v.map(y=>y.join('\t')+'\n').join(''))}
