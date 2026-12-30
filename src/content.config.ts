import {defineCollection,z} from 'astro:content'
import {glob} from 'astro/loaders'
const schema=z.object({title:z.string(),date:z.coerce.date(),tag:z.string(),draft:z.boolean().default(false)})
export const collections={
 posts:defineCollection({loader:glob({pattern:'*/index.md',base:'./src/posts'}),schema}),
 english:defineCollection({loader:glob({pattern:'*.md',base:'./src/en'}),schema})
}
