export type PageParams = {
  slug: string;
  locale: string;
};

export async function getPageData(params: PageParams): Promise<string> {
  const response = await fetch(`/api/pages/${params.slug}?lang=${params.locale}`);
  const text = await response.text();
  return text;
}
