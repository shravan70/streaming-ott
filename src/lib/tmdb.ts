const BASE_URL = "https://api.themoviedb.org/3";

export async function tmdb(path: string) {
  const url = `${BASE_URL}${path}`;
  console.log("Fetching URL:", url);
  console.log("TMDB token exists:", !!process.env.TMDB_ACCESS_TOKEN);

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
      Accept: "application/json",
    },
    next: { revalidate: 3600 }, // cache 1 hour
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("TMDB fetch failed:", text);
    throw new Error("TMDB fetch failed");
  }

  return res.json();
}
