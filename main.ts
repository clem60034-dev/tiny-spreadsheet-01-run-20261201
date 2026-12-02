import*as F from'node:fs';
const L=Math.floor,z=k=>({e:'#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ')['dvrnauc'.indexOf(k)]}),q=v=>v?.e,E0=-2209161600000,C2=s=>[s.charCodeAt(0)-64,+s.slice(1)],S='=<>&+-*/^',Q=[1,1,1,2,3,3,4,4,5];
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const tk=s=>{const o=[];for(const m of s.matchAll(TR))o.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]]);return o};
const wb=text=>{const at={},fs=[];
const pf=s=>{try{const t=tk(s);let i=0;
const o=v=>i<t.length&&t[i][0]==4&&t[i][1]==v;
const e=v=>{if(!o(v))throw 0;i++};
const g=()=>{const k=t[i++];if(!k)throw 0;
if(k[0]<2)return k[1];
if(k[0]==2){const[p,w]=k[1].split(':');if(w===undefined){const[c,r]=C2(k[1]);return[c,r,c,r]}const a=C2(p),c=C2(w);return[Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])]}
if(k[0]==3){if(o('(')){i++;const N=k[1],B=[];if(!o(')')){B.push(j());while(o(',')){i++;B.push(j())}}e(')');return(FN[N]||(()=>z('n')))(B)}if(k[1]=='TRUE'||k[1]=='FALSE')return k[1]=='TRUE';return z('n')}
if(k[0]==4&&k[1]=='('){const x=j();e(')');return x}throw 0};
const j=(p=0)=>{let a;if(o('-')||o('+')){const w=t[i++][1];const v=j(6);if(w=='+')a=rv(v);else{const x=tn(v);a=q(x)?x:x==0?0:-x}}else{a=g();while(o('%')){i++;const x=tn(a);a=q(x)?x:x/100}}while(i<t.length&&t[i][0]==4&&Q[S.indexOf(t[i][1][0])]>=p){const o=t[i++][1];a=bi(o,a,j(Q[S.indexOf(o[0])]+1))}return a};
const r=j();if(i<t.length)throw 0;return rv(r)}catch{return z('n')}};
for(const l of text.split('\n')){if(!l)continue;const p=l.split('\t');const k=p[1],ap=k[0]=="'",f=!ap&&k[0]=='=';let a=null;if(f){a=()=>pf(k.slice(1))}const[c,rr]=C2(p[0]);const cl=[p[0],c,rr,f,a,f?undefined:ap?k.slice(1):({TRUE:true,FALSE:false}[k]??(/^-?\d+(\.\d+)?$/.test(k)?+k:k))];at[rr*32+c]=cl;if(f)fs.push(cl)}
const fi=x=>isFinite(x)?x:z('u');
const cv=(c,r)=>{const x=at[r*32+c];if(x===undefined)return null;if(!x[3])return x[5];if(x[6])return z('c');if(x[5]===undefined){x[6]=1;x[5]=x[4]()??0;x[6]=0}return x[5]};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{v=rv(v);if(typeof v=='number')return v;if(v===null)return 0;if(q(v))return v;if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:z('v')};
const tt=v=>{v=rv(v);if(typeof v=='string')return v;if(v===null)return'';if(q(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+(+v.toPrecision(15))};
const tb=v=>{v=rv(v);if(typeof v=='boolean')return v;if(q(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??z('v')};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const zv=w=>typeof w=='number'?0:typeof w=='string'?'':false;
const od=(a,b)=>{if(a===null)a=zv(b);if(b===null)b=zv(a);const x=rk(a),y=rk(b);if(x!==y)return x-y;if(x==1){const p=a.toLowerCase(),w=b.toLowerCase();return p<w?-1:p>w?1:0}return+a-+b};
const ro=n=>Array.isArray(n)?n:null;
const co=w=>{const o=[];for(let r=w[1];r<=w[3];r++)for(let c=w[0];c<=w[2];c++){if(at[r*32+c]?.[6])return[z('c')];o.push(cv(c,r))}return o};
const lk=(v,ls,t)=>{let f=-1;for(let k=0;k<ls.length;k++){const x=ls[k];if(x===null||q(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const wn=x=>{const v=tn(x);return q(v)?v:Math.trunc(v)};
const cc=(a,l,h)=>a.length>=l&&a.length<=h;
const ag=(a,k)=>{let s=0,n=0,m=1/0,M=-1/0;const d=v=>{s+=v;n++;m=v<m?v:m;M=v>M?v:M};for(const x of a){const w=ro(x);if(w!==null){for(const v of co(w)){if(q(v))return v;if(typeof v=='number')d(v)}}else{const v=tn(x);if(q(v))return v;d(v)}}return k==0?fi(s):k==1?n?fi(s/n):z('d'):k==2?n?m:0:n?M:0};
const sd=(a,l)=>{if(!cc(a,1,2))return z('v');const t=tt(a[0]);if(q(t))return t;const n=a.length==2?wn(a[1]):1;if(q(n))return n;if(n<0)return z('v');return l?t.slice(0,n):n?t.slice(-n):''};
const pt=(a,k)=>{if(!cc(a,1,1))return z('v');let n=tn(a[0]);if(q(n))return n;n=L(n);if(n<61||n>2958465)return z('u');const d=new Date(E0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const LU=(a,mode)=>{if(!cc(a,mode?2:3,mode?3:4))return z('v');let v,w;if(mode==1)w=ro(a[0]);else{v=rv(a[0]);if(q(v))return v;if(v===null)return z('a');w=ro(a[1])}if(w===null)return z('v');
if(mode==0){const c=wn(a[2]);if(q(c))return c;const p=a.length==4?tb(a[3]):true;if(q(p))return p;if(c<1)return z('v');if(c>w[2]-w[0]+1)return z('r');const k=lk(v,co([w[0],w[1],w[0],w[3]]),p?1:0);return k<0?z('a'):cv(w[0]+c-1,w[1]+k)}
if(mode==1){let r=wn(a[1]);if(q(r))return r;let c=1;if(a.length==3){c=wn(a[2]);if(q(c))return c}else if(w[1]==w[3]&&w[2]>w[0]){c=r;r=1}if(r<1||c<1)return z('v');if(r>w[3]-w[1]+1||c>w[2]-w[0]+1)return z('r');return cv(w[0]+c-1,w[1]+r-1)}
let t=1;if(a.length==3){t=wn(a[2]);if(q(t))return t;t=Math.sign(t)}if(w[1]!=w[3]&&w[0]!=w[2])return z('a');const k=lk(v,co(w),t);return k<0?z('a'):k+1};
const FN={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const w=ro(x);if(w!==null){for(const v of co(w))if(typeof v=='number')n++}else{const v=x;if(v!==null&&!q(v)&&(typeof v!='string'||!q(tn(v))))n++}}return n},
IF:a=>{if(!cc(a,2,3))return z('v');const c=tb(a[0]);if(q(c))return c;return c?a[1]:a.length==3?a[2]:false},
VLOOKUP:a=>LU(a,0),INDEX:a=>LU(a,1),MATCH:a=>LU(a,2),
CONCAT:a=>{let s='';for(const x of a){const w=ro(x);for(const v of w!==null?co(w):[x]){const t=tt(v);if(q(t))return t;s+=t}}return s},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{if(!cc(a,1,1))return z('v');const t=tt(a[0]);return q(t)?t:t.length},
DATE:a=>{if(!cc(a,3,3))return z('v');const p=a.map(wn);const e=p.find(q);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return z('u');const s=L((Date.UTC(y,m-1,d)-E0)/864e5);return s>=61&&s<=2958465?s:z('u')},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const rv=v=>Array.isArray(v)?v[0]==v[2]&&v[1]==v[3]?cv(v[0],v[1]):z('v'):v;
const bi=(o,a,b)=>{a=rv(a);b=rv(b);
if(o=='&'){const s=tt(a),t=tt(b);return q(s)?s:q(t)?t:s+t}
if(q(a))return a;if(q(b))return b;
if(o>'/'&&o!='^'){const c=od(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
const x=tn(a);if(q(x))return x;const y=tn(b);if(q(y))return y;
if(o=='/')return y==0?z('d'):fi(x/y);
if(o!='^')return fi([x+y,x-y,x*y]['+-*'.indexOf(o)]);
if(x==0&&y==0)return z('u');if(x==0&&y<0)return z('d');const p=Math.pow(x,y);return p!=p?z('u'):fi(p)};
const fm=v=>{if(q(v))return v.e;if(typeof v=='boolean')return v?'TRUE':'FALSE';if(typeof v=='string')return JSON.stringify(v);if(v===null)return'0';return''+v};
return fs.map(x=>x[0]+'\t'+fm(cv(x[1],x[2]))+'\n').join('')};
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OU='/output'}=process.env;
for(const id of F.readdirSync(IN)){const v=wb(F.readFileSync(IN+'/'+id+'/workbook.txt','utf8'));F.mkdirSync(OU+'/'+id,{recursive:true});F.writeFileSync(OU+'/'+id+'/values.txt',v)}
