import { tmdb } from "../../../lib/tmdb";
import Image from "next/image";

export default async function MoviePage({ params }: { params: { id: string } }) {
  const movie = await tmdb(`/movie/${params.id}?language=en-US`);

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <h1 className="text-4xl font-bold">{movie.title}</h1>

      <div className="relative w-60 h-90 mt-6">
        <Image
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          fill
          className="object-cover rounded-xl"
        />
      </div>

      <p className="text-gray-300 mt-4">{movie.overview}</p>
    </main>
  );
}
