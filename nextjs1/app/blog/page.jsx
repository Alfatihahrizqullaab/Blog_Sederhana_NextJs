import Heading from "@/components/Heading"
import PostCard from "@/components/PostCard";
import Link from "next/link";
import { getAllPost } from "../../lib/post";

export default async function BlogPage(){
    const posts = await getAllPost();
    console.log(posts);
    return(
        <>
            <Heading>Blog</Heading>
            <h2 className="text-2xl mb-3">List of posts</h2> 
            <ul>
                <li>
                    <Link href='/blog/belajar-nextjs'>Belajar Next Js</Link>
                </li>
                <li>
                    <Link href='/blog/latihan-route-next'>Latihan Route NEXT</Link>
                </li>
            </ul>

            {posts.map((post) => {
                return(
                    <PostCard 
                        key={post.slug} // wajib ada
                        title={post.title}
                        href={`/blog/${post.slug}`}
                        image={post.image}
                        description={post.description}
                        date={post.date}
                        author={post.author}
                />
                )     
            })}

            {/* <PostCard 
                title="Belajar Next JS"
                href="/blog/belajar-nextjs"
                image="/images/image-1.jpg"
                description="Belajar Next.js"
                date="13.01.2022"
                author="Admin"
            /> */}
        </>
    )
}