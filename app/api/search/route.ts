import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json({ results: [] });
  }

  const res = await fetch(
    `https://api.themoviedb.org/3/search/movie?api_key=${process.env.TMDB_API_KEY}&query=${encodeURIComponent(query)}&language=fr-FR`
  );
  const data = await res.json();

  const results = (data.results || []).slice(0, 8).map((m: any) => ({
    id: m.id,
    title: m.title,
    year: m.release_date?.slice(0, 4) ?? '',
    poster: m.poster_path
      ? `${process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE}${m.poster_path}`
      : null,
    overview: m.overview ?? '',
  }));

  return NextResponse.json({ results });
}