import Heading from "@/components/Heading";
import type { Metadata } from 'next'
 
export const metadata: Metadata = {
  title: 'Situs Next.Js',
  description: "Belajar NEXT JS dari dasar",
}

export default function Home(){
    return(
        <>
            <Heading>My Next Js App</Heading>
            <p>Hello world, this is next.js app</p> 
        </>
    )
}