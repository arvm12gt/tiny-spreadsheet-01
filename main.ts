import{mkdirSync as J,readdirSync as K,readFileSync as L,writeFileSync as M}from'fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',TR=Math.trunc,NF=Number.isFinite;
const E=e=>({e}),F=v=>v?.e!==undefined;
const DV=E('#DIV/0!'),VL=E('#VALUE!'),RF=E('#REF!'),NM=E('#NAME?'),NA=E('#N/A'),NU=E('#NUM!'),CI=E('#CIRC!');
const TK=/(?:([\d.]+)|("[^"]*")|(\$?([A-Z])\$?(\d+)(?::\$?([A-Z])\$?(\d+))?)|([A-Z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/yi;
const NR=/^\s*[+-]?\d+(\.\d+)?\s*%?\s*$/;
const TN=v=>typeof v==='number'?v:typeof v==='boolean'?+v:v===null?0:F(v)?v:NR.test(v)?(v=v.trim()).endsWith('%')?+v.slice(0,-1)/100:+v:VL;
const TT=v=>typeof v==='string'?v:v===null?'':typeof v==='boolean'?v?'TRUE':'FALSE':F(v)?v:String(+v.toPrecision(15));
const TB=v=>typeof v==='boolean'?v:typeof v==='number'?!!v:v===null?false:F(v)?v:{true:true,false:false}[v.toLowerCase()]??VL;
const RK=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const Z=v=>[0,'',false][RK(v)];
const CV=(a,b)=>{if(a===null)a=Z(b);if(b===null)b=Z(a);const x=RK(a),y=RK(b);if(x!==y)return x<y?-1:1;if(x<2){if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;}return+a-+b;};;
function TZ(s){const t=[],rs=new Set();let m;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s))){if(m[1]!==undefined)t.push(['n',+m[1]]);else if(m[2]!==undefined)t.push(['n',m[2].slice(1,-1)]);else if(m[3]!==undefined){const a=m[4].charCodeAt(0)-64,b=+m[5],c=m[6]?m[6].charCodeAt(0)-64:a,d=m[7]?+m[7]:b,q=[Math.min(a,c),Math.min(b,d),Math.max(a,c),Math.max(b,d),m[6]?1:0];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)rs.add(r*32+c);t.push(['r',q]);}else if(m[8]!==undefined)t.push(['w',m[8]]);else t.push(['o',m[9]]);}return[t,rs];}
function W(s){const C=new Map();s.replace(/([A-Z])(\d+)\t(.*)/g,(x,a,b,c)=>{const k=+b*32+a.charCodeAt(0)-64,v=c;if(v[0]==='='){const p=TZ(v.slice(1));C.set(k,{t:p[0],e:p[1]});}else{const n=v[0]==="'"?v.slice(1):v==='TRUE'?true:v==='FALSE'?false:NR.test(v)?+v:v;C.set(k,{v:typeof n==='number'&&!NF(n)?v:n});}});
let T=0;const go=(k,j)=>{const y=C.get(j);if(!y?.e||y.s===T)return 0;y.s=T;for(const q of y.e)if(q===k||go(k,q))return 1;return 0;};
for(const[k,x]of C)if(x.t&&(T++,go(k,k)))x.y=1;
const G=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.t||x.d)return x.v;if(x.y)return CI;x.d=1;return x.v=PE(x.t);};
const LK=(v,q,t)=>{let f=-1;const w=q[2]-q[0]+1,h=q[3]-q[1]+1;for(let k=0;k<w*h;k++){const x=G(q[0]+k*(h===1),q[1]+k*(h!==1));if(x===null||F(x)||RK(x)!==RK(v))continue;const d=CV(x,v);if(t===0&&d===0)return k;if(t>0){if(d<=0)f=k;else break;}}return f;};
const P2={'^':4,'*':3,'/':3,'+':2,'-':2,'&':1,'=':0,'<>':0,'<':0,'>':0,'<=':0,'>=':0};
const EB=(o,x,y)=>{if(F(x))return x;if(F(y))return y;if(o==='&')return TT(x)+TT(y);if(P2[o]===0){const c=CV(x,y);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}const u=TN(x),w=TN(y);if(F(u))return u;if(F(w))return w;if(o==='^'){if(u===0&&w===0)return NU;if(u===0&&w<0)return DV;const p=u**w;return NF(p)?p:NU;}const r={'+':u+w,'-':u-w,'*':u*w,'/':u/w}[o];return o==='/'&&w===0?DV:NF(r)?r:NU;};
const FD=(a,m)=>{let o=m===2?'':m===1?0:[];const ad=v=>{if(m!==1&&F(v))return v;if(m===2)o+=TT(v);else if(typeof v==='number')m?o++:o.push(v);};for(const n of a){if(n&&n.q!==undefined){const q=n.q;for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const e=ad(G(c,r));if(e!==undefined)return e;}}else{if(m===1){if(n!==null&&!F(TN(n)))o++;}else{const e=ad(m===0?TN(n):n);if(e!==undefined)return e;}}}return o;};
const PE=t=>{let i=0;const pr=()=>{const k=t[i++];if(k[0]==='n')return k[1];if(k[0]==='r')return k[1][4]?{...VL,q:k[1]}:G(k[1][0],k[1][1]);if(k[0]==='w'){const w=k[1].toUpperCase();if(t[i]?.[1]==='('){i++;const a=[];while(t[i]?.[1]!==')'){a.push(cp());if(t[i]?.[1]===',')i++;}i++;return CL(w,a);}return{TRUE:true,FALSE:false}[w]??NM;}const e=cp();i++;return e;};const pc=()=>{const k=t[i];let a;if(k?.[0]==='o'&&k[1]==='-'){i++;a=EB('-',0,pc());}else a=pr();while(t[i]?.[1]==='%'){i++;const q=TN(a);if(F(q))return q;a=NF(q/100)?q/100:NU;}return a;};
const cp=(m=0)=>{let a=pc();for(;;){const o=t[i]?.[1],p=P2[o]??-1;if(p<m)break;i++;a=EB(o,a,cp(p+1));}return a;};const v=cp();return v?.q!==undefined?VL:v;};
const CL=(nm,a)=>{switch(nm){
case'SUM':case'AVERAGE':{const n=FD(a,0);if(F(n))return n;let s=0;for(const v of n)s+=v;return nm==='SUM'?s:n.length?s/n.length:DV;}
case'MIN':case'MAX':{const n=FD(a,0);if(F(n))return n;return n.length?Math[nm==='MIN'?'min':'max'](...n):0;}
case'COUNT':return FD(a,1);
case'IF':{const b=TB(a[0]);if(F(b))return b;return b?a[1]:a.length===3?a[2]:false;}
case'VLOOKUP':{const v=a[0];if(F(v))return v;if(v===null)return NA;const q=a[1]?.q;if(!q)return VL;const cn=TN(a[2]);if(F(cn))return cn;const ci=TR(cn),ap=a.length<4||TB(a[3]);if(F(ap))return ap;if(ci<1||ci>q[2]-q[0]+1)return ci<1?VL:RF;const k=LK(v,[q[0],q[1],q[0],q[3]],ap?1:0);return k<0?NA:G(q[0]+ci-1,q[1]+k);}
case'INDEX':{const q=a[0]?.q;if(!q)return VL;const n1=TN(a[1]);if(F(n1))return n1;const rr=TR(n1),n2=a.length===3?TN(a[2]):1;if(F(n2))return n2;const cc=TR(n2);if(rr<1||cc<1)return VL;if(rr>q[3]-q[1]+1||cc>q[2]-q[0]+1)return RF;return G(q[0]+cc-1,q[1]+rr-1);}
case'MATCH':{const v=a[0];if(F(v))return v;if(v===null)return NA;const q=a[1]?.q;if(!q)return VL;const e=a.length===3?TN(a[2]):1;if(F(e))return e;const t=Math.sign(TR(e));if(q[3]>q[1]&&q[2]>q[0])return NA;const k=LK(v,q,t);return k<0?NA:k+1;}
case'CONCAT':return FD(a,2);
case'LEFT':case'RIGHT':{const v=a[0];if(F(v))return v;const s=TT(v),m=a.length===2?TN(a[1]):1;if(F(m))return m;const n=TR(m);if(n<0)return VL;return nm==='LEFT'?s.slice(0,n):n?s.slice(-n):'';}
case'LEN':{const v=a[0];if(F(v))return v;return TT(v).length;}
case'DATE':{const vs=a.map(x=>TN(x));for(const v of vs)if(F(v))return v;const w=vs.map(TR);if(w[0]<1900||w[0]>9999)return NU;const s=(Date.UTC(w[0],w[1]-1,w[2])+22091616e5)/864e5;return!NF(s)||s<61||s>2958465?NU:s;}
case'YEAR':case'MONTH':case'DAY':{const n1=TN(a[0]);if(F(n1))return n1;const s=TR(n1);if(s<61||s>2958465)return NU;const d=new Date((s-25569)*864e5).toISOString();return+{YEAR:d.slice(0,4),MONTH:d.slice(5,7),DAY:d.slice(8,10)}[nm];}
default:return NM;}};
let o='';for(const[k,x]of C){if(!x.t)continue;const v=G(k%32,k/32|0);o+=String.fromCharCode(64+k%32)+(k/32|0)+'\t'+(v===null?0:typeof v==='number'?v:typeof v==='string'?'"'+v+'"':typeof v==='boolean'?v?'TRUE':'FALSE':v.e)+'\n';}return o;}
for(const id of K(I).sort()){J(O+'/'+id,{recursive:true});M(O+'/'+id+'/values.txt',W(L(I+'/'+id+'/workbook.txt','utf8')));}
