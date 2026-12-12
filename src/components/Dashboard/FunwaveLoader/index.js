import {
  funwaveLoaderClassNames as classNames,
  funwaveLoaderCss,
} from "./style";

const FunwaveLoader = () => {
  return (
    <div
      className={classNames.root}
      role="status"
      aria-live="polite"
      aria-label="Loading Funwave"
    >
      <style>{funwaveLoaderCss}</style>

      <div className={classNames.inner}>
        <div className={classNames.badgeWrap}>
          <svg
            className={classNames.badgeSvg}
            viewBox="0 0 220 112"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M14 34C10 22 24 14 58 10C102 5 162 6 196 15C212 19 216 32 214 50C211 76 194 96 156 104C114 112 58 106 30 82C18 71 16 48 14 34Z"
              fill="#e62329"
            />
            <path
              d="M158 12C178 13 196 17 204 25C208 29 209 34 208 38C201 26 184 18 158 12Z"
              fill="#facc15"
            />
          </svg>

          <span className={classNames.wordmark}>funwave</span>
          <span className={classNames.tagline}>Ultimate fresh bite..</span>
        </div>

        <div className={classNames.barTrack} aria-hidden="true">
          <span className={classNames.barFill} />
        </div>
      </div>
    </div>
  );
};

export default FunwaveLoader;
