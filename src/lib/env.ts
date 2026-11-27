const defaultSiteUrl = "https://chatfieldplumbing.co.nz";

export function readEnvironment(
  environment: Readonly<{ NEXT_PUBLIC_SITE_URL?: string }> = {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  },
) {
  const value = environment.NEXT_PUBLIC_SITE_URL ?? defaultSiteUrl;
  let siteUrl: URL;

  try {
    siteUrl = new URL(value);
  } catch {
    throw new Error("NEXT_PUBLIC_SITE_URL must be an absolute HTTPS origin.");
  }

  if (
    siteUrl.protocol !== "https:" ||
    siteUrl.username ||
    siteUrl.password ||
    siteUrl.pathname !== "/" ||
    siteUrl.search ||
    siteUrl.hash
  ) {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL must be an HTTPS origin without credentials, a path, query or fragment.",
    );
  }

  return Object.freeze({ siteUrl: siteUrl.origin });
}
