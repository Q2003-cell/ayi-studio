import {isPrague} from './valley.js';
import * as THREE from './three.js';

/* Pure Web Audio API — no external files. Speed-reactive wind,
   seagulls, waves, distant horn, church bells. */
export class AudioEngine {
  constructor() {
    this._ctx = null; this._nodes = {}; this._started = false;
  }
  _init() {
    if (this._ctx) return;
    const ctx = this._ctx = new (window.AudioContext || window.webkitAudioContext)();
    const master = ctx.createGain(); master.gain.value = 0.72; master.connect(ctx.destination);

    /* ---- wind / airflow ---- */
    const windBuf = this._noise(ctx, 2.0, 0.5, 44100 * 4);
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = windBuf; windSrc.loop = true; windSrc.start();
    const windFilt = ctx.createBiquadFilter(); windFilt.type = 'bandpass'; windFilt.frequency.value = 420;
    const windFilt2 = ctx.createBiquadFilter(); windFilt2.type = 'highpass'; windFilt2.frequency.value = 220;
    const windGain = ctx.createGain(); windGain.gain.value = 0.0;
    windSrc.connect(windFilt); windFilt.connect(windFilt2); windFilt2.connect(windGain); windGain.connect(master);

    /* ---- roof whistle (narrow band noise pitched higher) ---- */
    const whistleBuf = this._noise(ctx, 1.0, 0.8, 44100 * 2);
    const whistleSrc = ctx.createBufferSource();
    whistleSrc.buffer = whistleBuf; whistleSrc.loop = true; whistleSrc.start();
    const whistleFilt = ctx.createBiquadFilter(); whistleFilt.type = 'bandpass'; whistleFilt.frequency.value = 1800; whistleFilt.Q.value = 12;
    const whistleGain = ctx.createGain(); whistleGain.gain.value = 0.0;
    whistleSrc.connect(whistleFilt); whistleFilt.connect(whistleGain); whistleGain.connect(master);

    /* ---- ocean waves (low rumble) ---- */
    const waveBuf = this._noise(ctx, 0.6, 0.3, 44100 * 6);
    const waveSrc = ctx.createBufferSource();
    waveSrc.buffer = waveBuf; waveSrc.loop = true; waveSrc.start();
    const waveFilt = ctx.createBiquadFilter(); waveFilt.type = 'lowpass'; waveFilt.frequency.value = 240;
    const waveFilt2 = ctx.createBiquadFilter(); waveFilt2.type = 'peaking'; waveFilt2.frequency.value = 80; waveFilt2.gain.value = 8;
    const waveGain = ctx.createGain(); waveGain.gain.value = 0.14;
    waveSrc.connect(waveFilt); waveFilt.connect(waveFilt2); waveFilt2.connect(waveGain); waveGain.connect(master);

    this._nodes = { windFilt,windGain, whistleGain, waveGain, ctx, master };

    /* ---- periodic: seagulls ---- */
    if(!isPrague)this._scheduleGull(ctx, master);
    /* ---- periodic: distant ship horn ---- */
    if(isPrague){
      const chime=()=>{const t=ctx.currentTime+4.5;for(const dt of [0,.24])this._bell(ctx,t+dt,1096,master);setTimeout(chime,21500)};chime();
    }else this._scheduleHorn(ctx, master);
    /* ---- church bell at t=0 and every ~40 s ---- */
    this._scheduleBell(ctx, master);
  }

  _noise(ctx, amp, dc, len) {
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const w = (Math.random() * 2 - 1) * amp;
      lp = lp * dc + w * (1 - dc);
      d[i] = lp;
    }
    return buf;
  }

  _gullChirp(ctx, t, freq, master) {
    const osc = ctx.createOscillator(); osc.type = 'sine'; osc.frequency.setValueAtTime(freq, t);
    osc.frequency.linearRampToValueAtTime(freq * 1.6, t + 0.08);
    osc.frequency.linearRampToValueAtTime(freq * 0.85, t + 0.22);
    osc.frequency.linearRampToValueAtTime(freq * 1.1, t + 0.32);
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.055, t + 0.04);
    g.gain.linearRampToValueAtTime(0.04, t + 0.2);
    g.gain.linearRampToValueAtTime(0, t + 0.36);
    osc.connect(g); g.connect(master); osc.start(t); osc.stop(t + 0.4);
  }

  _scheduleGull(ctx, master) {
    const next = () => {
      const t = ctx.currentTime + 0.4 + Math.random() * 7;
      const n = 1 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) this._gullChirp(ctx, t + i * (0.3 + Math.random() * 0.4), 900 + Math.random() * 400, master);
      setTimeout(next, (t - ctx.currentTime + 1.5) * 1000);
    };
    next();
  }

  _scheduleHorn(ctx, master) {
    const next = () => {
      const t = ctx.currentTime + 12 + Math.random() * 22;
      const freq = 95 + Math.floor(Math.random() * 3) * 15;
      const osc = ctx.createOscillator(); osc.type = 'sawtooth'; osc.frequency.value = freq;
      const filt = ctx.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 350;
      const g = ctx.createGain(); g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.07, t + 0.5);
      g.gain.setValueAtTime(0.07, t + 2.5);
      g.gain.linearRampToValueAtTime(0, t + 3.2);
      osc.connect(filt); filt.connect(g); g.connect(master); osc.start(t); osc.stop(t + 3.5);
      setTimeout(next, (t - ctx.currentTime + 4) * 1000);
    };
    next();
  }

  _bell(ctx, t, freq, master) {
    const osc1 = ctx.createOscillator(); osc1.type = 'sine'; osc1.frequency.value = freq;
    const osc2 = ctx.createOscillator(); osc2.type = 'sine'; osc2.frequency.value = freq * 2.76;
    const osc3 = ctx.createOscillator(); osc3.type = 'sine'; osc3.frequency.value = freq * 5.4;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.09, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 3.8);
    for (const o of [osc1, osc2, osc3]) { o.connect(g); o.start(t); o.stop(t + 4); }
    g.connect(master);
  }

  _scheduleBell(ctx, master) {
    const strikes = isPrague?[0,1,3]:[0,1,2,3,4,5];       // 6 strokes ~ 7 am
    const freq = isPrague?369.99:480;
    const t0 = ctx.currentTime + 0.5;
    strikes.forEach((i) => this._bell(ctx, t0 + i * 0.95, freq, master));
    setTimeout(() => this._scheduleBell(ctx, master), 42000);
  }

  /** Call once from a user gesture to unlock AudioContext. */
  start() {
    if (this._started) return;
    this._started = true;
    this._init();
    if (this._ctx.state === 'suspended') this._ctx.resume();
  }

  /** Update every frame with current flight speed (m/s) and sea-level dist. */
  update(speed, seaDist) {
    if (!this._ctx) return;
    const { windGain, whistleGain, waveGain } = this._nodes;
    const spd = Math.max(speed, 0);
    const wv = Math.min(spd / 36, 1);
    this._nodes.windFilt.frequency.setTargetAtTime(260+1150*wv,this._ctx.currentTime,.35);
    windGain.gain.setTargetAtTime(wv * 0.38 + 0.03, this._ctx.currentTime, 0.3);
    whistleGain.gain.setTargetAtTime(wv * 0.14, this._ctx.currentTime, 0.25);
    const waveFade = Math.max(0, 1 - seaDist / 280);
    waveGain.gain.setTargetAtTime(0.06 + waveFade * (isPrague?.094:.22), this._ctx.currentTime, 0.8);
  }
}
