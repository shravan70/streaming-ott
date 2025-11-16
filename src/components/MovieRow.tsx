"use client"; // ensures client-side behavior for onClick navigation

import Image from "next/image";
import Link from "next/link";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
}

interface MovieRowProps {
  title: string;
  movies: Movie[];
}

export default function MovieRow({ title, movies }: MovieRowProps) {
  return (
    <section className="mb-10">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <div className="flex gap-4 overflow-x-auto scrollbar-hide">
        {movies.map((movie) => (
          <Link key={movie.id} href={`/movie/${movie.id}`} className="flex-shrink-0 w-40 cursor-pointer transform hover:scale-105 transition duration-300">
            <div className="relative w-40 h-60">
              <Image
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                fill
                className="object-cover rounded-lg"
              />
            </div>
            <p className="mt-2 text-sm truncate">{movie.title}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
