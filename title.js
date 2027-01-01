// The front page: four shrouded guests at a table. The picture is still, so this file bends it a little every moment:
// each guest breathes, sways and turns, smoke and dust drift between them, and the candles flicker.
import * as T from 'three';
import { play, voiceAs } from './sound.js';
const FS = `varying vec2 v; uniform sampler2D pic; uniform float time,asp,ready,flash,stir; uniform vec2 mouse; uniform vec4 eyes;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n(p); p=mat2(1.6,1.2,-1.2,1.6)*p+7.3; a*=.5; } return s; }
float el(vec2 p,vec2 c,vec2 r){ vec2 q=(p-c)/r; return exp(-dot(q,q)); }
// Smooth enlarging, so the picture stays clean on a big screen
vec3 tx(vec2 u){ vec2 s=vec2(740.,493.),p=u*s-.5,f=fract(p),i=floor(p); vec2 a=f*f*(3.-2.*f); vec3 c=texture2D(pic,(i+.5+mix(f,a,.55))/s).rgb; vec2 e=.9/s; vec3 b=(texture2D(pic,u+vec2(e.x,0.)).rgb+texture2D(pic,u-vec2(e.x,0.)).rgb+texture2D(pic,u+vec2(0.,e.y)).rgb+texture2D(pic,u-vec2(0.,e.y)).rgb)*.25; return max(c+(c-b)*.75,0.); }
// One guest: head h, chest b, their own rhythm k
vec2 guest(vec2 p,vec2 hd,vec2 bd,float k,float on){ float t=time*(.55+k*.07)+k*2.1; float sw=sin(t)*.0065+sin(t*.43+k)*.006; float nod=sin(t*.7+k*1.7)*.0055; float br=sin(time*1.05+k*1.9); float H=el(p,hd,vec2(.075,.12)), B=el(p,bd,vec2(.105,.19)); vec2 o=vec2(0.); o+=H*vec2(sw*1.5+on*(p.y-hd.y)*.16,nod+on*.012); o+=B*vec2(sw*.55,0.); o+=B*(p-bd)*vec2(.028,.02)*br; o.x+=B*sin(p.y*46.-time*1.1+k*2.)*.0011; return o; }
void main(){ float pa=740./493.; vec2 u=v; float zoom=1.05+sin(time*.07)*.012; if(asp>pa) u.y=(u.y-.5)*pa/asp+.5+.02; else u.x=(u.x-.5)*asp/pa+.5+mix(.0,.0,ready); u=(u-.5)/zoom+.5+mouse*vec2(-.008,.006); vec2 p=vec2(u.x,1.-u.y);
  vec2 d=guest(p,vec2(.237,.27),vec2(.2,.5),0.,stir==1.?1.:0.)+guest(p,vec2(.472,.31),vec2(.475,.49),1.,stir==2.?1.:0.)+guest(p,vec2(.622,.24),vec2(.635,.37),2.,stir==3.?1.:0.)+guest(p,vec2(.81,.31),vec2(.835,.52),3.,stir==4.?1.:0.);
  float desk=smoothstep(.565,.60,p.y)*smoothstep(.19,.24,p.x)*smoothstep(.81,.77,p.x); d*=1.-desk; vec2 q=u-vec2(d.x,-d.y); vec3 c=tx(clamp(q,.001,.999));
  vec2 sp=vec2(p.x*pa,p.y); float s1=fb(sp*2.3+vec2(time*.035,time*.02)), s2=fb(sp*4.1-vec2(time*.055,-time*.03)+s1*1.6), low=smoothstep(.2,1.,p.y); float sm=smoothstep(.42,.95,s1*.75+s2*.5); float beam=exp(-pow((p.x-.52-(p.y*.02))/(.13+p.y*.16),2.))*(1.-p.y*.72)*(.85+.15*sin(time*.6)+.06*sin(time*7.)); vec3 smoke=vec3(.27,.34,.36);
  c+=smoke*sm*(.12+.5*beam+.26*low)*.62; c+=smoke*beam*.055; float roll=smoothstep(.45,.9,fb(vec2(sp.x*2.-time*.09,p.y*7.)+s2*.8))*exp(-pow((p.y-.585)/.055,2.))*smoothstep(.16,.3,p.x)*smoothstep(.86,.72,p.x); c+=vec3(.4,.43,.4)*roll*.3;
  for(int i=0;i<3;i++){ vec2 cp=i==0?vec2(.4935,.197):i==1?vec2(.531,.197):vec2(.543,.249); float fl=.7+.3*n(vec2(time*7.+float(i)*9.,float(i)))+.12*sin(time*17.+float(i)); vec2 w=(p-cp)*vec2(pa,1.); w.x+=(n(vec2(time*3.+float(i)*4.,2.))-.5)*.006*smoothstep(.0,-.02,w.y); c+=vec3(1.,.5,.13)*fl*(.0011/(dot(w,w)*7.+.0011))*.95+vec3(.5,.2,.05)*fl*exp(-dot(w,w)*160.)*.28; }
  float g=0.; vec2 e0=vec2(.247,.345),e1=vec2(.4665,.352),e2=vec2(.607,.283),e3=vec2(.792,.352); for(int i=0;i<4;i++){ vec2 e=i==0?e0:i==1?e1:i==2?e2:e3; float on=i==0?eyes.x:i==1?eyes.y:i==2?eyes.z:eyes.w; for(int k=0;k<2;k++){ vec2 w=(p+vec2(d.x,d.y)*-1.-e-vec2((float(k)-.5)*.019,0.))*vec2(pa,1.); g+=on*(.000022/(dot(w,w)+.000022)+.16*exp(-dot(w,w)*5200.)); } } c+=vec3(1.,.12,.04)*g*1.25;
  for(int L=0;L<4;L++){ float fL=float(L),z=9.+fL*8.; vec2 a=sp*z+vec2(sin(time*.21+fL)*.8+time*(.05+fL*.03),time*(.12+fL*.035)*(mod(fL,2.)<.5?1.:-.6)+sin(time*.33+fL*2.)*.5), i=floor(a), f=fract(a)-.5; vec2 o=(vec2(h(i+fL*3.),h(i+7.+fL))-.5)*.7; float r=h(i+13.+fL), tw=.5+.5*sin(time*(1.+r*2.)+r*40.); float dt=smoothstep(.055+r*.05,.0,length(f-o))*step(.62,r)*tw; c+=vec3(.62,.66,.6)*dt*(.1+beam*1.1+.12*low)*(.6-fL*.09); }
  c+=flash*vec3(.22,.28,.33)*(.4+c*2.4); vec2 vg=v-.5; c*=1.-dot(vg,vg)*1.15; float l=dot(c,vec3(.3,.59,.11)); c=mix(c,mix(vec3(l),c,.9)*vec3(.9,1.02,1.07),.7); c+=(h(gl_FragCoord.xy+fract(time)*91.)-.5)*.03; gl_FragColor=vec4(c*ready,1.); }`;
