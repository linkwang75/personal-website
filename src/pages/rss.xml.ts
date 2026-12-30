import {getCollection} from 'astro:content'
export async function GET({url}: {url:URL}){
 const en=url.pathname.startsWith('/en/')
 const root='https://linkwang.pages.dev'+(en?'/en/':'/')
 const posts=(await getCollection(en?'english':'posts')).filter(p=>!p.data.draft).sort((a,b)=>+b.data.date-+a.data.date)
 const name=en?'Link Wang’s Lab Notes':'Link林的实验日记'
 const escape=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xml:base="./"><channel><title>${name}</title><link>${root}</link><description>${name}</description>${posts.map(p=>`<item><title>${escape(p.data.title)}</title><link>${root}posts/${p.id}/</link><pubDate>${p.data.date.toUTCString()}</pubDate></item>`).join('')}</channel></rss>`,{headers:{'Content-Type':'application/rss+xml'}})
}
