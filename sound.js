// Every sound is made live by the browser. There are no recordings.
let C, out, sfx, amb, nb, riverG, windG, windF, droneG, chaseG, chaseT = 0, beat = 0; export const vol = { sfx: .9, amb: .7, voice: 1 };
export function unlock() {
  if (C) { C.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; C = new A(); out = C.createDynamicsCompressor(); out.connect(C.destination); sfx = C.createGain(); amb = C.createGain(); sfx.connect(out); amb.connect(out); setVol();
  nb = C.createBuffer(1, C.sampleRate * 2, C.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const w = C.createBufferSource(); w.buffer = nb; w.loop = true; windF = C.createBiquadFilter(); windF.type = 'bandpass'; windF.frequency.value = 300; windF.Q.value = 2.5; windG = C.createGain(); windG.gain.value = .12; w.connect(windF); windF.connect(windG); windG.connect(amb); w.start();
  { const r = C.createBufferSource(), f = C.createBiquadFilter(), l = C.createOscillator(), lg = C.createGain(); r.buffer = nb; r.loop = true; r.playbackRate.value = .7; f.type = 'lowpass'; f.frequency.value = 620; f.Q.value = .8; l.frequency.value = .23; lg.gain.value = 190; l.connect(lg); lg.connect(f.frequency); l.start(); riverG = C.createGain(); riverG.gain.value = 0; r.connect(f); f.connect(riverG); riverG.connect(amb); r.start(); }
  droneG = C.createGain(); droneG.gain.value = .13; droneG.connect(amb); const lp = C.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 210; lp.connect(droneG); [41.2, 43.6, 61.9, 82.9].forEach((f, i) => { const o = C.createOscillator(), l = C.createOscillator(), g = C.createGain(); o.type = i % 2 ? 'sawtooth' : 'triangle'; o.frequency.value = f; l.frequency.value = .05 + i * .031; g.gain.value = f * .012; l.connect(g); g.connect(o.frequency); o.connect(lp); o.start(); l.start(); });
  chaseG = C.createGain(); chaseG.gain.value = 0; chaseG.connect(amb);
}
export function setVol() { if (C) { sfx.gain.value = vol.sfx; amb.gain.value = vol.amb; } }
export function listener(x, y, z, yaw) { if (!C) return; const l = C.listener, f = [-Math.sin(yaw), 0, -Math.cos(yaw)]; if (l.positionX) { l.positionX.value = x; l.positionY.value = y; l.positionZ.value = z; l.forwardX.value = f[0]; l.forwardY.value = 0; l.forwardZ.value = f[2]; l.upX.value = 0; l.upY.value = 1; l.upZ.value = 0; } else { l.setPosition(x, y, z); l.setOrientation(...f, 0, 1, 0); } }
const spot = (p, ref = 2.2) => { if (!p) return sfx; const n = C.createPanner(); n.panningModel = 'HRTF'; n.distanceModel = 'inverse'; n.refDistance = ref; n.rolloffFactor = 1.5; n.positionX ? (n.positionX.value = p[0], n.positionY.value = p[1], n.positionZ.value = p[2]) : n.setPosition(...p); n.connect(sfx); return n; };
const env = (t, a, v, d, o) => { const g = C.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); g.connect(o); return g; };
const noise = (t, d, f, q, v, o, type = 'bandpass', to, a = .004) => { const s = C.createBufferSource(), b = C.createBiquadFilter(); s.buffer = nb; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + d + a); s.connect(b); b.connect(env(t, a, v, d, o)); s.start(t, Math.random()); s.stop(t + a + d + .05); };
const tone = (t, f, to, d, v, o, type = 'sine', a = .004) => { const s = C.createOscillator(); s.type = type; s.frequency.setValueAtTime(f, t); if (to) s.frequency.exponentialRampToValueAtTime(to, t + d + a); s.connect(env(t, a, v, d, o)); s.start(t); s.stop(t + a + d + .05); return s; };
export function play(n, p, k = 1) {
  if (!C) return; const t = C.currentTime + .005, o = spot(p, { bell: 3.5, cry: 3, gun: 8, wstep: 2.6, thunder: 30 }[n]), R = Math.random;
  if (n === 'step') { noise(t, .07, k === 2 ? 900 : 260, .8, k === 0 ? .1 : .32, o, k === 2 ? 'bandpass' : 'lowpass'); if (k === 1 && R() < .12) { const c = tone(t + .03, 240 + R() * 160, 180, .22, .05, o, 'sawtooth', .05); c.frequency.setValueAtTime(330, t + .12); } }
  else if (n === 'wstep') { tone(t, 75, 34, .22, .9, o); noise(t, .12, 180, .7, .7, o, 'lowpass'); noise(t + .13, .22, 3200, 9, .07, o); }
  else if (n === 'drag') noise(t, .5, 2300, 6, .12, o, 'bandpass', 1500, .15);
  else if (n === 'bell') { const f = 146 * k; [1, 2.02, 2.41, 3.05, 4.2, 5.43].forEach((r, i) => tone(t, f * r * (1 + (i % 2) * .012), 0, 2.6 / (1 + i * .55), .5 / (1 + i * .8), o)); noise(t, .05, 2400, 3, .35, o); }
  else if (n === 'creak') { const s = C.createOscillator(), b = C.createBiquadFilter(), L = .75; s.type = 'sawtooth'; s.frequency.setValueAtTime(70 * k, t); for (let i = 1; i < 9; i++) s.frequency.linearRampToValueAtTime((60 + R() * 90) * k, t + i * L / 9); b.type = 'bandpass'; b.Q.value = 11; b.frequency.setValueAtTime(700, t); b.frequency.linearRampToValueAtTime(1500, t + L); s.connect(b); b.connect(env(t, .06, .55, L, o)); s.start(t); s.stop(t + L + .2); noise(t, .06, 420, 1, .3, o); }
  else if (n === 'slam') { tone(t, 110, 36, .3, 1, o, 'triangle'); noise(t, .2, 500, .6, .9, o, 'lowpass'); }
  else if (n === 'locked') { for (let i = 0; i < 3; i++) noise(t + i * .09, .04, 1500, 4, .4, o); tone(t, 180, 120, .08, .2, o, 'square'); }
  else if (n === 'unlock') { noise(t, .04, 2600, 5, .5, o); tone(t + .12, 320, 210, .09, .3, o, 'square'); noise(t + .12, .07, 1100, 3, .6, o); }
  else if (n === 'pick') { [1480, 1980].forEach((f, i) => tone(t + i * .07, f, 0, .2, .1, o, 'triangle')); noise(t, .06, 3000, 2, .15, o); }
  else if (n === 'paper') { for (let i = 0; i < 4; i++) noise(t + i * .05, .07, 3600 + R() * 1500, 1.2, .18, o); }
  else if (n === 'gun') { noise(t, .28, 1900, .3, 1.5, o, 'lowpass', 160); tone(t, 170, 32, .28, 1.2, o, 'triangle'); noise(t + .1, .9, 500, .4, .22, o, 'lowpass', 90, .05); }
  else if (n === 'click') noise(t, .03, 2800, 5, .4, o);
  else if (n === 'glass') { for (let i = 0; i < 9; i++) tone(t + R() * .12, 2200 + R() * 4200, 0, .12 + R() * .3, .12, o); noise(t, .2, 5200, .7, .6, o, 'highpass'); noise(t + .05, 1.3, 520, .6, .9, o, 'lowpass', 150, .08); }
  else if (n === 'fire') noise(t, .4, 700 + R() * 900, .8, .22, o, 'bandpass', 300, .05);
  else if (n === 'swing') noise(t, .18, 500, 1.2, .4, o, 'bandpass', 1500, .05);
  else if (n === 'chop') { noise(t, .1, 900, .8, 1, o); tone(t, 200, 70, .13, .8, o, 'triangle'); for (let i = 0; i < 3; i++) noise(t + .06 + R() * .15, .05, 1600 + R() * 900, 3, .4, o); }
  else if (n === 'groan') { const s = tone(t, 88, 52, 1.5, .6, o, 'sawtooth', .1); s.frequency.setValueAtTime(100, t + .3); [146, 351].forEach((f) => tone(t, f * 1.01, 0, 2, .25, o)); }
  else if (n === 'cry') { const s = C.createOscillator(), L = 1.7 + R(), f = 430 + R() * 90; s.type = 'sawtooth'; s.frequency.setValueAtTime(f, t); s.frequency.linearRampToValueAtTime(f * 1.35, t + L * .25); s.frequency.linearRampToValueAtTime(f * .72, t + L); const v = C.createOscillator(), vg = C.createGain(); v.frequency.value = 5.5; vg.gain.value = 22; v.connect(vg); vg.connect(s.frequency); v.start(t); v.stop(t + L + .3); const g = env(t, .3, .55, L, o); [[760, 8, 1], [1250, 10, .5], [2700, 12, .2]].forEach(([a, q, m]) => { const b = C.createBiquadFilter(), x = C.createGain(); b.type = 'bandpass'; b.frequency.value = a; b.Q.value = q; x.gain.value = m; s.connect(b); b.connect(x); x.connect(g); }); s.start(t); s.stop(t + L + .4); noise(t + L * .9, .3, 1500, 1, .06, o, 'bandpass', 0, .1); }
  else if (n === 'scream') { [620, 655, 933, 1244].forEach((f, i) => { const s = tone(t, f, f * (1.5 + i * .12), .95, .34, o, 'sawtooth', .02); s.frequency.setValueAtTime(f * 1.9, t + .1); s.frequency.linearRampToValueAtTime(f * .8, t + 1); }); noise(t, .9, 2600, .5, .9, o, 'bandpass', 900); tone(t, 60, 26, 1, 1, o, 'triangle'); }
  else if (n === 'roar') { [146, 155, 296, 351, 412].forEach((f) => tone(t, f, f * .7, 1.2, .3, o, 'sawtooth', .01)); noise(t, 1, 420, .5, 1.1, o, 'lowpass'); play('bell', p, .7); }
  else if (n === 'sting') { [92, 97.5, 185, 196, 311].forEach((f) => tone(t, f, f * .96, 2.3, .13, amb, 'sawtooth', .02)); noise(t, .5, 200, .7, .4, amb, 'lowpass'); }
  else if (n === 'heart') { tone(t, 62, 38, .12, .8 * k, sfx); tone(t + .19, 54, 34, .14, .55 * k, sfx); }
  else if (n === 'whisper') { for (let i = 0; i < 9; i++) noise(t + i * .13 + R() * .05, .08 + R() * .06, 2200 + R() * 2600, 4, .13, o, 'bandpass', 0, .03); }
  else if (n === 'thunder') { noise(t, 2.6, 130, .4, 1.3, amb, 'lowpass', 45, .08); noise(t + .3, 1.7, 260, .4, .5, amb, 'lowpass', 70, .1); }
  else if (n === 'radio') { noise(t, .1, 2500, .9, .12, sfx); tone(t + .02, 1050, 0, .05, .06, sfx, 'square'); }
  else if (n === 'power') { const s = tone(t, 30, 100, 2.6, .5, o, 'sawtooth', .5); s.frequency.setValueAtTime(30, t); noise(t, .06, 3000, 1, .8, o); noise(t + .4, 2.4, 300, 1, .5, o, 'lowpass', 0, .4); }
  else if (n === 'chain') for (let i = 0; i < 12; i++) noise(t + i * .16, .05, 1700 + R() * 1500, 6, .5, o);
  else if (n === 'engine') { const s = tone(t, 38, 68, 3, .7, o, 'sawtooth', .3); s.frequency.setValueAtTime(24, t); noise(t, 3, 180, .6, .7, o, 'lowpass', 0, .4); }
  else if (n === 'dig') { for (let i = 0; i < 4; i++) noise(t + i * .2, .16, 500, .7, .6, o, 'lowpass'); }
  else if (n === 'breath') { noise(t, .26, 900, 1.1, .1 + .16 * k, sfx, 'bandpass', 1500, .16); noise(t + .4, .3, 620, 1.1, .08 + .13 * k, sfx, 'bandpass', 360, .06); }
  else if (n === 'pant') { for (let i = 0; i < 3; i++) { noise(t + i * .5, .2, 1000, 1, .26, sfx, 'bandpass', 1700, .12); noise(t + i * .5 + .26, .2, 640, 1, .2, sfx, 'bandpass', 340, .05); } }
  else if (n === 'hurt') { noise(t, .12, 320, .7, 1, sfx, 'lowpass'); tone(t, 130, 62, .2, .7, sfx, 'triangle'); const s = tone(t + .03, 210, 120, .26, .26, sfx, 'sawtooth', .02); s.frequency.setValueAtTime(230, t + .03); }
  else if (n === 'thud') { noise(t, .09, 420, .8, .9, o, 'lowpass'); tone(t, 150, 55, .13, .7, o, 'triangle'); }
  else if (n === 'clang') { [720, 1130, 1710, 2550].forEach((f, i) => tone(t, f * (.97 + R() * .06), 0, .35 / (1 + i * .4), .22, o, 'triangle')); noise(t, .05, 3000, 2, .6, o); }
  else if (n === 'parry') { [980, 1470, 2210, 3300].forEach((f, i) => tone(t, f, 0, .8 / (1 + i * .3), .2, sfx, 'triangle')); noise(t, .06, 4200, 1.5, .8, sfx); }
  else if (n === 'roll') { noise(t, .3, 420, .7, .5, sfx, 'bandpass', 200, .06); noise(t + .22, .1, 260, .7, .5, sfx, 'lowpass'); }
  else if (n === 'sigh') { noise(t, 1.1, 1300, 2, .5, o, 'bandpass', 420, .15); tone(t, 520, 190, 1.2, .16, o, 'sine', .1); tone(t, 660, 250, 1.1, .1, o, 'sine', .1); }
  else if (n === 'jinn') { for (let i = 0; i < 4; i++) { const s = tone(t + i * .07 + R() * .02, 340 + R() * 260, 190, .07, .2, o, 'sawtooth'); s.frequency.setValueAtTime(520 + R() * 300, t + i * .07); } noise(t, .3, 2100, 3, .16, o); }
  else if (n === 'squeal') { const s = tone(t, 900, 170, .55, .4, o, 'sawtooth', .01); s.frequency.linearRampToValueAtTime(1300, t + .12); noise(t, .5, 1500, .8, .4, o, 'bandpass', 300); }
  else if (n === 'orb') { tone(t, 90, 260, .5, .5, o, 'sawtooth', .05); noise(t, .6, 700, 1, .5, o, 'bandpass', 2200, .1); }
  else if (n === 'fizz') noise(t, .35, 2400, .8, .4, o, 'bandpass', 500);
  else if (n === 'ignite') { noise(t, .9, 500, .5, 1, o, 'lowpass', 2400, .12); noise(t + .1, 1.6, 900, .6, .4, o, 'bandpass', 400, .2); }
  else if (n === 'drink') { for (let i = 0; i < 3; i++) tone(t + i * .16, 210 + i * 25, 330, .07, .35, sfx, 'sine', .02); }
  else if (n === 'chime') [523, 784, 1047].forEach((f, i) => tone(t + i * .11, f, 0, .9, .1, sfx, 'triangle'));
  else if (n === 'splash') { noise(t, .5, 900, .6, .9, o, 'bandpass', 300, .02); noise(t + .15, .9, 1800, .7, .35, o, 'bandpass', 600, .1); for (let i = 0; i < 7; i++) tone(t + .2 + R() * .9, 500 + R() * 700, 260, .06, .1, o); }
  else if (n === 'hide') { noise(t, .12, 700, .8, .35, o); play('creak', p, 1.6); }
}
// Wind outside, drone inside, and a pulse that rises when something is chasing you
// A tired music box in three-four time for the dancers. In the last fight it speeds up and slips out of tune.
let boxT = 0, boxI = 0; const TUNE = [57, 0, 64, 62, 0, 60, 59, 0, 65, 64, 0, 0, 57, 0, 60, 65, 0, 64, 62, 59, 56, 57, 0, 0], BASS = [45, 45, 40, 40, 41, 38, 40, 45], hz = (m) => 440 * 2 ** ((m - 69) / 12); let boxOut;
function waltz(t, dt, fast) { boxT -= dt; if (boxT > 0) return; boxT = fast > 1 ? .23 : .4; if (!boxOut) { boxOut = C.createGain(); boxOut.gain.value = .5; boxOut.connect(amb); const d = C.createDelay(1), f = C.createGain(); d.delayTime.value = .37; f.gain.value = .42; boxOut.connect(d); d.connect(f); f.connect(d); f.connect(amb); } const i = boxI++ % 24, n = TUNE[i], w = 1 + (Math.random() - .5) * .006 * fast * fast; if (n) { tone(t, hz(n + 12) * w, 0, 1.3, .16, boxOut, 'sine'); tone(t, hz(n + 24) * w * 1.004, 0, .7, .06, boxOut, 'triangle'); } if (i % 3 === 0) tone(t, hz(BASS[i / 3]) * w, 0, 1.4, .24, boxOut, 'triangle'); else tone(t, hz(BASS[Math.floor(i / 3)] + (i % 3 === 1 ? 12 : 15)) * w, 0, .5, .07, boxOut, 'sine'); }
export function mood(outside, danger, dt, river = 0, ball = 0) {
  if (!C || C.state !== 'running') return; const t = C.currentTime; windG.gain.setTargetAtTime(outside ? .3 : .09, t, .8); riverG.gain.setTargetAtTime(river * (outside ? .34 : .14), t, .6); windF.frequency.setTargetAtTime(300 + Math.sin(t * .37) * 130 + Math.sin(t * 1.1) * 60, t, .4); droneG.gain.setTargetAtTime(.13 + danger * .13, t, .7); chaseG.gain.setTargetAtTime(danger > .6 ? .5 : 0, t, danger > .6 ? .2 : 1.2); chaseT -= dt; if (ball) waltz(t, dt, ball);
  if (danger > .6 && chaseT <= 0) { chaseT = .23; const b = beat++ % 8; tone(t, b % 4 === 0 ? 55 : 41, 30, .16, .9, chaseG, 'triangle'); if (b % 2) noise(t, .05, 3400, 2, .22, chaseG); if (b === 0 || b === 3) [233, 247].forEach((f) => tone(t, f, 0, .3, .1, chaseG, 'sawtooth')); }
}
// The brother on the walkie-talkie
let voice; export function speak(text, done) { play('radio'); try { if (!vol.voice || !window.speechSynthesis) return; voice ||= speechSynthesis.getVoices().find((v) => /en[-_]GB/i.test(v.lang) && /male|daniel|george|ryan/i.test(v.name) && !/female/i.test(v.name)) || speechSynthesis.getVoices().find((v) => /^en/i.test(v.lang)); const u = new SpeechSynthesisUtterance(text); if (voice) u.voice = voice; u.lang = 'en-GB'; u.rate = 1.02; u.pitch = .72; u.volume = vol.voice; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch { /* subtitles still show */ } }
export const hush = () => { try { speechSynthesis.cancel(); } catch { /* none */ } };
