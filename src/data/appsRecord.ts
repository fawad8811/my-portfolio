/**
 * My Apps Record – from Google Sheet.
 * Add real URLs and optional image/summary for each app.
 * @see https://docs.google.com/spreadsheets/d/1-pV7abtUNmyX4lM7rbP8XttLyo-3bfpn8IpW96-nNgI/edit?gid=0#gid=0
 */

export type AppRecord = {
  name: string;
  slug: string;
  /** Cover image URL for card and detail page */
  image?: string;
  /** Short description for detail page */
  summary?: string;
  /** Figma design link */
  figma?: string;
  /** Play Store or APK link */
  android?: string;
  /** App Store link */
  ios?: string;
  /** Web app or admin link */
  web?: string;
};

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const appsRecord: AppRecord[] = [
  { name: "Gatcha B2B", slug: slugify("Gatcha B2B"), figma: "", web: "https://gatcha-b2b-feedback.netlify.app/" },
  {
    name: "Sharjah Promotions",
    slug: slugify("Sharjah Promotions"),
    figma: "",
    android: "https://play.google.com/store/apps/details?id=com.app.sharjahpromotions&pcampaignid=web_share",
    ios: "https://apps.apple.com/us/app/sharjah-promotions/id6748413650",
    web: "",
  },
  {
    name: "iXRCISE: Dumbbell Workouts",
    slug: slugify("iXRCISE: Dumbbell Workouts"),
    figma: "",
    android: "",
    ios: "",
  },
  {
    name: "Slot trail",
    slug: slugify("Slot trail"),
    figma: "",
    android: "",
    ios: "",
  },
  {
    name: "Hoyzee",
    slug: slugify("Hoyzee"),
    figma: "",
    android: "",
    ios: "",
    web: "",
  },
  {
    name: "Planet Matters",
    slug: slugify("Planet Matters"),
    figma: "",
    android: "",
    ios: "",
  },
  {
    name: "Rural Response",
    slug: slugify("Rural Response"),
    figma: "",
    android: "",
    ios: "",
  },
  { name: "Blolabel", slug: slugify("Blolabel"), figma: "", android: "" },
  { name: "Branddeal", slug: slugify("Branddeal"), figma: "", android: "" },
  { name: "Train Mego", slug: slugify("Train Mego"), figma: "", android: "" },
  { name: "MyTeracce", slug: slugify("MyTeracce"), figma: "", android: "" },
  { name: "Creta", slug: slugify("Creta"), figma: "", android: "" },
  {
    name: "Roam At Will",
    slug: slugify("Roam At Will"),
    figma: "",
    android: "",
    web: "",
  },
  { name: "crypgo", slug: slugify("crypgo"), figma: "" },
  { name: "Camara detection app", slug: slugify("Camara detection app") },
  {
    name: "Uni Time Management System",
    slug: slugify("Uni Time Management System"),
  },
];

export function getAppBySlug(slug: string): AppRecord | undefined {
  return appsRecord.find((a) => a.slug === slug);
}
