interface SnowdriftProps {
  enabled: boolean
}

export function Snowdrift({ enabled }: SnowdriftProps) {
  if (!enabled) return null

  return (
    <div className="snowdrift" aria-hidden>
      <svg
        className="snowdrift-svg"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="snow-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(226, 232, 240, 0)" />
            <stop offset="38%" stopColor="rgba(226, 232, 240, 0.16)" />
            <stop offset="100%" stopColor="rgba(241, 245, 249, 0.42)" />
          </linearGradient>
          <linearGradient id="snow-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(248, 250, 252, 0.08)" />
            <stop offset="45%" stopColor="rgba(241, 245, 249, 0.38)" />
            <stop offset="100%" stopColor="rgba(248, 250, 252, 0.72)" />
          </linearGradient>
          <linearGradient id="snow-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.18)" />
            <stop offset="40%" stopColor="rgba(248, 250, 252, 0.62)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.92)" />
          </linearGradient>
          <linearGradient id="snow-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0)" />
            <stop offset="100%" stopColor="rgba(226, 232, 240, 0.14)" />
          </linearGradient>
        </defs>

        <rect x="0" y="28" width="1440" height="132" fill="url(#snow-glow)" />

        <path
          className="snowdrift-layer snowdrift-layer-back"
          fill="url(#snow-back)"
          d="M0 92 C 90 58, 170 108, 260 74 C 350 40, 430 96, 530 68 C 640 36, 730 98, 840 62 C 950 28, 1040 90, 1140 58 C 1240 28, 1330 86, 1440 54 L 1440 160 L 0 160 Z"
        />
        <path
          className="snowdrift-layer snowdrift-layer-mid"
          fill="url(#snow-mid)"
          d="M0 112 C 110 78, 190 124, 300 96 C 410 68, 500 122, 620 90 C 740 58, 830 118, 950 86 C 1070 54, 1160 116, 1270 88 C 1350 68, 1400 104, 1440 92 L 1440 160 L 0 160 Z"
        />
        <path
          className="snowdrift-layer snowdrift-layer-front"
          fill="url(#snow-front)"
          d="M0 128 C 80 108, 150 140, 250 118 C 360 94, 450 138, 560 116 C 680 92, 770 136, 890 114 C 1010 92, 1100 134, 1220 112 C 1320 96, 1380 126, 1440 116 L 1440 160 L 0 160 Z"
        />
      </svg>
    </div>
  )
}