const LINES = [['Hello...', 'ghost', 1], ['Sit with us.', 'ghost', 4], ['There is an empty chair.', 'ghost', 2], ['We have been waiting for you.', 'ghost', 3], ['Do not look behind you.', 'ghost', 1], ['Stay.', 'ghost', 4], ['Hello? Hello?', 'ghost', 2]];
export class Front {
  constructor(rd, caption) {
    this.rd = rd; this.say = caption; this.t = 0; this.u = { pic: { value: null }, time: { value: 0 }, asp: { value: 1 }, ready: { value: 0 }, flash: { value: 0 }, stir: { value: 0 }, mouse: { value: new T.Vector2() }, eyes: { value: new T.Vector4() } }; this.m = new T.Vector2();
    this.s0 = new T.Scene(); const q = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: this.u, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: FS, depthTest: false, depthWrite: false })); q.frustumCulled = false; this.s0.add(q); this.c0 = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    new T.TextureLoader().load('tex-table.webp', (t) => { t.colorSpace = T.NoColorSpace; t.minFilter = t.magFilter = T.LinearFilter; t.generateMipmaps = false; this.u.pic.value = t; this.on = 1; }, undefined, () => { this.on = 1; });
    addEventListener('pointermove', (e) => this.m.set(e.clientX / innerWidth - .5, .5 - e.clientY / innerHeight)); this.wait = 6; this.turn = 0; this.eye = [0, 0, 0, 0]; this.bolt = 9;
  }
  step(dt, menu) {
    this.t += dt; const u = this.u; u.time.value = this.t; u.asp.value = innerWidth / innerHeight; if (this.on) { const n = performance.now(); u.ready.value = Math.min(1, u.ready.value + Math.min(.5, (n - (this.r0 ??= n)) / 1000) * .9); this.r0 = n; } u.mouse.value.lerp(this.m, Math.min(1, dt * 2.5)); this.wait -= dt; this.turn -= dt; if (this.turn <= 0) u.stir.value = 0; this.bolt -= dt; if (this.bolt < 0) { this.bolt = 13 + Math.random() * 16; play('thunder'); } u.flash.value = this.bolt > .1 && this.bolt < .5 ? (Math.random() < .6 ? 1 : .2) : 0;
    const e = u.eyes.value; ['x', 'y', 'z', 'w'].forEach((k, i) => { e[k] += (this.eye[i] - e[k]) * Math.min(1, dt * 2.4); });
    if (this.wait < 0) { this.wait = 6.5 + Math.random() * 6; const [t, who, n] = LINES[this.n = ((this.n ?? -1) + 1) % LINES.length]; this.eye = [0, 0, 0, 0]; this.eye[n - 1] = 1; u.stir.value = n; this.turn = 2.6; setTimeout(() => { this.eye = [0, 0, 0, 0]; }, 3400); if (menu) { this.say(t); play('whisper'); voiceAs(t, who); } }
  }
  draw() { const r = this.rd; r.setRenderTarget(null); const a = r.autoClear; r.autoClear = false; r.clear(); r.render(this.s0, this.c0); r.autoClear = a; }
}
