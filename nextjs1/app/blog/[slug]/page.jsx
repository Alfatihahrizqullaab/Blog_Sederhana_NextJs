import Heading from "@/components/Heading";
import { getPost, getSlugs } from "@/lib/post";
import ShereLinkButton from "../../../components/ShereLinkButton";
import Image from "next/image";


// import { marked }
export async function generateMetadata(props) {
    const {slug} = await props.params;
    const post = await getPost(slug)
    return {
        title: post.title,
        description: post.description,
    }
    
}

// membuat params yang terhubung dengan getSlugs
export async function generateStaticParams() {
    const slugs = await getSlugs();
    return slugs.map((slug) => ({slug}))
}


export default async function BelajarNextJsPage(props){
    const { slug } = await props.params; // WAJIB pakai await

    const post = await getPost(slug);

    return(
        <>
            <Heading>{post.title}</Heading>
            <div className="flex gap-3 pb-2 items-baseline">
                <p className="italic text-sm pb-2">
                    {post.date} - {post.author}
                </p>
                <ShereLinkButton></ShereLinkButton> 
            </div>
            
            <Image 
                src={post.image}
                width={640}
                height={360}
                className="mb-2 rounded"
                alt={post.title} // ✔ tambahkan alt
            />
            
            {/* <p>Hello world, this is next.js app</p>  */}
            <article className="max-w-screen-sm prose" dangerouslySetInnerHTML={{ __html: post.body}}></article>
        </>
    )
}