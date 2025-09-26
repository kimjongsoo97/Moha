export type PosterPreset = 64 | 128 | "detail";
export type Aspect = "poster" | "backdrop"; // 2:3 / 16:9(확장 대비)

export type PosterSources = {
  src: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  isTmdb: boolean;
  lqip?: string; // 초저해상도
};

const TMDB_BASE = "https://image.tmdb.org/t/p";

const isTmdbUrl = (url: string) => /(^https?:\/\/image\.tmdb\.org\/t\/p\/)|(^\/t\/p\/)/.test(url);

/**
 * TMDB 경로에 사이즈 세그먼트 주입/교체
 *  - "/t/p/..." 상대경로 → 절대경로로 승격
 *  - "/t/p/{size}/..." or "/t/p/original/..." → {size}로 교체
 */
const toTmdbSizedUrl = (url: string, size: string) => {
  if (url.startsWith("/t/p/")) {
    // "/t/p/xxx.jpg" 또는 "/t/p/{size}/xxx.jpg" 모두 안전 처리
    const rest = url.replace(/^\/t\/p\//, "");
    // rest가 이미 "wxxx/xxx.jpg" 형태면 사이즈 교체, 아니면 사이즈 삽입
    if (/^(w\d+|original)\//.test(rest)) {
      return `${TMDB_BASE}/${size}/${rest.replace(/^(w\d+|original)\//, "")}`;
    }
    return `${TMDB_BASE}/${size}/${rest}`;
  }

  // 풀 TMDB URL: "/t/p/{size}/" 구간 치환
  if (/\/t\/p\/(w\d+|original)\//.test(url)) {
    return url.replace(/\/t\/p\/(w\d+|original)\//, `/t/p/${size}/`);
  }

  // 사이즈 세그먼트가 전혀 없을 때 사이즈를 삽입
  return url.replace(/\/t\/p\//, `/t/p/${size}/`);
};

/**
 * 해상도(DPR)·레이아웃 대응 이미지 소스 생성
 * - TMDB면 srcset/sizes 구성
 * - TMDB가 아니면 원본 src만 (별도 리사이저/CDN 없으면 변환 불가)
 * - preset:
 *   64/128  : 고정폭 카드 → DPR(1x/2x/3x) 대응
 *   "detail": 상세(가변폭) → width descriptor + sizes (max-w-2xl≈672px 기준)
 */
export function buildPosterSources(
  url?: string | null,
  preset: PosterPreset = 64,
  opts?: {
    aspect?: Aspect; // 기본: poster(2:3). 필요시 backdrop(16:9) 확장
    sizesOverride?: string; // 상세 sizes 커스텀
    includeLqip?: boolean; // LQIP 블러용 초저해상도 소스 반환
  }
): PosterSources {
  if (!url) return { src: "", isTmdb: false };

  const isTmdb = isTmdbUrl(url);
  const aspect = opts?.aspect ?? "poster";
  const ratio = aspect === "poster" ? 2 / 3 : 16 / 9; // width/height

  // ===== 상세: width descriptor 기반 (반응형 + DPR 자동 보정) =====
  if (preset === "detail") {
    // 컨테이너 최대 폭: Tailwind max-w-2xl ≈ 672px
    const containerW = 672;
    const width = containerW;
    const height = Math.round(containerW / ratio);

    const sizes =
      opts?.sizesOverride ??
      // 모바일~태블릿~데스크탑에서의 예상 렌더 폭
      "(max-width: 640px) 88vw, (max-width: 1024px) 60vw, 672px";

    if (!isTmdb) {
      return {
        src: url,
        sizes,
        width,
        height,
        isTmdb,
        lqip: undefined,
      };
    }

    const steps = aspect === "poster" ? ["w342", "w500", "w780"] : ["w300", "w780", "w1280"];

    const srcSet = steps
      .map((s) => {
        const w = Number(s.replace(/\D/g, "")); // 'w500' -> 500
        return `${toTmdbSizedUrl(url, s)} ${w}w`;
      })
      .join(", ");

    const src = toTmdbSizedUrl(url, steps[1]); // 기본 중간 단계

    return {
      src,
      srcSet,
      sizes,
      width,
      height,
      isTmdb,
      lqip: opts?.includeLqip ? toTmdbSizedUrl(url, aspect === "poster" ? "w92" : "w300") : undefined,
    };
  }

  // ===== 64 / 128: 고정폭 카드 → DPR 기반 =====
  const meta =
    preset === 64
      ? {
          cssW: 64,
          cssH: Math.round(64 / ratio),
          // DPR 1x/2x/3x 매핑
          x1: aspect === "poster" ? "w92" : "w300",
          x2: aspect === "poster" ? "w154" : "w780",
          x3: aspect === "poster" ? "w185" : "w1280",
          sizes: "64px",
        }
      : {
          cssW: 128,
          cssH: Math.round(128 / ratio),
          x1: aspect === "poster" ? "w154" : "w780",
          x2: aspect === "poster" ? "w342" : "w1280",
          x3: aspect === "poster" ? "w500" : "w1280", // backdrop은 3x도 1280으로 타협
          sizes: "128px",
        };

  if (!isTmdb) {
    return {
      src: url,
      sizes: undefined,
      srcSet: undefined,
      width: meta.cssW,
      height: meta.cssH,
      isTmdb,
    };
  }

  const src = toTmdbSizedUrl(url, meta.x2); // 기본 2x
  const srcSet = [`${toTmdbSizedUrl(url, meta.x1)} 1x`, `${toTmdbSizedUrl(url, meta.x2)} 2x`, `${toTmdbSizedUrl(url, meta.x3)} 3x`].join(", ");

  return {
    src,
    srcSet,
    sizes: meta.sizes,
    width: meta.cssW,
    height: meta.cssH,
    isTmdb,
    lqip: opts?.includeLqip ? toTmdbSizedUrl(url, aspect === "poster" ? "w92" : "w300") : undefined,
  };
}
