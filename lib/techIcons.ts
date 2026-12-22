import {
  siAngular,
  siCapacitor,
  siCloudflare,
  siDatadog,
  siDigitalocean,
  siDotnet,
  siExpo,
  siFirebase,
  siFlutter,
  siGreensock,
  siIonic,
  siJavascript,
  siKotlin,
  siMapbox,
  siMariadb,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siOwasp,
  siPhp,
  siPostgresql,
  siPrisma,
  siPython,
  siRailway,
  siReact,
  siRevenuecat,
  siShopify,
  siStrapi,
  siSupabase,
  siSwift,
  siVercel,
  siWoocommerce,
  siWordpress,
} from "simple-icons";

export type TechIcon =
  | { kind: "path"; path: string; hex: string }
  | { kind: "src"; src: string };

const si = (i: { path: string; hex: string }): TechIcon => ({
  kind: "path",
  path: i.path,
  hex: i.hex,
});

/**
 * Brand marks for the tech chips on case studies. simple-icons lacks some
 * vendors (AWS, Azure) for trademark reasons; those use the self-hosted
 * devicon SVGs in public/images/tech. Unknown names fall back to a monogram.
 */
const ICONS: Record<string, TechIcon> = {
  Angular: si(siAngular),
  Capacitor: si(siCapacitor),
  Cloudflare: si(siCloudflare),
  Datadog: si(siDatadog),
  DigitalOcean: si(siDigitalocean),
  ".NET": si(siDotnet),
  Expo: si(siExpo),
  Firebase: si(siFirebase),
  Flutter: si(siFlutter),
  GSAP: si(siGreensock),
  Ionic: si(siIonic),
  JavaScript: si(siJavascript),
  Kotlin: si(siKotlin),
  Mapbox: si(siMapbox),
  MariaDB: si(siMariadb),
  MySQL: si(siMysql),
  NestJS: si(siNestjs),
  "Next.js": si(siNextdotjs),
  "Node.js": si(siNodedotjs),
  "OWASP ASVS": si(siOwasp),
  "OWASP MASVS": si(siOwasp),
  PHP: si(siPhp),
  PostgreSQL: si(siPostgresql),
  Prisma: si(siPrisma),
  Python: si(siPython),
  Railway: si(siRailway),
  React: si(siReact),
  "React Native": si(siReact),
  RevenueCat: si(siRevenuecat),
  Shopify: si(siShopify),
  Liquid: si(siShopify),
  Strapi: si(siStrapi),
  Supabase: si(siSupabase),
  Swift: si(siSwift),
  Vercel: si(siVercel),
  WooCommerce: si(siWoocommerce),
  WordPress: si(siWordpress),
  AWS: { kind: "src", src: "/images/tech/aws.svg" },
  "AWS S3": { kind: "src", src: "/images/tech/aws.svg" },
  "Amazon S3": { kind: "src", src: "/images/tech/aws.svg" },
  Azure: { kind: "src", src: "/images/tech/azure.svg" },
};

export function techIcon(name: string): TechIcon | undefined {
  return ICONS[name];
}
