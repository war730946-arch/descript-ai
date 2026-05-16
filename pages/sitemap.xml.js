const EXTERNAL_DATA_URL = 'https://descriptai.com'

function generateSiteMap(posts) {
  return `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <url>
       <loc>${EXTERNAL_DATA_URL}</loc>
       <changefreq>weekly</changefreq>
       <priority>1.0</priority>
     </url>
     <url>
       <loc>${EXTERNAL_DATA_URL}/generate</loc>
       <changefreq>weekly</changefreq>
       <priority>0.9</priority>
     </url>
     <url>
       <loc>${EXTERNAL_DATA_URL}/pricing</loc>
       <changefreq>monthly</changefreq>
       <priority>0.8</priority>
     </url>
     <url>
       <loc>${EXTERNAL_DATA_URL}/blog</loc>
       <changefreq>weekly</changefreq>
       <priority>0.7</priority>
     </url>
     ${posts.map(({ slug }) => {
       return `
       <url>
           <loc>${`${EXTERNAL_DATA_URL}/blog/${slug}`}</loc>
           <changefreq>monthly</changefreq>
           <priority>0.6</priority>
       </url>
       `
     }).join('')}
   </urlset>
 `
}

function BlogSiteMap() {
  const posts = [
    { slug: 'how-to-write-seo-product-descriptions' },
    { slug: 'best-amazon-product-description-examples' },
    { slug: 'ai-for-ecommerce-ultimate-guide-2026' },
    { slug: 'etsy-seo-tips-sellers' },
    { slug: 'shopify-product-description-optimization' },
  ]

  const sitemap = generateSiteMap(posts)

  return (
    <div
      dangerouslySetInnerHTML={{ __html: sitemap }}
    />
  )
}

export async function getServerSideProps({ res }) {
  const posts = [
    { slug: 'how-to-write-seo-product-descriptions' },
    { slug: 'best-amazon-product-description-examples' },
    { slug: 'ai-for-ecommerce-ultimate-guide-2026' },
    { slug: 'etsy-seo-tips-sellers' },
    { slug: 'shopify-product-description-optimization' },
  ]

  const sitemap = generateSiteMap(posts)

  res.setHeader('Content-Type', 'text/xml')
  res.write(sitemap)
  res.end()

  return {
    props: {},
  }
}

export default BlogSiteMap
