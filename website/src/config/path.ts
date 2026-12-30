export const pathOf = (url: string) =>
  url.split("#")[0].replace(/\/$/, "") || "/";
