import Image from "next/image";
import MovieRow from "../components/MovieRow";
import { tmdb } from "../lib/tmdb";

export default async function Home() {
  const popular = await tmdb("/movie/popular?language=en-US&page=1");
  const topRated = await tmdb("/movie/top_rated?language=en-US&page=1");
  const upcoming = await tmdb("/movie/upcoming?language=en-US&page=1");

  const hero = popular.results[0];

  return (
    <main className="min-h-screen bg-neutral-900 text-white">
      {/* Hero Banner */}
      <section className="relative w-full mb-10" style={{ height: "70vh" }}>

      <Image
      src={`https://image.tmdb.org/t/p/original${hero.backdrop_path}`}
      alt={hero.title}
      fill
      priority
      sizes="100vw"
      className="object-cover"
/>
        <div className="absolute bottom-10 left-10 max-w-xl">
          <h1 className="text-5xl font-bold drop-shadow-lg">{hero.title}</h1>
          <p className="mt-4 text-sm text-gray-200 drop-shadow-lg">
            {hero.overview}
          </p>
        </div>
      </section>

      {/* Movie Rows */}
      <MovieRow title="Popular" movies={popular.results} />
      <MovieRow title="Top Rated" movies={topRated.results} />
      <MovieRow title="Upcoming" movies={upcoming.results} />
    </main>
  );
}
