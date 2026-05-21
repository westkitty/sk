export const SOUNDTRACK = [
  { title: "S'mores Katamari 01", src: "/assets/audio/music/smores-katamari-01.mp3" },
  { title: "S'mores Katamari 02", src: "/assets/audio/music/smores-katamari-02.mp3" },
  { title: "S'mores Katamari 03", src: "/assets/audio/music/smores-katamari-03.mp3" },
  { title: "S'mores Katamari 04", src: "/assets/audio/music/smores-katamari-04.mp3" },
  { title: "S'mores Katamari 05", src: "/assets/audio/music/smores-katamari-05.mp3" },
  { title: "S'mores Katamari 06", src: "/assets/audio/music/smores-katamari-06.mp3" },
  { title: "S'mores Katamari 07", src: "/assets/audio/music/smores-katamari-07.mp3" },
  { title: "S'mores Katamari 08", src: "/assets/audio/music/smores-katamari-08.mp3" }
];

export class AudioEngine {
  constructor(onMusicChange = () => {}) {
    this.context = null;
    this.enabled = true;
    this.windNode = null;
    this.windGain = null;
    this.lastMeowAt = 0;
    this.music = null;
    this.musicIndex = 0;
    this.musicStarted = false;
    this.onMusicChange = onMusicChange;
    this.musicVolume = 0.34;
    this.effectsVolume = 1;
    this.muted = false;
  }

  ensure() {
    if (!this.enabled) return null;
    if (!this.context) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) {
        this.enabled = false;
        return null;
      }
      this.context = new AudioContext();
      this.startAmbientWind();
    }
    if (this.context.state === 'suspended') this.context.resume();
    this.startSoundtrack();
    return this.context;
  }

  startSoundtrack() {
    if (this.musicStarted || !SOUNDTRACK.length) return;
    this.musicStarted = true;
    this.playMusicTrack(this.musicIndex);
  }

  playMusicTrack(index) {
    const track = SOUNDTRACK[index % SOUNDTRACK.length];
    if (!track) return;
    if (this.music) {
      this.music.pause();
      this.music.removeAttribute('src');
      this.music.load();
    }
    const music = new Audio(track.src);
    music.volume = this.getMusicOutputVolume();
    music.preload = 'auto';
    music.addEventListener('ended', () => {
      this.musicIndex = (this.musicIndex + 1) % SOUNDTRACK.length;
      this.playMusicTrack(this.musicIndex);
    }, { once: true });
    this.music = music;
    this.onMusicChange({ title: track.title, index: this.musicIndex + 1, total: SOUNDTRACK.length, playing: true });
    music.play().catch(() => {
      this.musicStarted = false;
      this.onMusicChange({ title: track.title, index: this.musicIndex + 1, total: SOUNDTRACK.length, playing: false });
    });
  }

  setOptions({ musicVolume = this.musicVolume, effectsVolume = this.effectsVolume, muted = this.muted } = {}) {
    this.musicVolume = musicVolume;
    this.effectsVolume = effectsVolume;
    this.muted = muted;
    if (this.music) this.music.volume = this.getMusicOutputVolume();
    if (this.windGain) this.windGain.gain.value = this.muted ? 0 : 0.018 * this.effectsVolume;
  }

  getMusicOutputVolume() {
    return this.muted ? 0 : this.musicVolume;
  }

  getEffectsOutputVolume(base) {
    return this.muted ? 0.0001 : Math.max(0.0001, base * this.effectsVolume);
  }

  playCollect(size = 'small') {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = size === 'large' ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(size === 'large' ? 110 : 460, now);
    osc.frequency.exponentialRampToValueAtTime(size === 'large' ? 60 : 820, now + 0.12);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(this.getEffectsOutputVolume(size === 'large' ? 0.22 : 0.12), now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (size === 'large' ? 0.24 : 0.13));
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  playMeow() {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (now - this.lastMeowAt < 4.5) return;
    this.lastMeowAt = now;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.12);
    osc.frequency.exponentialRampToValueAtTime(690, now + 0.23);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(this.getEffectsOutputVolume(0.035), now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.27);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.31);
  }

  startAmbientWind() {
    const ctx = this.context;
    if (!ctx || this.windNode) return;
    const bufferSize = 2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufferSize; i += 1) {
      last = last * 0.985 + (Math.random() * 2 - 1) * 0.015;
      data[i] = last;
    }
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    source.buffer = buffer;
    source.loop = true;
    filter.type = 'lowpass';
    filter.frequency.value = 480;
    gain.gain.value = this.getEffectsOutputVolume(0.018);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();
    this.windNode = source;
    this.windGain = gain;
  }

  dispose() {
    if (this.music) {
      this.music.pause();
      this.music.removeAttribute('src');
      this.music.load();
      this.music = null;
    }
    if (this.windNode) {
      this.windNode.stop();
      this.windNode = null;
      this.windGain = null;
    }
    if (this.context) {
      this.context.close();
      this.context = null;
    }
  }
}
