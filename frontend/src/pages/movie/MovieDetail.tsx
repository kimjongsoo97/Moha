import {useState, useEffect} from "react";
import {useNavigate, useParams} from "react-router-dom";
import StarRating from "../../components/common/StarRating";
import PageHeader from "../../components/layout/PageHeader";
import RowMovieSection from "../../components/section/RowMovieSection";
import Button from "../../components/common/Button";
import {getMovieDetail} from "@/apis/movieApi";
import {addWish, deleteWish} from "@/apis/wishApi";
import MovieDetailSkeleton from "@/components/common/skeleton/MovieDetailSkeleton";
import Spinner from "@/components/common/Spinner";
import RowMovieSkeleton from "@/components/common/skeleton/RowMovieSkeleton";

export default function MovieDetail() {
    const navigate = useNavigate();
    const {id} = useParams(); // 라우터에서 넘어온 {tmdbMovieId}
    const [currentRating, setCurrentRating] = useState(0);
    const [showFullSummary, setShowFullSummary] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false);
    const [isHeaderVisible, setIsHeaderVisible] = useState(false);
    const [movieData, setMovieData] = useState<any | null>(null);
    const [loading, setLoading] = useState(false);
    const [slow, setSlow] = useState(false);

    useEffect(() => {
        let timer: number | undefined;
        if (loading) {
            // 600ms 이상 걸리면 오버레이 스피너도 띄움(유저 체감 개선)
            timer = window.setTimeout(() => setSlow(true), 600);
        } else {
            setSlow(false);
        }
        return () => {
            if (timer) window.clearTimeout(timer);
        };
    }, [loading]);

    useEffect(() => {
        const handleScroll = () => {
            setIsHeaderVisible(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // API 호출
    useEffect(() => {
        if (!id) return;

        async function fetchMovieDetail() {
            setLoading(true);
            try {
                const res = await getMovieDetail(Number(id)); // tmdbMovieId 사용
                if (res.data.success) {
                    setMovieData(res.data.data);
                    // API가 userRating을 준다고 가정
                    setCurrentRating(res.data.data.userRating || 0);
                    setIsFavorite(res.data.data.wishlisted || false);
                    console.log("영화 정보", res.data.data);
                }
            } catch (e) {
                // console.error("영화 상세 불러오기 실패:", e);
            } finally {
                setLoading(false);
            }
        }

        fetchMovieDetail();
    }, [id]);

    const handleFavoriteToggle = async () => {
        if (!id) return;
        try {
            if (isFavorite) {
                await deleteWish(Number(id));
                // console.log("위시리스트 삭제 성공");
            } else {
                await addWish(Number(id));
                // console.log("위시리스트 추가 성공");
            }
            setIsFavorite(!isFavorite);
        } catch (e) {
            // console.error("위시리스트 토글 실패:", e);
        }
    };

    const handleSimilarMovieClick = (movieId: string) =>
        navigate(`/movie/${movieId}`);

    if (loading) {
        return (
            <>
                <MovieDetailSkeleton/>
                {slow && <Spinner overlay tip="불러오는 중..."/>} {/* 선택 */}
            </>
        );
    }

    if (!movieData) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                영화 정보를 불러올 수 없습니다.
            </div>
        );
    }

    const truncatedSummary =
        movieData.overview && movieData.overview.length > 150
            ? movieData.overview.substring(0, 150) + "..."
            : movieData.overview;

    // Header button
    const favoriteButtonForHeader = (
        <button
            onClick={handleFavoriteToggle}
            className="w-8 h-8 flex items-center justify-center z-50"
        >
            <i
                className={`${
                    isFavorite
                        ? "ri-bookmark-fill text-red-500"
                        : "ri-bookmark-line text-gray-500"
                } text-2xl`}
            ></i>
        </button>
    );

    // Poster overlay button
    const favoriteButtonForPoster = (
        <button
            onClick={handleFavoriteToggle}
            className="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center cursor-pointer z-50"
        >
            <i
                className={`${
                    isFavorite
                        ? "ri-bookmark-fill text-red-500"
                        : "ri-bookmark-line text-white"
                } text-lg`}
            ></i>
        </button>
    );

    return (
        <div className="min-h-screen bg-white w-full">
            <PageHeader
                title={movieData.title}
                className={`transition-opacity duration-300 `}
                isBgVisible={isHeaderVisible}
                rightContent={favoriteButtonForHeader}
            />

            {/* 포스터 영역 */}
            <div className="relative mx-auto">
                <div className="w-full mx-auto bg-gray-200 overflow-hidden relative aspect-[2/3]">
                    <div className="w-full h-full bg-black opacity-20 absolute l-0 t-0"/>
                    <img
                        src={movieData.posterPath}
                        loading="lazy"
                        decoding="async"
                        fetchPriority="high"
                        alt={movieData.title}
                        className="w-full h-full object-cover object-top pointer-events-none"
                    />
                </div>

                {/* {!isHeaderVisible && favoriteButtonForPoster} */}

                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 pb-6">
                    <p className="text-gray-200 text-s mb-1">{movieData.originalTitle}</p>
                    <h1 className="text-white text-3xl font-bold mb-2">
                        {movieData.title}
                    </h1>

                    {/*/!* 태그 (keywords) *!/*/}
                    {/*<div className="flex flex-wrap gap-1 mb-2">*/}
                    {/*  {movieData.keywords?.slice(0, 4).map((keyword: string, idx: number) => (*/}
                    {/*      <span*/}
                    {/*          key={idx}*/}
                    {/*          className="px-2 py-0.5 rounded-full text-sm whitespace-nowrap cursor-pointer transition-colors bg-custom-red text-white border border-custom-red"*/}
                    {/*      >*/}
                    {/*    {keyword}*/}
                    {/*</span>*/}
                    {/*))}*/}
                    {/*</div>*/}

                    {/* 장르(genres) */}
                    <div
                        className="flex flex-wrap gap-1 mb-2"> {movieData.genres?.map((genre: string, idx: number) => (
                        <span key={idx}
                              className="px-2 py-0.5 rounded-full text-sm whitespace-nowrap cursor-pointer transition-colors bg-custom-red text-white border border-custom-red">
                            {genre} </span>))}
                    </div>

                    {/*/!* 개봉년도 / 장르 / 국가 *!/*/}
                    {/*<p className="text-gray-200 text-sm mb-1">*/}
                    {/*    {movieData.releaseDate?.split("-")[0]}*/}
                    {/*    /!*{movieData.releaseDate && ` · `}*!/*/}
                    {/*    /!*{movieData.genres?.join(", ")}*!/*/}
                    {/*    {movieData.countries && ` · `}*/}
                    {/*    {movieData.countries?.includes("KR") ? "국내" : "해외"}*/}
                    {/*</p>*/}

                    {/*/!* 러닝타임 / 청불 여부 *!/*/}
                    {/*<p className="text-gray-200 text-sm">*/}
                    {/*    <span>{movieData.runtime}분</span>*/}
                    {/*    <span className="px-1">·</span>*/}
                    {/*    <span>{movieData.adult ? "청불" : "전체 관람가"}</span>*/}
                    {/*</p>*/}
                    {/* 개봉년도 / 장르 / 국가 / 러닝타임 / 청불 여부 */}
                    <p className="text-gray-200 text-sm mb-1 flex flex-wrap items-center gap-1">
                        <span>{movieData.releaseDate?.split("-")[0]}</span>
                        {movieData.countries && <span>·</span>}
                        <span>{movieData.countries?.includes("KR") ? "국내" : "해외"}</span>
                        <span>·</span>
                        <span>{movieData.runtime}분</span>
                        <span>·</span>
                        <span>{movieData.adult ? "청불" : "전체 관람가"}</span>
                    </p>
                </div>
            </div>

            <div className="mx-auto px-4 py-6 w-full">
                {/* 평점 */}
                <div className="mb-6 text-center">
                    <h3 className="text-lg font-bold mb-3">평점을 남겨보세요</h3>
                    <div className="flex justify-center">
                        <StarRating
                            key={id}
                            initialRating={movieData.myRating}
                            movieId={Number(id)}
                            onRatingChange={setCurrentRating}
                            size="3xl"
                            showScore={false}
                            showComment={true}
                        />
                    </div>

                    {/* <p className="text-gray-700 mt-2">{currentComment}</p> */}
                </div>
                <hr/>

                {/* 감독 */}
                <div className="mt-6 mb-6 max-w-2xl mx-auto">
                    <h3 className="text-lg font-bold mb-3">감독</h3>
                    <p className="text-gray-700 leading-relaxed text-sm">
                        {movieData.director || "정보 없음"}
                    </p>
                </div>

                <hr/>

                {/* 줄거리 */}
                <div className="mt-6 mb-6 max-w-2xl mx-auto">
                    <h3 className="text-lg font-bold mb-3">줄거리</h3>
                    <p className="text-gray-700 leading-relaxed text-sm">
                        {showFullSummary ? movieData.overview : truncatedSummary}
                    </p>

                    <p></p>
                    {movieData.overview && movieData.overview.length > 150 && (
                        <div className="text-center mt-2">
                            <Button
                                onClick={() => setShowFullSummary(!showFullSummary)}
                                text={
                                    <>
                                        {showFullSummary ? "접기" : "더보기"}
                                        <i
                                            className={`ri-arrow-${
                                                showFullSummary ? "up" : "down"
                                            }-s-fill`}
                                        ></i>
                                    </>
                                }
                                variant="empty"
                                className="text-blue-600 text-sm cursor-pointer"
                            />
                        </div>
                    )}
                </div>

                <hr className="my-8 border-gray-300"/>
                {/* 비슷한 영화 */}
                {movieData.similarMovies && movieData.similarMovies.length > 0 ? (
                    <RowMovieSection
                        title="비슷한 영화"
                        movies={movieData.similarMovies.map((m: any) => ({
                            movieId: String(m.movieId),
                            title: m.title,
                            posterUrl: m.posterPath,
                        }))}
                        onMovieClick={handleSimilarMovieClick}
                        hideRank={true}
                    />
                ) : (
                    <RowMovieSkeleton title="비슷한 영화"/>
                )}
            </div>
        </div>
    );
}
