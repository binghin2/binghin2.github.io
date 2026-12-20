import { getCollection, type CollectionEntry } from "astro:content";
import type { PaginateFunction } from "astro";
import rss from "@astrojs/rss";
import { getSortedPosts } from "./getSortedPosts";
import { getPostSlug, getPostUrl } from "./getPostPaths";
import { getUniqueTags } from "./getUniqueTags";
import { slugifyAll } from "./slugify";
import config from "@/config";

// 글은 src/content/posts/<언어>/<slug>.mdx 에 둔다. 같은 slug면 언어 버튼이 서로 이어 준다.
export const LOCALES = ["en", "ko"] as const;
export const SITE_DESC: Record<string, string> = { en: config.site.description, ko: "AI·데이터·연구 기록" };

export const postLocale = (id: string) => id.split("/")[0];

export async function getPosts(locale: string, withDrafts = true) {
  return getCollection("posts", p => postLocale(p.id) === locale && (withDrafts || !p.data.draft));
}

/** posts/[...slug] 의 getStaticPaths */
export async function postSlugPaths(locale: string) {
  const sorted = getSortedPosts(await getPosts(locale));
  const adj = (p: CollectionEntry<"posts"> | undefined) =>
    p ? { id: p.id, title: p.data.title, filePath: p.filePath } : null;
  return sorted.map((post, i) => ({
    params: { slug: getPostSlug(post.id, post.filePath) },
    props: { post, prevPost: adj(sorted[i + 1]), nextPost: adj(sorted[i - 1]) },
  }));
}

/** posts/[...page] 의 getStaticPaths */
export async function postPagePaths(locale: string, paginate: PaginateFunction) {
  return paginate(getSortedPosts(await getPosts(locale, false)), { pageSize: config.posts.perPage });
}

/** tags/[tag]/[...page] 의 getStaticPaths */
export async function tagPagePaths(locale: string, paginate: PaginateFunction) {
  const posts = await getPosts(locale, false);
  return getUniqueTags(posts).flatMap(({ tag, tagName }) =>
    paginate(getSortedPosts(posts.filter(({ data }) => slugifyAll(data.tags).includes(tag))), {
      params: { tag },
      props: { tagName },
      pageSize: config.posts.perPage,
    })
  );
}

export async function rssFor(locale: string) {
  return rss({
    title: config.site.title,
    description: SITE_DESC[locale],
    site: config.site.url,
    items: getSortedPosts(await getPosts(locale)).map(({ data, id, filePath }) => ({
      link: getPostUrl(id, filePath, locale),
      title: data.title,
      description: data.description,
      pubDate: new Date(data.modDatetime ?? data.pubDatetime),
    })),
  });
}
