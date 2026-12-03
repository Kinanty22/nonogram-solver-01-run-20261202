import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const L=new Uint8Array(201*101),R=new Uint8Array(201*101),NE=new Int32Array(201),PE=new Uint8Array(200),PF=new Uint8Array(200);
function S(b,s){
const n=s.length,m=b.length,w=m+1;
NE[0]=0;for(let i=0;i<n;i++)NE[i+1]=NE[i]+(s[i]===2?1:0);
L[0]=1;
for(let i=1;i<=n;i++)L[i*w]=(L[(i-1)*w]&&s[i-1]!==1)?1:0;
for(let j=1;j<=m;j++){const l=b[j-1];
for(let i=0;i<=n;i++){let v=0;
if(i>0&&s[i-1]!==1&&L[(i-1)*w+j])v=1;
else if(i>=l&&NE[i]-NE[i-l]===0&&(i-l===0||s[i-l-1]!==1)&&L[Math.max(0,i-l-1)*w+j-1])v=1;
L[i*w+j]=v;}}
R[n*w+m]=1;
for(let i=n-1;i>=0;i--)R[i*w+m]=(R[(i+1)*w+m]&&s[i]!==1)?1:0;
for(let j=m-1;j>=0;j--){const l=b[j];
for(let i=n;i>=0;i--){let v=0;
if(i<n&&s[i]!==1&&R[(i+1)*w+j])v=1;
else if(i+l<=n&&NE[i+l]-NE[i]===0&&(i+l===n||s[i+l]!==1)&&R[Math.min(n,i+l+1)*w+j+1])v=1;
R[i*w+j]=v;}}
if(!L[n*w+m])return null;
const o=new Int8Array(n);
for(let p=0;p<n;p++){PE[p]=0;PF[p]=0;}
for(let p=0;p<n;p++)for(let j=0;j<=m;j++)if(L[p*w+j]&&R[(p+1)*w+j]){PE[p]=1;break;}
for(let j=0;j<m;j++){const l=b[j];
for(let t=0;t+l<=n;t++){
if(NE[t+l]-NE[t]!==0)continue;
if(t>0&&s[t-1]===1)continue;
if(t===0?j!==0:!L[(t-1)*w+j])continue;
const e=t+l;
if(e===n?j+1!==m:(s[e]===1||!R[(e+1)*w+j+1]))continue;
for(let p=t;p<e;p++)PF[p]=1;}}
for(let p=0;p<n;p++){if(s[p]!==0)continue;
if(PE[p]&&!PF[p])o[p]=2;else if(PF[p]&&!PE[p])o[p]=1;else if(!PE[p]&&!PF[p])return null;}
return o;
}
function P(g,W,H,r,c,a,b){
const A=new Uint8Array(H),B=new Uint8Array(W),q=[],z=[];
for(const y of a)if(!A[y]){A[y]=1;q.push(y);}
for(const x of b)if(!B[x]){B[x]=1;z.push(x);}
const l=new Int8Array(Math.max(W,H));
while(q.length||z.length){
while(q.length){
const y=q.pop();A[y]=0;
for(let x=0;x<W;x++)l[x]=g[y*W+x];
const d=S(r[y],l.subarray(0,W));
if(d===null)return false;
for(let x=0;x<W;x++)if(d[x]!==0&&g[y*W+x]===0){g[y*W+x]=d[x];if(!B[x]){B[x]=1;z.push(x);}}
}
while(z.length){
const x=z.pop();B[x]=0;
for(let y=0;y<H;y++)l[y]=g[y*W+x];
const d=S(c[x],l.subarray(0,H));
if(d===null)return false;
for(let y=0;y<H;y++)if(d[y]!==0&&g[y*W+x]===0){g[y*W+x]=d[y];if(!A[y]){A[y]=1;q.push(y);}}
}
}
return true;
}
let N=0;
const K=500;
function T(g,W,H,r,c){
let e=1/0,x=-1,y=-1;
for(let j=0;j<H;j++){let u=0;for(let i=0;i<W;i++)if(g[j*W+i]===0)u++;if(u>0&&u<e){e=u;y=j;x=-1;}}
for(let i=0;i<W;i++){let u=0;for(let j=0;j<H;j++)if(g[j*W+i]===0)u++;if(u>0&&u<e){e=u;x=i;y=-1;}}
if(e===1/0)return true;
if(x===-1){for(let i=0;i<W;i++)if(g[y*W+i]===0){x=i;break;}}
else{for(let j=0;j<H;j++)if(g[j*W+x]===0){y=j;break;}}
if(++N>K)return false;
for(const v of[1,2]){
const h=g.slice();h[y*W+x]=v;
if(!P(h,W,H,r,c,[y],[x]))continue;
if(T(h,W,H,r,c)){g.set(h);return true;}
}
return false;
}
for(const id of readdirSync(I).sort()){
const t=readFileSync(join(I,id,'puzzle.txt'),'utf8').trim().split('\n');
const[W,H]=t[0].split(' ').map(Number);
const q=l=>l.trim()==='0'?[]:l.trim().split(' ').map(Number);
const r=t.slice(1,1+H).map(q),c=t.slice(1+H,1+H+W).map(q);
const g=new Int8Array(W*H),a=[],b=[];
for(let y=0;y<H;y++)a.push(y);
for(let x=0;x<W;x++)b.push(x);
N=0;
if(P(g,W,H,r,c,a,b))T(g,W,H,r,c);
const o=[];
for(let y=0;y<H;y++){let s='';for(let x=0;x<W;x++)s+=g[y*W+x]===1?'#':'.';o.push(s);}
mkdirSync(join(O,id),{recursive:true});
writeFileSync(join(O,id,'solution.txt'),o.join('\n')+'\n');
}
