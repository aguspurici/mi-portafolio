const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const site = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ||
  (productionDomain ? 'https://' + productionDomain : 'http://localhost:3000')
);
