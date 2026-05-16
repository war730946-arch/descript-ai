import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function generateDescription({ productName, category, features, tone, keywords, language }) {
  const prompt = `You are an expert e-commerce copywriter. Write a compelling, SEO-optimized product description.

Product Name: ${productName}
Category: ${category || 'General'}
Key Features: ${features || 'Not specified'}
Tone: ${tone || 'Professional'}
Target Keywords: ${keywords || 'Not specified'}
Language: ${language || 'English'}

Write a complete product description including:
1. An attention-grabbing headline/title (with primary keyword)
2. A persuasive opening paragraph (3-4 sentences)
3. Key features section (bullet points)
4. Benefits section explaining why this product solves customer problems
5. SEO meta description (max 160 characters)
6. 5 relevant SEO tags/hashtags

Format the response as JSON with keys: headline, description, features, benefits, metaDescription, tags`

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a professional e-commerce copywriter. Always respond with valid JSON." },
        { role: "user", content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 1500,
    })

    const content = completion.choices[0]?.message?.content
    if (!content) throw new Error('No content generated')

    // Try to parse JSON, fall back to text
    try {
      return JSON.parse(content)
    } catch {
      return { raw: content }
    }
  } catch (error) {
    console.error('OpenAI API error:', error)
    throw new Error(error.message || 'Failed to generate description')
  }
}

export default openai
