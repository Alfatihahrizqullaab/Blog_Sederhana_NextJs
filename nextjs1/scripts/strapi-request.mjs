import { writeFileSync } from "node:fs";
import qs from 'qs';

    const url = 'http://localhost:1337/api/posts' + '?' +
    qs.stringify(
        {
            filters: {
                slug: {
                    $eq: "alfarizz"
                }
            },
            fields: ["slug", "title", "description", "publishedAt", "body", "author"],
            populate: {image: {fields: ["url"] }},
            sort: ["publishedAt:desc"],
            pagination: {pageSize: 1, withCount: false}
        },
        {encodeValuesOnly: true}
    )

    const response = await fetch(url);
    const body = await response.json();
    const posts = JSON.stringify(body, null, 2);

    const file = 'scripts/strapi-response.json'
    writeFileSync(file, posts, 'utf8') // Menulis data JSON (posts) ke file scripts/strapi-response.json dengan encoding UTF-8.