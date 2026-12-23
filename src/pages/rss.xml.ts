import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";
import { byNewest } from "../lib/sort";

export async function GET(context: APIContext) {
  const site = context.site?.toString() ?? "https://revistamicelio.com";

  const posts = (await getCollection("publicaciones")).sort(byNewest);

  return rss({
    title: "Revista Micelio",
    description:
      "Revista Micelio es un proyecto editorial colombiano dedicado a la exploración de historias y figuras más-que-humanas.",
    site,
    items: posts.map((post) => ({
      title: post.data.titulo,
      pubDate: post.data.fecha,
      description: post.data.resumen ?? "",
      link: `/publicaciones/${post.id}/`,
    })),
    customData: `<language>es</language>`,
  });
}
