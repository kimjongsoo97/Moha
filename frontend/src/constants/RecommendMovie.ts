// frontend/src/constants/RecommendMovie.ts

const TMDB_BASE = "https://image.tmdb.org/t/p/";
const TMDB_SIZE = "w500";

function toPosterUrl(path?: string) {
  return path ? `${TMDB_BASE}${TMDB_SIZE}${path}` : "/static/images/poster-default.jpg";
}

export const RECOMMENDED_MOVIES = {
  detective: [
    { movieId: 9145, title: "인셉션", posterUrl: toPosterUrl("/zTgjeblxSLSvomt6F6UYtpiD4n7.jpg") },
    { movieId: 14846, title: "메멘토", posterUrl: toPosterUrl("/vqxdADPdy0ZVJr8dMB3mh6C5Vsv.jpg") },
    { movieId: 33313, title: "세븐 세컨즈", posterUrl: toPosterUrl("/VMEpy6MrnTN8rPeIQkyOxebmlW.jpg") },
    { movieId: 24576, title: "올드보이", posterUrl: toPosterUrl("/e8xZvpCS2cHIPSc5WojNaSNvJJS.jpg") },
    { movieId: 69421, title: "조디악", posterUrl: toPosterUrl("/rREsWQodwtdGFjo9BYAP1smMrIG.jpg") },
    { movieId: 69424, title: "나비 효과", posterUrl: toPosterUrl("/zc0muUL1qMGeIvW2yNCfAus7bBO.jpg") },
    { movieId: 67420, title: "여곡성", posterUrl: toPosterUrl("/i78jKMRUVqzn8SiB9hci4H6QXvx.jpg") }
  ],
  artist: [
    { movieId: 45564, title: "트리 오브 라이프", posterUrl: toPosterUrl("/bBBXflpU5ibg9CAZLHX1EWP3R4r.jpg") },
    { movieId: 69147, title: "멀홀랜드 드라이브", posterUrl: toPosterUrl("/gRS4yRRuhQmg2kBZPPIpzUpljwc.jpg") },
    { movieId: 47673, title: "사이버 스토커", posterUrl: toPosterUrl("/8uLPyhXJ3qkew0Nbb0y9DGG24uu.jpg") },
    { movieId: 27882, title: "퍼스트 카우", posterUrl: toPosterUrl("/3nosCmwejfK1q7STjLdSePwBYfS.jpg") },
    { movieId: 33070, title: "아멜리에: 하늘을 사랑한 여인", posterUrl: toPosterUrl("/4c7QMp7JZl70K8x5oJuY40mckWx.jpg.jpg") },
    { movieId: 51162, title: "하우스 오브 구찌", posterUrl: toPosterUrl("/AqpsDP7Mqi0EugpxSJ4UnV6mjrt.jpg.jpg") },
    { movieId: 17327, title: "위대한 개츠비", posterUrl: toPosterUrl("/cUDjfu74ef8KFveJJ7OJnEaQe1H.jpg") }
  ],
  blockbuster: [
    { movieId: 53866, title: "어벤져스: 엔드게임", posterUrl: toPosterUrl("/z7ilT5rNN9kDo8JZmgyhM6ej2xv.jpg") },
    { movieId: 68820, title: "탑건: 매버릭", posterUrl: toPosterUrl("/jeqXUwNilvNqNXqAHsdwm5pEfae.jpg") },
    { movieId: 34893, title: "분노의 질주: 더 오리지널", posterUrl: toPosterUrl("/5ou8KLDKtJ0mpVWjdeWaOoxmaZ6.jpg") },
    { movieId: 28077, title: "레고 쥬라기 월드: 인도미누스 대탈주", posterUrl: toPosterUrl("/3sKJifTlVvM7jEnFEYFwJSay5Vu.jpg") },
    { movieId: 50888, title: "미니언즈 & 모어 2", posterUrl: toPosterUrl("/fCt0n2lpyNrygVVfVO9nFW04956.jpg") },
    { movieId: 50822, title: "아이언맨과 헐크: 한 팀이 된 영웅들", posterUrl: toPosterUrl("/xCBBQMPxXsqIlZUAbpeSo1SVj6R.jpg") },
    { movieId: 2270, title: "태연의 겨울왕국 여행기", posterUrl: toPosterUrl("/gbRT5qHyu7g3lEcnyKxE8k77Fyr.jpg") }
  ],
  twist: [
    { movieId: 50075, title: "나를 찾아줘: 잃어버린 32주", posterUrl: toPosterUrl("/hd91CtpoW5jDngkD3lPe7WWDiwg.jpg") },
    { movieId: 36035, title: "일렉트릭 미스트", posterUrl: toPosterUrl("/gsyUJovik2t5vzPyXL5tq5VWLym.jpg") },
    { movieId: 45099, title: "인사이드 맨", posterUrl: toPosterUrl("/aCq1HODzkbbcB5tsmwPfC3Wi7ul.jpg") },
    { movieId: 13523, title: "히든 아이덴티티", posterUrl: toPosterUrl("/3wr7Jc0DBDg1bNeqgxhla5MVbA8.jpg") },
    { movieId: 14900, title: "스파이더 게임", posterUrl: toPosterUrl("/vipRsbIpwUNf1gjfOcVNizQ1o3c.jpg") },
    { movieId: 47252, title: "오리엔트 특급 살인", posterUrl: toPosterUrl("/4uUaaCCuro1Vvvcg5mqakFShEvF.jpg") },
    { movieId: 32412, title: "프레스티지", posterUrl: toPosterUrl("/tRNWT5nI36eZ5d9nkf9n9nLQ7ZK.jpg") }
  ],
  romantic: [
    { movieId: 421, title: "어바웃 타임", posterUrl: toPosterUrl("/cLfuuK1Y5FjX1xXDrrEa9ppnKuy.jpg") },
    { movieId: 69597, title: "라라랜드", posterUrl: toPosterUrl("/ad9ndytwOckyShSc0A6tx1rZRkW.jpg") },
    { movieId: 14753, title: "비포 선라이즈", posterUrl: toPosterUrl("/o7mLGNdzY1z6w2bQv0NJNOoVKks.jpg") },
    { movieId: 45282, title: "노팅 힐", posterUrl: toPosterUrl("/1AbAtQSgN4KKVODiiX2452dlDJD.jpg") },
    { movieId: 54487, title: "건축학개론", posterUrl: toPosterUrl("/fxKyRHx54Vbiwk98fhFqTXu3e3w.jpg") },
    { movieId: 27917, title: "콜 미 바이 유어 네임", posterUrl: toPosterUrl("/guzNdgRjANTBDkTRYGqgzFOgSWx.jpg") },
    { movieId: 6519, title: "타이타닉", posterUrl: toPosterUrl("/c1jSp0H2FyyqFZvTq54HD3EbRy0.jpg") },
    { movieId: 14834, title: "이터널 선샤인", posterUrl: toPosterUrl("/jULvvUymAqM18gIDHbMRfKHbCSB.jpg") }
  ],
  action: [
    { movieId: 68660, title: "존 윅: 리로드", posterUrl: toPosterUrl("/7IEjgGVcOT3kTIb42yFLPVjSvot.jpg") },
    { movieId: 19771, title: "미션 임파서블: 고스트 프로토콜", posterUrl: toPosterUrl("/krNypFiKeGThhLSYhvMNVSezEua.jpg") },
    { movieId: 68673, title: "킹스맨: 골든 서클", posterUrl: toPosterUrl("/fq0WdmuL6JnBSH3jD2rszcOex68.jpg") },
    { movieId: 26664, title: "아토믹 블론드", posterUrl: toPosterUrl("/qaC3A1hSdW3DMXYukjwGR8i9iVg.jpg") },
    { movieId: 69587, title: "익스트랙션", posterUrl: toPosterUrl("/rCcL0gv0frDkGLktAbmaAsz7TX6.jpg") },
    { movieId: 19816, title: "매드맨", posterUrl: toPosterUrl("/c6ZouvwSkBPnmKVjeBDwdA44Tx8.jpg") },
    { movieId: 14809, title: "터미네이터 2", posterUrl: toPosterUrl("/nDVUiEqoeXaDQuM81KkUVNviYIm.jpg") }
  ],
  fantasy: [
    { movieId: 14765, title: "반지의 제왕: 왕의 귀환", posterUrl: toPosterUrl("/n8BPIRqvj1SdTRND828ANXhmSng.jpg") },
    { movieId: 68890, title: "빅 피쉬", posterUrl: toPosterUrl("/hSwCyCgKj8sH80SuauwqJrkC4n9.jpg") },
    { movieId: 45593, title: "인터스텔라", posterUrl: toPosterUrl("/evoEi8SBSvIIEveM3V6nCJ6vKj8.jpg") },
    { movieId: 63947, title: "어메이징 스파이더맨 2", posterUrl: toPosterUrl("/eYaFLrKuEdzrGw6XG5ZTVciH28v.jpg") },
    { movieId: 64051, title: "아바타: 물의 길", posterUrl: toPosterUrl("/u2aVXft5GLBQnjzWVNda7sdDpdu.jpg") },
    { movieId: 14763, title: "반지의 제왕: 반지원정대", posterUrl: toPosterUrl("/r18JdjImbWDRwkbVDIzWoLQqkCo.jpg") },
    { movieId: 121, title: "해리 포터와 마법사의 돌", posterUrl: toPosterUrl("/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg") }
  ],
  comedy: [
    { movieId: 29203, title: "프리 가이", posterUrl: toPosterUrl("/sEYyQ4lW43jg77yTiTSRUNVdtMc.jpg") },
    { movieId: 4578, title: "피치 퍼펙트 3", posterUrl: toPosterUrl("/v4tbRRX0OSOHcgz2869rEjcBwOJ.jpg") },
    { movieId: 66277, title: "크레이지 리치 아시안", posterUrl: toPosterUrl("/3l6wpIL6wiq593MnV3AhIhPjww2.jpg") },
    { movieId: 69808, title: "새벽의 저주: 좀비랜드", posterUrl: toPosterUrl("/2rsnlWbY38ZiMy6r0NhBwA6QyeG.jpg") },
    { movieId: 62075, title: "슈퍼배드 4", posterUrl: toPosterUrl("/vZmCFVff9JySHTUp9zbYUIAcxzc.jpg") },
    { movieId: 9911, title: "그랜드 부다페스트 호텔", posterUrl: toPosterUrl("/kDByLWU30umAUyetDnmdptUMVap.jpg") },
    { movieId: 68054, title: "극한직업", posterUrl: toPosterUrl("/jbHNkNydiZstlqhhBSvG19lm4NL.jpg") }
  ]
};
