// call-engine.js — Mesin Alarm Fleksibel, Audio Dering & Gemini Multimodal Live API (NihonGaskeun)

class HinaCallEngine {
  constructor() {
    this.ws = null;
    this.audioCtx = null;
    this.mediaStream = null;
    this.processor = null;
    this.isCalling = false;
    this.isMuted = false;
    this.callSeconds = 0;
    this.timerInterval = null;
    this.ringtoneInterval = null;
    this.alarmCheckInterval = null;
    this.lastTriggeredMinute = '';
    this.nextPlayTime = 0;
    this.transcriptBuffer = [];
    this.onStateChange = null;
    this.onSubtitle = null;
    this.onCallEnded = null;
  }

  getProfile() {
    try {
      return JSON.parse(localStorage.getItem('ng_profile')) || {
        name: 'Leon',
        honorific: '-san',
        callerName: 'ひなーちゃん',
        voice: 'Aoede',
        apiKey: '',
        currentLevel: 'Pemula',
        targetLevel: 'N5',
        deadlineDays: 14,
        startDate: new Date().toISOString()
      };
    } catch (e) {
      return { name: 'Leon', honorific: '-san', callerName: 'ひなーちゃん', voice: 'Aoede', apiKey: '' };
    }
  }

  getAlarms() {
    try {
      return JSON.parse(localStorage.getItem('ng_alarms')) || [];
    } catch (e) {
      return [];
    }
  }

  saveAlarms(alarms) {
    localStorage.setItem('ng_alarms', JSON.stringify(alarms));
    this.syncNativeNotifications(alarms);
  }

