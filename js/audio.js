/**
 * Audio Engine for Safety Sign Matters
 * Uses Web Audio API for synthetic SFX, Web Speech API for voiceover,
 * and a local audio file for optional background music.
 */

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
    this.isVoiceMuted = false;
    this.bgmAudio = new Audio("assets/backsound.mp3?v=20261202");
    this.bgmAudio.loop = true;
    this.bgmAudio.preload = "auto";
    this.bgmVolume = 0.08;
    this.bgmAudio.volume = this.bgmVolume;
    this.isBgmEnabled = true;
    this.isBgmPlaying = false;
    this.isBgmStarting = false;
    this.isBgmDucked = false;
    this.bgmAudio.addEventListener("play", () => {
      this.isBgmPlaying = true;
    });
    this.bgmAudio.addEventListener("pause", () => {
      this.isBgmPlaying = false;
    });
    this.bgmAudio.addEventListener("error", () => {
      console.error("Backsound gagal dimuat.", this.bgmAudio.error);
    });
    this.speechSynth = window.speechSynthesis || null;
    this.currentUtterance = null;
    this.initContext();
  }

  playBackgroundMusic() {
    if (!this.isBgmEnabled || this.isBgmPlaying || this.isBgmStarting) {
      return Promise.resolve(this.isBgmPlaying);
    }

    this.isBgmStarting = true;
    let playRequest;
    try {
      playRequest = this.bgmAudio.play();
    } catch (error) {
      this.isBgmStarting = false;
      console.error("Backsound tidak dapat diputar.", error);
      return Promise.resolve(false);
    }

    return Promise.resolve(playRequest).then(
      () => {
        this.isBgmStarting = false;
        if (!this.isBgmEnabled) {
          this.bgmAudio.pause();
          return false;
        }
        return true;
      },
      error => {
        this.isBgmStarting = false;
        if (!error || error.name !== "NotAllowedError") {
          console.error("Backsound tidak dapat diputar.", error);
        }
        return false;
      }
    );
  }

  toggleBackgroundMusic() {
    this.isBgmEnabled = !this.isBgmEnabled;
    if (this.isBgmEnabled) {
      this.playBackgroundMusic();
    } else {
      this.bgmAudio.pause();
    }
    return this.isBgmEnabled;
  }

  setBackgroundDucked(ducked) {
    this.isBgmDucked = ducked;
    this.bgmAudio.volume = ducked ? this.bgmVolume * 0.12 : this.bgmVolume;
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      const resume = () => {
        this.ctx.resume();
        document.removeEventListener('click', resume);
        document.removeEventListener('touchstart', resume);
      };
      document.addEventListener('click', resume);
      document.addEventListener('touchstart', resume);
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.speechSynth && this.isMuted) {
      this.speechSynth.cancel();
      this.setBackgroundDucked(false);
    }
    return this.isMuted;
  }

  // SFX-1: Click (crisp tactile click)
  playClick() {
    if (this.isMuted || !this.ctx) return;
    this.initContext();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(120, this.ctx.currentTime + 0.05);

    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  }

  // SFX-2: Correct answer (bright ascending chime C5 -> E5 -> G5)
  playCorrect() {
    if (this.isMuted || !this.ctx) return;
    this.initContext();
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.1);
      
      gain.gain.setValueAtTime(0.001, this.ctx.currentTime + idx * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.25, this.ctx.currentTime + idx * 0.1 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.1 + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + idx * 0.1);
      osc.stop(this.ctx.currentTime + idx * 0.1 + 0.25);
    });
  }

  // SFX-3: Wrong answer (gentle descending tone G4 -> Eb4)
  playWrong() {
    if (this.isMuted || !this.ctx) return;
    this.initContext();
    const notes = [392.00, 311.13]; // G4, Eb4
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      
      // Filter to make it soft, not harsh
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(450, this.ctx.currentTime);

      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.14);
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.14 + 0.25);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + idx * 0.14);
      osc.stop(this.ctx.currentTime + idx * 0.14 + 0.25);
    });
  }

  // SFX-4: Slide transition (subtle soft whoosh)
  playSlide() {
    if (this.isMuted || !this.ctx) return;
    this.initContext();
    const bufferSize = this.ctx.sampleRate * 0.18;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(800, this.ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(250, this.ctx.currentTime + 0.18);
    filter.Q.value = 2.0;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.18);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start();
  }

  // SFX-5: Zone/Task Completed Fanfare
  playSuccess() {
    if (this.isMuted || !this.ctx) return;
    this.initContext();
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.12);

      gain.gain.setValueAtTime(0.001, this.ctx.currentTime + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.3, this.ctx.currentTime + idx * 0.12 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.12 + 0.45);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + idx * 0.12);
      osc.stop(this.ctx.currentTime + idx * 0.12 + 0.45);
    });
  }

  // SFX-6: Soft warning alarm (pulsing two-tone, 2 seconds)
  playAlarm(durationSeconds = 2) {
    if (this.isMuted || !this.ctx) return;
    this.initContext();
    const startTime = this.ctx.currentTime;
    const pulses = 4;
    const pulseLen = durationSeconds / pulses;

    for (let i = 0; i < pulses; i++) {
      const t = startTime + i * pulseLen;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, t);
      osc.frequency.setValueAtTime(660, t + pulseLen * 0.5);

      gain.gain.setValueAtTime(0.12, t);
      gain.gain.setValueAtTime(0.12, t + pulseLen * 0.85);
      gain.gain.exponentialRampToValueAtTime(0.001, t + pulseLen);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + pulseLen);
    }
  }

  // Forklift emergency brake sound
  playBrake() {
    if (this.isMuted || !this.ctx) return;
    this.initContext();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(2200, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(400, this.ctx.currentTime + 0.5);

    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.5);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.5);
  }

  // Spray sound for APAR simulation
  playExtinguisherSpray(duration = 1.2) {
    if (this.isMuted || !this.ctx) return;
    this.initContext();
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1200, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.01, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.2, this.ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime + duration - 0.2);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start();
  }

  // Optional Indonesian Voiceover synthesis via Web Speech API
  speak(text) {
    if (this.isMuted || !this.speechSynth) return;
    try {
      this.speechSynth.cancel();
      this.setBackgroundDucked(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.onend = () => this.setBackgroundDucked(false);
      utterance.onerror = () => this.setBackgroundDucked(false);
      const voices = this.speechSynth.getVoices();
      const isIndonesianVoice = voice => /^id(?:-|$)/i.test(voice.lang);
      const maleVoicePattern = /\b(?:male|man|david|mark|james|daniel|alex|fred|tom|henry|jorge|juan|ravi|ardi|andika|rendi|raka|dimas|agus|bima)\b/i;
      const idMaleVoice = voices.find(voice =>
        isIndonesianVoice(voice) && maleVoicePattern.test(voice.name)
      );
      const maleVoice = voices.find(voice =>
        maleVoicePattern.test(voice.name) || /^(male|masculine)$/i.test(voice.gender || '')
      );
      const idVoice = voices.find(isIndonesianVoice);
      const selectedVoice = idMaleVoice || maleVoice || idVoice;
      if (selectedVoice) utterance.voice = selectedVoice;
      this.currentUtterance = utterance;
      this.speechSynth.speak(utterance);
    } catch (e) {
      this.setBackgroundDucked(false);
      console.warn('SpeechSynthesis error:', e);
    }
  }

  stopVoice() {
    if (this.speechSynth) {
      this.speechSynth.cancel();
    }
    this.setBackgroundDucked(false);
  }
}

// Global audio instance
window.audioEngine = new AudioEngine();
