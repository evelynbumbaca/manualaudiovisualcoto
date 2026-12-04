/* Exportación de video cuadro a cuadro + cartel de "descarga lista".
   - CotoExport.run(): renderiza cada cuadro exacto (25 cps), lo codifica con WebCodecs (H.264 + AAC) y arma el MP4 con mp4-muxer.
     No depende de la velocidad de la compu: sale fluido y con calidad fija (a diferencia de grabar la pantalla en tiempo real).
   - CotoUI.listo(): cartel verde con tilde, en el centro de la pantalla, para avisar que terminó una descarga. */
(function () {
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  const CotoExport = {
    // ¿Este navegador puede codificar H.264 + AAC? (Chrome / Edge de escritorio sí)
    async supported(w, h, opts) {
      opts = opts || {};
      try {
        if (!window.VideoEncoder || !window.AudioEncoder || !window.VideoFrame || !window.Mp4Muxer) return false;
        const v = await VideoEncoder.isConfigSupported({ codec: opts.vcodec || "avc1.640033", width: w, height: h, bitrate: 30e6, framerate: 25 });
        const a = await AudioEncoder.isConfigSupported({ codec: opts.acodec || "mp4a.40.2", sampleRate: 48000, numberOfChannels: 2, bitrate: 192000 });
        return !!(v.supported && a.supported);
      } catch (e) { return false; }
    },

    // opts: { canvas, video, srcUrl, draw(), fps = 25, bitrate = 30e6, onProgress(0..1), vcodec, acodec }
    async run(opts) {
      const cv = opts.canvas, v = opts.video, fps = opts.fps || 25, W = cv.width, H = cv.height;
      const vcodec = opts.vcodec || "avc1.640033", acodec = opts.acodec || "mp4a.40.2";
      const dur = v.duration, n = Math.round(dur * fps);

      // 1) audio: se decodifica del mismo video base y se vuelve a codificar a AAC
      const AC = window.AudioContext || window.webkitAudioContext;
      const actx = new AC({ sampleRate: 48000 });
      let abuf;
      try { abuf = await actx.decodeAudioData(await (await fetch(opts.srcUrl)).arrayBuffer()); } finally { actx.close().catch(() => {}); }
      const nch = Math.min(2, abuf.numberOfChannels), sr = abuf.sampleRate;

      const target = new Mp4Muxer.ArrayBufferTarget();
      const muxer = new Mp4Muxer.Muxer({
        target, fastStart: "in-memory",
        video: { codec: "avc", width: W, height: H, frameRate: fps },
        audio: { codec: acodec.indexOf("opus") >= 0 ? "opus" : "aac", numberOfChannels: nch, sampleRate: sr }
      });
      let err = null;
      const venc = new VideoEncoder({ output: (c, m) => muxer.addVideoChunk(c, m), error: e => { err = e; } });
      venc.configure({ codec: vcodec, width: W, height: H, bitrate: opts.bitrate || 30e6, framerate: fps });
      const aenc = new AudioEncoder({ output: (c, m) => muxer.addAudioChunk(c, m), error: e => { err = e; } });
      aenc.configure({ codec: acodec, sampleRate: sr, numberOfChannels: nch, bitrate: 192000 });

      const total = Math.min(abuf.length, Math.round(dur * sr)), step = 4800;
      for (let i = 0; i < total; i += step) {
        const len = Math.min(step, total - i), data = new Float32Array(len * nch);
        for (let ch = 0; ch < nch; ch++) data.set(abuf.getChannelData(ch).subarray(i, i + len), ch * len);
        const ad = new AudioData({ format: "f32-planar", sampleRate: sr, numberOfFrames: len, numberOfChannels: nch, timestamp: Math.round(i / sr * 1e6), data });
        aenc.encode(ad); ad.close();
        if (aenc.encodeQueueSize > 30) await sleep(2);
      }
      await aenc.flush();
      if (err) throw err;

      // 2) video: un cuadro exacto por vez
      const oldSeeked = v.onseeked; v.onseeked = null;
      v.pause(); v.loop = false;
      try {
        for (let i = 0; i < n; i++) {
          const seeked = new Promise(r => v.addEventListener("seeked", r, { once: true }));
          v.currentTime = Math.min(dur - 0.001, i / fps + 0.002);
          await seeked;
          opts.draw();
          const fr = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / fps), duration: Math.round(1e6 / fps) });
          venc.encode(fr, { keyFrame: i % 50 === 0 }); fr.close();
          while (venc.encodeQueueSize > 4) await sleep(4);
          if (err) throw err;
          if (opts.onProgress && i % 3 === 0) { opts.onProgress((i + 1) / n); await sleep(0); }
        }
        await venc.flush();
        if (err) throw err;
      } finally { v.onseeked = oldSeeked; }
      muxer.finalize();
      try { venc.close(); aenc.close(); } catch (e) {}
      if (opts.onProgress) opts.onProgress(1);
      return new Blob([target.buffer], { type: "video/mp4" });
    }
  };

  // cartel verde con tilde en el centro de la pantalla
  const CotoUI = {
    listo(msg) {
      try {
        if (!document.getElementById("coto-listo-css")) {
          const st = document.createElement("style"); st.id = "coto-listo-css";
          st.textContent =
            ".coto-listo{position:fixed;left:50%;top:50%;z-index:99999;display:flex;flex-direction:column;align-items:center;gap:14px;min-width:260px;max-width:min(88vw,420px);padding:30px 38px 26px;border-radius:18px;background:#16A34A;color:#fff;font:600 18px/1.35 Raleway,Roboto,system-ui,sans-serif;text-align:center;box-shadow:0 18px 60px rgba(0,0,0,.45);transform:translate(-50%,-50%) scale(.85);opacity:0;transition:transform .28s cubic-bezier(.2,1.4,.4,1),opacity .2s;pointer-events:none}" +
            ".coto-listo.on{transform:translate(-50%,-50%) scale(1);opacity:1}" +
            ".coto-listo svg{width:64px;height:64px;border-radius:50%;background:#fff;padding:12px;box-sizing:border-box}" +
            ".coto-listo svg path{fill:none;stroke:#16A34A;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:40;stroke-dashoffset:40}" +
            ".coto-listo.on svg path{stroke-dashoffset:0;transition:stroke-dashoffset .45s .15s ease-out}" +
            ".coto-listo small{display:block;font-weight:400;font-size:14px;opacity:.9;margin-top:4px}";
          document.head.appendChild(st);
        }
        const old = document.querySelector(".coto-listo"); if (old) old.remove();
        const el = document.createElement("div"); el.className = "coto-listo"; el.setAttribute("role", "status");
        const parts = String(msg || "Descarga lista").split("\n");
        el.innerHTML = '<svg viewBox="0 0 52 52" aria-hidden="true"><path d="M13 27 L22 36 L40 16"/></svg><div></div>';
        const t = el.lastChild; t.textContent = parts[0];
        if (parts[1]) { const s = document.createElement("small"); s.textContent = parts[1]; t.appendChild(s); }
        document.body.appendChild(el);
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("on")));
        setTimeout(() => { el.classList.remove("on"); setTimeout(() => el.remove(), 350); }, 2600);
      } catch (e) {}
    }
  };

  window.CotoExport = CotoExport; window.CotoUI = CotoUI;
})();