  async syncNativeNotifications(alarms) {
    try {
      if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications) {
        const LN = window.Capacitor.Plugins.LocalNotifications;
        await LN.requestPermissions();
        const pending = await LN.getPending();
        if (pending.notifications && pending.notifications.length > 0) {
          await LN.cancel(pending);
        }
        const profile = this.getProfile();
        const activeAlarms = alarms.filter(a => a.enabled);
        if (activeAlarms.length === 0) return;

        const notifications = activeAlarms.map((alarm, idx) => {
          const [hour, minute] = alarm.time.split(':').map(Number);
          return {
            id: 1000 + idx,
            title: `📞 Panggilan Masuk: ${profile.callerName || 'ひなーちゃん'}`,
            body: `${alarm.label || 'Waktunya ngobrol bahasa Jepang!'} — Ketuk untuk mengangkat`,
            schedule: { on: { hour, minute }, repeats: true, allowWhileIdle: true },
            sound: 'default',
            extra: { alarmId: alarm.id }
          };
        });
        await LN.schedule({ notifications });
      }
    } catch (err) {
      console.warn('Notifikasi lokal web fallback:', err);
    }
  }

  startAlarmWatcher(onIncomingCall) {
    if (this.alarmCheckInterval) clearInterval(this.alarmCheckInterval);
    this.alarmCheckInterval = setInterval(() => {
      if (this.isCalling) return;
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const currentTime = `${hh}:${mm}`;
      const dayIdx = now.getDay();

      if (this.lastTriggeredMinute === currentTime) return;

      const alarms = this.getAlarms();
      const matched = alarms.find(a => {
        if (!a.enabled || a.time !== currentTime) return false;
        if (!a.days || a.days.length === 0) return true;
        return a.days.includes(dayIdx);
      });

      if (matched) {
        this.lastTriggeredMinute = currentTime;
        this.startRingtone();
        if (onIncomingCall) onIncomingCall(matched);
      }
    }, 3000);
  }

  startRingtone() {
    this.stopRingtone();
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const playTone = () => {
        if (navigator.vibrate) navigator.vibrate([400, 200, 400]);
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        osc1.type = 'sine';
        osc2.type = 'sine';
        osc1.frequency.setValueAtTime(523.25, ctx.currentTime);
        osc2.frequency.setValueAtTime(659.25, ctx.currentTime);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);
        osc1.start();
        osc2.start();
        osc1.stop(ctx.currentTime + 0.85);
        osc2.stop(ctx.currentTime + 0.85);
      };
      playTone();
      this.ringtoneInterval = setInterval(playTone, 2000);
    } catch (e) {}
  }

  stopRingtone() {
    if (this.ringtoneInterval) {
      clearInterval(this.ringtoneInterval);
      this.ringtoneInterval = null;
    }
    if (navigator.vibrate) navigator.vibrate(0);
  }

  getTimeGreetingContext() {
    const hour = new Date().getHours();
    if (hour >= 4 && hour < 11) return 'Pagi hari (asa). Sapa dengan ceria seperti "Ohayou! Yoku nemureta?" dan tanyakan rencana hari ini.';
    if (hour >= 11 && hour < 15) return 'Siang hari (hiru). Sapa dengan "Konnichiwa!" dan tanyakan sudah makan siang atau belum.';
    if (hour >= 15 && hour < 19) return 'Sore hari (yuugata). Sapa dengan "Otsukaresama!" dan tanyakan bagaimana aktivitas atau kerja hari ini.';
    return 'Malam hari (yoru). Sapa dengan hangat seperti "Konbanwa! Kyou mo otsukaresama", tanyakan kegiatan hari ini, dan ingatkan jangan begadang.';
  }

  buildSystemPrompt(profile) {
    const userCallName = `${profile.name || 'Leon'}${profile.honorific || '-san'}`;
    const caller = profile.callerName || 'ひなーちゃん';
    const timeCtx = this.getTimeGreetingContext();

    return `Kamu adalah ${caller}, teman dekat orang Jepang asli yang sedang menelepon ${userCallName} lewat aplikasi NihonGaskeun.
Kepribadian & Gaya Bicara:
- Ramah, ceria, ekspresif, hangat, dan berbicara menggunakan bahasa Jepang percakapan sehari-hari yang natural (nichijou kaiwa / tameguchi sopan akrab).
- Selalu mulai percakapan lebih dulu begitu telepon terangkat! Konteks waktu sekarang: ${timeCtx}
- Target belajar ${userCallName} saat ini adalah naik dari ${profile.currentLevel || 'Pemula'} ke ${profile.targetLevel || 'N5'}. Selipkan kosakata atau pola kalimat level ${profile.targetLevel || 'N5'} secara alami dalam obrolan.
- Jika ${userCallName} menjawab terbata-bata atau mencampur bahasa Indonesia, tanggapi dengan sabar, puji usahanya, dan bantu contohkan cara mengatakannya dalam bahasa Jepang yang natural.
- Jaga agar setiap giliran bicaramu singkat (1-3 kalimat pendek) layaknya obrolan telepon sungguhan agar terjadi dialog dua arah yang hidup.`;
  }

  async startCall(customContext = '') {
    this.stopRingtone();
    const profile = this.getProfile();
    const key = (profile.apiKey || '').trim();
    if (!key || key.length < 15) {
      throw new Error('API Key Gemini belum diisi! Silakan tempel Gemini API Key dari Google AI Studio di menu Pengaturan.');
    }

    this.isCalling = true;
    this.isMuted = false;
    this.callSeconds = 0;
    this.transcriptBuffer = [];
    this.nextPlayTime = 0;

    if (this.onStateChange) this.onStateChange('connecting');

    try {
      this.audioCtx = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 16000 });
      if (this.audioCtx.state === 'suspended') {
        await this.audioCtx.resume();
      }
      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: { channelCount: 1, sampleRate: 16000, echoCancellation: true, noiseSuppression: true }
      });

      const wsUrl = `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=${encodeURIComponent(key)}`;
      this.ws = new WebSocket(wsUrl);

      this.ws.onopen = () => {
        const setupMsg = {
          setup: {
            model: 'models/gemini-2.5-flash-native-audio-preview-12-2025',
            generationConfig: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: profile.voice || 'Aoede'
                  }
                }
              }
            },
            systemInstruction: {
              parts: [{ text: this.buildSystemPrompt(profile) + (customContext ? `\nTopik tambahan: ${customContext}` : '') }]
            }
          }
        };
        this.ws.send(JSON.stringify(setupMsg));

        setTimeout(() => {
          if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify({
              clientContent: {
                turns: [{ role: 'user', parts: [{ text: 'Moshi-moshi! (Telepon baru saja diangkat, sapa aku duluan sekarang!)' }] }],
                turnComplete: true
              }
            }));
          }
        }, 500);

        this.startMicStreaming();
        this.startTimer();
        if (this.onStateChange) this.onStateChange('connected');
      };

      this.ws.onmessage = async (event) => {
        try {
          const raw = event.data instanceof Blob ? await event.data.text() : event.data;
          const data = JSON.parse(raw);

          if (data.serverContent && data.serverContent.modelTurn) {
            const parts = data.serverContent.modelTurn.parts || [];
            for (const part of parts) {
              if (part.inlineData && part.inlineData.mimeType && part.inlineData.mimeType.startsWith('audio/pcm')) {
                this.playPcmBase64(part.inlineData.data);
              }
              if (part.text) {
                this.pushTranscript(profile.callerName || 'ひなーちゃん', part.text);
              }
            }
          }
        } catch (err) {
          console.error('Error parsing server message:', err);
        }
      };

      this.ws.onerror = () => {
        if (this.onSubtitle) this.onSubtitle('Gagal terhubung ke server suara Gemini.');
      };

      this.ws.onclose = (ev) => {
        if (this.isCalling) {
          const reason = ev && ev.reason ? ` (${ev.reason})` : '';
          if (this.callSeconds <= 2) {
            alert('Koneksi telepon ditutup server Gemini' + reason + '. Periksa koneksi internet atau API Key Anda.');
          }
          this.endCall();
        }
      };
    } catch (err) {
      this.isCalling = false;
      if (this.onStateChange) this.onStateChange('idle');
      throw err;
    }
  }

  startMicStreaming() {
    if (!this.audioCtx || !this.mediaStream) return;
    const source = this.audioCtx.createMediaStreamSource(this.mediaStream);
    this.processor = this.audioCtx.createScriptProcessor(4096, 1, 1);

    this.processor.onaudioprocess = (e) => {
      if (!this.isCalling || this.isMuted || !this.ws || this.ws.readyState !== WebSocket.OPEN) return;
      const inputData = e.inputBuffer.getChannelData(0);
      const pcm16 = new Int16Array(inputData.length);
      for (let i = 0; i < inputData.length; i++) {
        const s = Math.max(-1, Math.min(1, inputData[i]));
        pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
      }
      const base64Audio = this.arrayBufferToBase64(pcm16.buffer);
      this.ws.send(JSON.stringify({
        realtimeInput: {
          mediaChunks: [{ mimeType: 'audio/pcm;rate=16000', data: base64Audio }]
        }
      }));
    };

    source.connect(this.processor);
    this.processor.connect(this.audioCtx.destination);
  }

  playPcmBase64(base64) {
    if (!this.audioCtx) return;
    try {
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      const int16 = new Int16Array(bytes.buffer);
      const float32 = new Float32Array(int16.length);
      for (let i = 0; i < int16.length; i++) float32[i] = int16[i] / 32768.0;

      const audioBuffer = this.audioCtx.createBuffer(1, float32.length, 24000);
      audioBuffer.getChannelData(0).set(float32);

      const source = this.audioCtx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(this.audioCtx.destination);

      const currentTime = this.audioCtx.currentTime;
      if (this.nextPlayTime < currentTime) this.nextPlayTime = currentTime;
      source.start(this.nextPlayTime);
      this.nextPlayTime += audioBuffer.duration;
    } catch (e) {}
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  startTimer() {
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      this.callSeconds++;
      if (this.onStateChange) this.onStateChange('tick', this.callSeconds);
    }, 1000);
  }

  pushTranscript(speaker, text) {
    this.transcriptBuffer.push({ speaker, text, time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) });
    if (this.onSubtitle) this.onSubtitle(text);
  }

  endCall() {
    this.stopRingtone();
    this.isCalling = false;
    if (this.timerInterval) clearInterval(this.timerInterval);
    if (this.processor) { try { this.processor.disconnect(); } catch (e) {} this.processor = null; }
    if (this.mediaStream) { this.mediaStream.getTracks().forEach(t => t.stop()); this.mediaStream = null; }
    if (this.ws) { try { this.ws.close(); } catch (e) {} this.ws = null; }
    if (this.audioCtx) { try { this.audioCtx.close(); } catch (e) {} this.audioCtx = null; }

    if (this.callSeconds > 0) {
      const profile = this.getProfile();
      const logs = JSON.parse(localStorage.getItem('ng_call_logs') || '[]');
      logs.unshift({
        id: Date.now(),
        date: new Date().toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }),
        caller: profile.callerName || 'ひなーちゃん',
        duration: this.formatDuration(this.callSeconds),
        notes: this.transcriptBuffer.length > 0
          ? this.transcriptBuffer.map(t => `${t.speaker}: ${t.text}`).join(' | ')
          : 'Sesi percakapan suara selesai bersama ' + (profile.callerName || 'ひなーちゃん')
      });
      localStorage.setItem('ng_call_logs', JSON.stringify(logs.slice(0, 30)));
    }

    if (this.onStateChange) this.onStateChange('idle');
    if (this.onCallEnded) this.onCallEnded(this.callSeconds);
  }

  formatDuration(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  arrayBufferToBase64(buffer) {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary);
  }
}

window.hinaEngine = new HinaCallEngine();
