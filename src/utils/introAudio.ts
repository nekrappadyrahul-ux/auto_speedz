import { INTRO_MEDIA } from '../config/media';

/**
 * Muted-by-default intro audio controller.
 * Uses user-supplied MP3s when present in public/audio/, and otherwise
 * synthesizes an engine start, turbo idle, drift tyre screech, and cabin chime
 * via Web Audio API only after explicit user interaction ("Sound On").
 */
export class IntroAudioController {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private engineOsc: OscillatorNode | null = null;
  private subOsc: OscillatorNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  private driftNoise: AudioBufferSourceNode | null = null;
  private driftGain: GainNode | null = null;
  private customEngineEl: HTMLAudioElement | null = null;
  private customDriftEl: HTMLAudioElement | null = null;
  private enabled = false;
  private disposed = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public async setEnabled(enable: boolean, currentTimeSec = 0): Promise<boolean> {
    if (this.disposed) return false;
    this.enabled = enable;

    if (!enable) {
      this.muteAll();
      return false;
    }

    if (INTRO_MEDIA.manifest.hasEngineStartAudio || INTRO_MEDIA.manifest.hasDriftAudio) {
      await this.startCustomAudio(currentTimeSec);
      return true;
    }

    this.ensureSynth();
    if (this.ctx && this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(0.32, this.ctx.currentTime, 0.05);
    }
    this.syncToTimeline(currentTimeSec);
    return true;
  }

  public syncToTimeline(timeSec: number): void {
    if (!this.enabled || this.disposed) return;

    if (this.customEngineEl) {
      return;
    }

    if (!this.ctx || !this.engineOsc || !this.subOsc || !this.engineFilter || !this.driftGain) {
      return;
    }

    const now = this.ctx.currentTime;

    // Beat 1: Ignition crank & deep idle (0 - 1.15s)
    // Beat 2: Acceleration pull (1.15 - 2.45s)
    // Beat 3: High-RPM drift & tyre screech (2.45 - 4.3s)
    // Beat 4: Decel & cabin settle (4.3 - 6.2s)
    let rpmFreq = 48;
    let filterFreq = 260;
    let screech = 0.0001;

    if (timeSec < 0.45) {
      rpmFreq = 34 + timeSec * 40;
      filterFreq = 190;
    } else if (timeSec < 1.15) {
      rpmFreq = 56;
      filterFreq = 280;
    } else if (timeSec < 2.45) {
      const p = (timeSec - 1.15) / 1.3;
      rpmFreq = 58 + p * 88;
      filterFreq = 340 + p * 760;
    } else if (timeSec < 4.3) {
      const p = (timeSec - 2.45) / 1.85;
      rpmFreq = 135 - Math.sin(p * Math.PI) * 18;
      filterFreq = 980;
      screech = Math.sin(p * Math.PI) * 0.14;
    } else if (timeSec < 5.3) {
      const p = (timeSec - 4.3) / 1.0;
      rpmFreq = 115 - p * 65;
      filterFreq = 620 - p * 380;
    } else {
      rpmFreq = 44;
      filterFreq = 180;
    }

    this.engineOsc.frequency.setTargetAtTime(rpmFreq, now, 0.06);
    this.subOsc.frequency.setTargetAtTime(rpmFreq * 0.5, now, 0.06);
    this.engineFilter.frequency.setTargetAtTime(filterFreq, now, 0.08);
    this.driftGain.gain.setTargetAtTime(screech, now, 0.05);
  }

  private async startCustomAudio(currentTimeSec: number): Promise<void> {
    if (INTRO_MEDIA.manifest.hasEngineStartAudio && !this.customEngineEl) {
      this.customEngineEl = new Audio(INTRO_MEDIA.audio.engineStartUrl);
      this.customEngineEl.volume = 0.7;
    }
    if (INTRO_MEDIA.manifest.hasDriftAudio && !this.customDriftEl) {
      this.customDriftEl = new Audio(INTRO_MEDIA.audio.driftUrl);
      this.customDriftEl.volume = 0.6;
    }
    if (this.customEngineEl) {
      this.customEngineEl.currentTime = Math.min(currentTimeSec, 5.5);
      await this.customEngineEl.play().catch(() => undefined);
    }
    if (this.customDriftEl && currentTimeSec >= 2.2) {
      this.customDriftEl.currentTime = Math.max(0, currentTimeSec - 2.2);
      await this.customDriftEl.play().catch(() => undefined);
    }
  }

  private ensureSynth(): void {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(ctx.destination);

    // Inline-6 / twin-turbo rumble synth
    const engineFilter = ctx.createBiquadFilter();
    engineFilter.type = 'lowpass';
    engineFilter.frequency.value = 240;
    engineFilter.Q.value = 3.2;
    engineFilter.connect(masterGain);

    const engineOsc = ctx.createOscillator();
    engineOsc.type = 'sawtooth';
    engineOsc.frequency.value = 48;
    engineOsc.connect(engineFilter);
    engineOsc.start();

    const subOsc = ctx.createOscillator();
    subOsc.type = 'triangle';
    subOsc.frequency.value = 24;
    subOsc.connect(engineFilter);
    subOsc.start();

    // Tyre screech noise loop
    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    const driftNoise = ctx.createBufferSource();
    driftNoise.buffer = noiseBuffer;
    driftNoise.loop = true;

    const driftBand = ctx.createBiquadFilter();
    driftBand.type = 'bandpass';
    driftBand.frequency.value = 1850;
    driftBand.Q.value = 6.5;

    const driftGain = ctx.createGain();
    driftGain.gain.value = 0.0001;

    driftNoise.connect(driftBand);
    driftBand.connect(driftGain);
    driftGain.connect(masterGain);
    driftNoise.start();

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.engineOsc = engineOsc;
    this.subOsc = subOsc;
    this.engineFilter = engineFilter;
    this.driftNoise = driftNoise;
    this.driftGain = driftGain;
  }

  private muteAll(): void {
    if (this.customEngineEl) {
      this.customEngineEl.pause();
    }
    if (this.customDriftEl) {
      this.customDriftEl.pause();
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.04);
    }
    if (this.driftGain && this.ctx) {
      this.driftGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.04);
    }
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.muteAll();
    this.engineOsc?.stop();
    this.subOsc?.stop();
    this.driftNoise?.stop();
    void this.ctx?.close();
    this.ctx = null;
  }
}
