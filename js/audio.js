/**
 * TRÌNH PHÁT NHẠC NỀN (BẬT / TẮT)
 * ------------------------------------------------------------------
 * Nếu có đường dẫn MP3 trong MODEL_PROFILE.audio.audioUrl, trình phát sẽ dùng
 * tệp nhạc đó. Nếu để trống, Web Audio API sẽ tạo giai điệu ambient piano trầm
 * ấm, nhẹ nhàng mang tinh thần tạp chí thời trang cao cấp (không cần tải tệp ngoài).
 */

window.AmbientAudioPlayer = class AmbientAudioPlayer {
  constructor(config = {}) {
    this.audioUrl = (config.audioUrl || '').trim();
    this.trackTitle = config.trackTitle || 'Nhạc nền';
    this.isPlaying = false;
    this.ctx = null;
    this.masterGain = null;
    this.timerId = null;
    this.htmlAudio = null;
    this.chordIndex = 0;

    if (this.audioUrl) {
      this.htmlAudio = new Audio(this.audioUrl);
      this.htmlAudio.loop = true;
      this.htmlAudio.volume = 0.28;
      this.htmlAudio.preload = 'none';
    }

    // Vòng hợp âm ambient tinh tế (Fmaj7 - Dm7 - Em7 - Am9)
    this.chords = [
      [174.61, 220.0, 261.63, 329.63, 392.0],
      [146.83, 220.0, 261.63, 329.63, 349.23],
      [164.81, 246.94, 293.66, 392.0, 493.88],
      [110.0, 196.0, 246.94, 261.63, 329.63],
    ];
  }

  _initContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;

    // Bộ lọc low-pass dịu mắt/tai tạo không gian ấm áp
    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.value = 1150;
    this.filter.Q.value = 0.8;

    this.filter.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);
  }

  _playChord() {
    if (!this.isPlaying || !this.ctx || !this.filter) return;
    const now = this.ctx.currentTime;
    const chord = this.chords[this.chordIndex % this.chords.length];
    this.chordIndex += 1;

    // Lớp nền ấm (pad)
    chord.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq * (idx === 0 ? 0.5 : 1), now);
      osc.detune.setValueAtTime((idx % 2 === 0 ? 1 : -1) * 3.5, now);

      const peak = idx === 0 ? 0.08 : 0.028;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 2.1 + idx * 0.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 7.2);

      osc.connect(gain);
      gain.connect(this.filter);
      osc.start(now);
      osc.stop(now + 7.5);
    });

    // Nốt giai điệu rải nhẹ (felt piano texture)
    const melodyNotes = [chord[2] * 2, chord[4], chord[3] * 2];
    melodyNotes.forEach((freq, i) => {
      const start = now + 0.8 + i * 1.45;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.045, start + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 3.2);

      osc.connect(gain);
      gain.connect(this.filter);
      osc.start(start);
      osc.stop(start + 3.4);
    });
  }

  async toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      await this.play();
    }
    return this.isPlaying;
  }

  async play() {
    if (this.htmlAudio) {
      try {
        await this.htmlAudio.play();
        this.isPlaying = true;
      } catch {
        this.isPlaying = false;
      }
      return;
    }

    this._initContext();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    this.isPlaying = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.45, now + 1.2);

    this._playChord();
    this.timerId = window.setInterval(() => this._playChord(), 5400);
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.htmlAudio) {
      this.htmlAudio.pause();
      return;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
    }
  }
}
