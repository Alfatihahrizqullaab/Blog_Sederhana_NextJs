  import { readFile, readdir } from "fs/promises";
  import path from "path";
  import { marked } from "marked";
  import matter from "gray-matter";


  // fungsi mengambil data yang ada pada file makedown 
  export async function getPost(slug) {
    const filePath = path.join(process.cwd(), "content", "blog", `${slug}.md`);

    const text = await readFile(filePath, "utf8");

    const { content, data } = matter(text);
    const body = marked(content);

    return {
      title: data.title,
      image: data.image,
      description: data.description,
      author: data.author,
      date: data.date,
      slug,
      body,
    };
  }

  // function agar bisa digenerte oleh next
  export async function getSlugs() {
    const dir = path.join(process.cwd(), "content", "blog");
    const files = await readdir(dir);

    const slugs = files
      .filter((f) => f.endsWith(".md"))
      .map((f) => f.replace(".md", ""));

    return slugs; // ← WAJIB
  }

  // fungsi membuat sebuah perulangan yang ada pada post
  export async function getAllPost() {
    const slugs = await getSlugs();

    const posts = [];

    for(const slug of slugs){
      const post = await getPost(slug);
      posts.push(post)
    }

    return posts;
  }


