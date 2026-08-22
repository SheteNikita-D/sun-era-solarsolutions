import work5kw from "@/assets/work-5kw-tower.jpg.asset.json";
import work3kw from "@/assets/work-3kw.jpg.asset.json";
import workRooftop from "@/assets/work-rooftop.webp.asset.json";

/**
 * Completed installations. Only details visible in the photos supplied by the
 * business are recorded here — no invented capacities, dates or clients.
 */
export const COMPLETED_WORK = [
  {
    src: work5kw.url,
    title: "5KW Solar System on Tower",
    location: "Jaikheda, Maharashtra",
    alt: "5KW solar system mounted on a raised tower structure above a rooftop in Jaikheda",
  },
  {
    src: work3kw.url,
    title: "3KW Solar System",
    location: "Ahilyanagar, Maharashtra",
    alt: "3KW rooftop solar system on an elevated galvanised mounting structure in Ahilyanagar",
  },
  {
    src: workRooftop.url,
    title: "Rooftop Solar System",
    location: "Makhmalabad Road, Nashik",
    alt: "Rooftop solar panel array installed near Makhmalabad Road, Nashik",
  },
] as const;
