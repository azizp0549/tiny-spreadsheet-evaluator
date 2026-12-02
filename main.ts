import fs from'node:fs';
const p=process.env,I=p.MAKEFUN_INPUT_DIR||'/input',O=p.MAKEFUN_OUTPUT_DIR||'/output';
const E=c=>({e:c}),e=v=>v&&v.e,f=x=>isFinite(x)?x:UE;
const[VE,DE,NE,UE,RE,ME,CE]='#VALUE! #DIV/0! #N/A #NUM! #REF! #NAME? #CIRC!'.split(' ').map(E);
const J=v=>typeof v=='number',S=v=>typeof v=='string',U=v=>typeof v=='boolean';
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>J(v)?v:v===null?0:e(v)?v:U(v)?+v:(m=>m?+m[1]/(m[2]?100:1):VE)(R.exec(v));
const T=v=>S(v)?v:v===null?'':e(v)?v:U(v)?v?'TRUE':'FALSE':''+(+v.toPrecision(15)||0);
const B=v=>U(v)?v:e(v)?v:v===null?false:J(v)?v!==0:({'TRUE':true,'FALSE':false}[v.toUpperCase()])??VE;
const K=v=>J(v)?0:S(v)?1:2;
const C=[0,'',false];
const w=(a,b)=>a<b?[a,b]:[b,a];
function Z(a,b){a=a===null?C[K(b)]:a;b=b===null?C[K(a)]:b;const x=K(a),y=K(b);if(x-y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)}
const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_(])|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function Y(s){const o=[];let a=0;for(;s.slice(a).trim();){const m=(X.lastIndex=a,X.exec(s));if(!m)throw 0;a=X.lastIndex;let k=1;while(!m[k])k++;o.push(['llrwo'[k-1],[+m[k],m[k].slice(1,-1).replaceAll('""','"'),m[k].replaceAll('$',''),m[k].toUpperCase(),m[k]][k-1]])}return o}
const P=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function A(z){const t=Y(z);let i=0;const o=v=>t[i]?.[0]=='o'&&t[i][1]==v,x=v=>{if(!o(v))throw 0;i++},sg=[],rc=[];
const g=(n,p)=>()=>{let a=n();for(;t[i]?.[0]=='o'&&p.includes(t[i][1]);){const q=t[i++][1];a=['b',q,a,n()]}return a};
const m=()=>{const z=t[i++];if(!z)throw 0;if(z[0]=='l')return z;if(z[0]=='r'){const p=z[1].split(':'),u=P(p[0]),v=P(p[1]||p[0]),n=p[1]?['g',...w(u[0],v[0]),...w(u[1],v[1])]:['r',u[0],u[1]];(p[1]?rc:sg).push(n);return n}if(z[0]=='w'){if(o('(')){i++;const a=[];while(!o(')')){a.push(L());if(!o(','))break;i++}x(')');return['f',z[1],a]}if(z[1]=='TRUE'||z[1]=='FALSE')return['l',z[1]=='TRUE'];return['w',z[1]]}if(z[1]=='('){const q=L();return x(')'),q}throw 0};
const p=()=>{let a=o('-')||o('+')?['u',t[i++][1],p()]:m();for(;o('%');){i++;a=['p',a]}return a};
let L=['^','*/','+-','&','<=>=<>'].reduce((n,s)=>g(n,s),p);
const q=L();if(t[i])throw 0;q.sg=sg;q.rc=rc;return q}
function H(cells){const at={},fs=[];
for(const cl of cells){const s=cl.content;let v,a=null;if(s[0]=='=')a=A(s.slice(1));else v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;const x={c:cl.c,r:cl.r,a,v,ref:cl.ref};at[cl.r*32+cl.c]=x;if(a)fs.push(x)}
for(const x of fs){const o=new Set();
for(const s of x.a.sg){const q=at[s[2]*32+s[1]];if(q&&q.a)o.add(q)}
for(const q of x.a.rc)for(const h of fs)if(h.c>=q[1]&&h.c<=q[2]&&h.r>=q[3]&&h.r<=q[4])o.add(h);
x.d=[...o]}
const ci=new Set(),go=(x,s,n)=>{for(const y of n.d){if(y===x)return ci.add(x);if(!s.includes(y)){s.push(y);go(x,s,y)}}};for(const x of fs)go(x,[],x);
const vl=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return CE;if(x.v===undefined)x.v=V(x.a)??0;return x.v};
const rc=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[1],n[2],n[2]]:0;
const co=(q,k)=>{const o=[];for(let r=q[2];r<=q[3];r++)for(let c=q[0];c<=(k?q[0]:q[1]);c++)o.push(vl(c,r));return o};
const nu=a=>{const o=[];for(const x of a){const q=rc(x);if(q)for(const v of co(q)){if(e(v))return v;J(v)&&o.push(v)}else{const v=N(V(x));if(e(v))return v;o.push(v)}}return o};
const lk=(v,ls,t)=>{let f=-1;for(let k=0;k<ls.length;k++){const x=ls[k];if(x===null||e(x)||K(x)!=K(v))continue;const o=Z(x,v);if(!t){if(!o)return k}else if(t*o<=0)f=k;else break}return f};
const vr=a=>{const v=V(a[0]);if(e(v))return v;if(v===null)return NE;const q=rc(a[1]);if(!q)return VE;return[v,q]};
const wn=x=>{const v=N(V(x));return e(v)?v:Math.trunc(v)};
const ag=a=>{const x=nu(a);if(e(x))return x;return[x.reduce((s,n)=>s+n,0),x.length]};
const mm=(a,s)=>{const x=nu(a);if(e(x))return x;return x.reduce((m,n)=>s?n>m?n:m:n<m?n:m,x.length?x[0]:0)};
const G={
SUM(a){const r=ag(a);return e(r)?r:f(r[0])},
AVERAGE(a){const r=ag(a);return e(r)?r:r[1]?f(r[0]/r[1]):DE},
MIN(a){return mm(a,0)},
MAX(a){return mm(a,1)},
COUNT(a){let n=0;for(const x of a){const q=rc(x);if(q)for(const v of co(q))J(v)&&n++;else{const v=V(x);if(J(v)||U(v)||S(v)&&R.test(v))n++}}return n},
IF(a){if(a.length<2||a.length>3)return VE;const c=B(V(a[0]));if(e(c))return c;return c?V(a[1]):a.length==3?V(a[2]):false},
VLOOKUP(a){if(a.length<3||a.length>4)return VE;const r=vr(a);if(e(r))return r;const[v,q]=r;const c=wn(a[2]);if(e(c))return c;const p=a.length==4?B(V(a[3])):true;if(e(p))return p;if(c<1)return VE;if(c>q[1]-q[0]+1)return RE;const k=lk(v,co(q,1),p?1:0);return k<0?NE:vl(q[0]+c-1,q[2]+k)},
INDEX(a){if(a.length<2||a.length>3)return VE;const q=rc(a[0]);if(!q)return VE;let r=wn(a[1]),c=a.length==3?wn(a[2]):1;if(e(r))return r;if(e(c))return c;if(a.length!=3&&q[2]==q[3]&&q[1]>q[0]){c=r;r=1}if(r<1||c<1)return VE;if(r>q[3]-q[2]+1||c>q[1]-q[0]+1)return RE;return vl(q[0]+c-1,q[2]+r-1)},
MATCH(a){if(a.length<2||a.length>3)return VE;const r=vr(a);if(e(r))return r;const[v,q]=r;let t=a.length==3?wn(a[2]):1;if(e(t))return t;t=Math.sign(t);if(q[2]!=q[3]&&q[0]!=q[1])return NE;const k=lk(v,co(q),t);return k<0?NE:k+1},
CONCAT(a){let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[V(x)]){const t=T(v);if(e(t))return t;s+=t}}return s},
LEFT(a){return sd(a,1)},RIGHT(a){return sd(a,0)},
LEN(a){if(a.length!=1)return VE;const t=T(V(a[0]));return e(t)?t:t.length},
DATE(a){if(a.length!=3)return VE;const y=wn(a[0]),m=wn(a[1]),d=wn(a[2]);if(e(y))return y;if(e(m))return m;if(e(d))return d;if(y<1900||y>9999)return UE;const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:UE},
YEAR(a){return pt(a,0)},MONTH(a){return pt(a,1)},DAY(a){return pt(a,2)}};
function sd(a,l){if(a.length<1||a.length>2)return VE;const t=T(V(a[0]));if(e(t))return t;const n=a.length==2?wn(a[1]):1;if(e(n))return n;if(n<0)return VE;return t.slice(l?0:-n||9e9,l?n:undefined)}
function pt(a,k){if(a.length!=1)return VE;let n=N(V(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return UE;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function V(n){switch(n[0]){
case 'l':return n[1];
case 'r':return vl(n[1],n[2]);
case 'g':return VE;
case 'w':return ME;
case 'u':{const v=V(n[2]),x=N(v);return n[1]=='+'?v:e(x)?x:-x}
case 'p':{const x=N(V(n[1]));return e(x)?x:x/100}
case 'f':return(G[n[1]]||(()=>ME))(n[2]);
case 'b':return bn(n[1],V(n[2]),V(n[3]))}}
function bn(o,a,b){if(o=='&'){const s=T(a),t=T(b);return e(s)?s:e(t)?t:s+t}
if('<=>=<>'.includes(o)){if(e(a))return a;if(e(b))return b;const x=Z(a,b);return o=='='?x==0:o=='<>'?x!=0:o=='<'?x<0:o=='>'?x>0:o=='<='?x<=0:x>=0}
const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;
if(o!='/'&&o!='^')return f(o=='+'?x+y:o=='-'?x-y:x*y);
if(o=='/')return y==0?DE:f(x/y);
if(x==0)return y==0?UE:y<0?DE:0;
const p=x**y;return p!=p?UE:f(p)}
return[vl,fs]}
const Q=v=>e(v)?v.e:U(v)?v?'TRUE':'FALSE':S(v)?'"'+v+'"':''+(v??0);
for(const id of fs.readdirSync(I)){const cells=[];for(const ln of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;const d=ln.split('\t');cells.push({ref:d[0],c:d[0].charCodeAt(0)-64,r:+d[0].slice(1),content:d[1]})}const[vl,fc]=H(cells),out=fc.map(x=>x.ref+'\t'+Q(vl(x.c,x.r))+'\n').join('');fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',out)}
