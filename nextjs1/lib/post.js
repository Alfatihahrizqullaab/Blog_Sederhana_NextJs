import qs from "qs";
import { marked } from "marked";

const BACKEND_URL = "http://localhost:1337";

export async function getPost(slug) {
  const { data } = await fetchPosts({
    filters: { slug: { $eq: slug } },
    populate: { image: { fields: ["url"] } },
    pagination: { pageSize: 1, withCount: false },
  });

  const item = data[0];
  if (!item) return null;

  return {
    ...toPost(item), // FIXED: item not {item}
    body: marked(item.body || "", { headerIds: false, mangle: false }),
  };
}

export async function getSlugs() {
  const { data } = await fetchPosts({
    fields: ["slug"],
    sort: ["publishedAt:desc"],
    pagination: { pageSize: 100 },
  });

  return data.map((post) => post.slug); 
}


export async function getAllPost() {
  const { data } = await fetchPosts({
    fields: ["slug", "title", "description", "publishedAt", "body", "author"],
    populate: { image: { fields: ["url"] } },
    sort: ["publishedAt:desc"],
    pagination: { pageSize: 3 },
  });

  return data.map(toPost); // FIXED
}


async function fetchPosts(parameters) {
  const url =
    BACKEND_URL +
    "/api/posts?" +
    qs.stringify(parameters, { encodeValuesOnly: true });

  const response = await fetch(url);
  return await response.json();
}


function toPost(item) {
  return {
    slug: item.slug,              // FIXED
    title: item.title,            // FIXED
    description: item.description,
    author: item.author,
    date: item.publishedAt?.slice(0, 10),
    image: item.image?.url
      ? BACKEND_URL + item.image.url
      : null,                     // FIXED
  };
}
