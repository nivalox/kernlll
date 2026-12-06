import { r as e } from "./rolldown-runtime-B0Z9INg1.js";
import { a as t, i as n, n as r, t as i } from "./storage-4d__Tfj_.js";
var a = e({
  debouncedStorage: () => r,
  usePlayerStore: () => l
});
var l = t()(n((e, t) => ({
  status: "idle",
  playbackMode: null,
  error: null,
  positionMs: 0,
  durationMs: 0,
  queue: [],
  currentIndex: -1,
  currentTrack: null,
  playbackContext: null,
  playbackContextCover: null,
  volume: 1,
  repeat: "off",
  shuffle: false,
  smartShuffle: false,
  audioQuality: "high",
  miniPlayerStyle: "default",
  accentVariant: "default",
  pauseOnDeviceChange: true,
  autoplaySimilar: true,
  trackDoubleClickBehavior: "play",
  defaultPlaybackContext: "resume",
  fullscreen: false,
  playbackRate: 1,
  pitchSemitones: 0,
  isPitchLinked: true,
  keepSpeedAcrossTracks: true,
  isReverbEnabled: false,
  reverbLevel: .35,
  dispatch: () => {},
  setStatus: (t, n = null) => e({ status: t, error: n }),
  setPosition: t => e({ positionMs: t }),
  setDuration: t => e({ durationMs: t }),
  setPlaybackMode: t => e({ playbackMode: t }),
  setRepeat: t => e({ repeat: t }),
  setShuffle: t => e({ shuffle: t }),
  setSmartShuffle: t => e({ smartShuffle: t }),
  setVolume: t => e({ volume: t }),
  setCurrentTrack: (n, r) => {
    e({
      currentTrack: n,
      currentIndex: r,
      ...t().currentTrack?.id === n?.id ? {} : {
        positionMs: 0
      }
    })
  },
  setQueue: t => e({ queue: t }),
  setPlaybackContext: t => e({ playbackContext: t }),
  setPlaybackContextCover: t => e({
    playbackContextCover: t
  }),
  setAudioQuality: t => e({ audioQuality: t }),
  setMiniPlayerStyle: t => e({ miniPlayerStyle: t }),
  setAccentVariant: t => e({ accentVariant: t }),
  setPauseOnDeviceChange: t => e({
    pauseOnDeviceChange: t
  }),
  setAutoplaySimilar: t => e({ autoplaySimilar: t }),
  setTrackDoubleClickBehavior: t => e({
    trackDoubleClickBehavior: t
  }),
  setDefaultPlaybackContext: t => e({
    defaultPlaybackContext: t
  }),
  setFullscreen: n => {
    t().fullscreen !== n && e({ fullscreen: n })
  },
  setPlaybackRate: t => e({ playbackRate: t }),
  setPitchSemitones: t => e({ pitchSemitones: t }),
  setIsPitchLinked: t => e({ isPitchLinked: t }),
  setKeepSpeedAcrossTracks: t => e({
    keepSpeedAcrossTracks: t
  }),
  setIsReverbEnabled: t => e({ isReverbEnabled: t }),
  setReverbLevel: t => e({
    reverbLevel: Math.max(0, Math.min(1, t))
  }),
  resetSpeedAndPitch: () => e({
    playbackRate: 1,
    pitchSemitones: 0
  }),
  clearQueue: () => {
    let r = t();
    r.currentTrack ? e({
      queue: [r.currentTrack],
      currentIndex: 0,
      playbackContext: null,
      playbackContextCover: null
    }) : e({
      queue: [],
      currentIndex: -1,
      currentTrack: null,
      playbackContext: null,
      playbackContextCover: null,
      fullscreen: false
    })
  }
}), {
  name: "liner_player_session_v2",
  storage: i(),
  onRehydrateStorage: () => e => {
    e?.currentTrack && (e.status = "paused"), e && ![
      "default",
      "spotify",
      "discord",
      "telegram",
      "aurora",
      "sunset",
      "ocean",
      "forest",
      "berry",
      "carbon",
      "pixel",
      "scanlines",
      "vhs"
    ].includes(e.accentVariant) && (e.accentVariant = "default"), e && ((typeof e.playbackRate != "number" || isNaN(e.playbackRate)) && (e.playbackRate = 1), (typeof e.pitchSemitones != "number" || isNaN(e.pitchSemitones)) && (e.pitchSemitones = 0), typeof e.isPitchLinked != "boolean" && (e.isPitchLinked = true), typeof e.keepSpeedAcrossTracks != "boolean" && (e.keepSpeedAcrossTracks = true), typeof e.isReverbEnabled != "boolean" && (e.isReverbEnabled = false), (typeof e.reverbLevel != "number" || isNaN(e.reverbLevel)) && (e.reverbLevel = .35))
  },
  partialize: e => ({
    ...e.defaultPlaybackContext === "resume" ? {
      queue: e.queue,
      currentIndex: e.currentIndex,
      currentTrack: e.currentTrack,
      playbackContext: e.playbackContext,
      playbackContextCover: e.playbackContextCover,
      playbackMode: e.playbackMode,
      positionMs: e.positionMs,
      durationMs: e.durationMs
    } : {},
    repeat: e.repeat,
    shuffle: e.shuffle,
    smartShuffle: e.smartShuffle,
    volume: e.volume,
    audioQuality: e.audioQuality,
    miniPlayerStyle: e.miniPlayerStyle,
    accentVariant: e.accentVariant,
    pauseOnDeviceChange: e.pauseOnDeviceChange,
    autoplaySimilar: e.autoplaySimilar,
    trackDoubleClickBehavior: e.trackDoubleClickBehavior,
    defaultPlaybackContext: e.defaultPlaybackContext,
    playbackRate: e.playbackRate,
    pitchSemitones: e.pitchSemitones,
    isPitchLinked: e.isPitchLinked,
    keepSpeedAcrossTracks: e.keepSpeedAcrossTracks,
    isReverbEnabled: e.isReverbEnabled,
    reverbLevel: e.reverbLevel
  })
}));
export { l as n, a as t };
