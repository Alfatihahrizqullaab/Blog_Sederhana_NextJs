"use client";
import { useState } from "react";
import { LinkIcon } from "@heroicons/react/24/solid";



export default function ShereLinkButton(){
    const [copied, setCopied] = useState(false);
    // fungsi mengubah suatu state copy link
    function handleClick(){
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    }

    return(
        <button className="border flex gap-1 items-center px-2 py-1 rounded text-gray-500 text-sm hover:bg-gray-200 hover:text-gray-700" onClick={handleClick}>
            <LinkIcon className='h-4 w-4'></LinkIcon>
            {copied? "Link Copied": "Shere Link"}
        </button>
    )
}