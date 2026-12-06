import type { APIRoute } from "astro";
import { searchEntries } from "../briefs";

// An endpoint, not a page: the build writes what GET returns to
// /market-watch/search-index.json. Only the search page downloads it.
export const GET: APIRoute = async () => new Response(JSON.stringify(await searchEntries()));
