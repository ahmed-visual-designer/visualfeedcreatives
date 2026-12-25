import { NextResponse } from 'next/server'
import { getPlatformByDomain } from '@/lib/constants'

export async function POST(request: Request) {
  try {
    const { url } = await request.json()

    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 })
    }

    const trimmedUrl = url.trim()

    // Handle Base64 Data URLs directly
    if (trimmedUrl.startsWith('data:image/')) {
      return NextResponse.json({
        url: '#',
        title: 'Custom Image Reference',
        description: 'Pasted / Uploaded visual reference',
        imageUrl: trimmedUrl,
        platform: 'Direct Upload',
        platformId: 'web',
        platformColor: '#ff4d00',
      })
    }

    const detectedPlatform = getPlatformByDomain(trimmedUrl)

    let parsedUrl: URL
    try {
      parsedUrl = new URL(trimmedUrl)
    } catch {
      return NextResponse.json({ error: 'Invalid URL format' }, { status: 400 })
    }

    const domain = parsedUrl.hostname.replace('www.', '')
    let title = `${detectedPlatform?.name || domain} Reference`
    let description = ''
    let imageUrl = ''

    // 1. Check if the link itself is directly an image
    if (
      trimmedUrl.match(/\.(jpeg|jpg|png|webp|gif|avif|svg)($|\?)/i) ||
      trimmedUrl.includes('images.unsplash.com') ||
      trimmedUrl.includes('pinimg.com') ||
      trimmedUrl.includes('mir-s3-cdn-cf.behance.net') ||
      trimmedUrl.includes('cdn.dribbble.com') ||
      trimmedUrl.includes('i.imgur.com') ||
      trimmedUrl.includes('res.cloudinary.com')
    ) {
      imageUrl = trimmedUrl
      title = `${detectedPlatform?.name || 'Image'} Reference`
    } else {
      // 2. Fetch page HTML to extract Open Graph metadata
      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 6000)

        const res = await fetch(trimmedUrl, {
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
            Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
          },
          signal: controller.signal,
        })
        clearTimeout(timeoutId)

        if (res.ok) {
          const html = await res.text()

          // Extract title
          const ogTitleMatch =
            html.match(/<meta\s+property=["']og:title["']\s+content=["'](.*?)["']/i) ||
            html.match(/<meta\s+content=["'](.*?)["']\s+property=["']og:title["']/i) ||
            html.match(/<meta\s+name=["']twitter:title["']\s+content=["'](.*?)["']/i)
          const titleTagMatch = html.match(/<title[^>]*>(.*?)<\/title>/i)

          if (ogTitleMatch && ogTitleMatch[1]) {
            title = ogTitleMatch[1].replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"')
          } else if (titleTagMatch && titleTagMatch[1]) {
            title = titleTagMatch[1].replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"')
          }

          // Extract image from Open Graph / Twitter Cards / JSON-LD / Img tags
          const ogImageMatch =
            html.match(/<meta\s+property=["']og:image:secure_url["']\s+content=["'](.*?)["']/i) ||
            html.match(/<meta\s+property=["']og:image["']\s+content=["'](.*?)["']/i) ||
            html.match(/<meta\s+content=["'](.*?)["']\s+property=["']og:image["']/i) ||
            html.match(/<meta\s+name=["']twitter:image["']\s+content=["'](.*?)["']/i) ||
            html.match(/<meta\s+content=["'](.*?)["']\s+name=["']twitter:image["']/i) ||
            html.match(/<link\s+rel=["']image_src["']\s+href=["'](.*?)["']/i)

          if (ogImageMatch && ogImageMatch[1]) {
            imageUrl = ogImageMatch[1]
          } else {
            // Check JSON-LD for image
            const jsonLdMatch = html.match(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i)
            if (jsonLdMatch && jsonLdMatch[1]) {
              try {
                const parsedLd = JSON.parse(jsonLdMatch[1])
                if (typeof parsedLd.image === 'string') {
                  imageUrl = parsedLd.image
                } else if (Array.isArray(parsedLd.image) && parsedLd.image.length > 0) {
                  imageUrl = typeof parsedLd.image[0] === 'string' ? parsedLd.image[0] : parsedLd.image[0]?.url
                } else if (parsedLd.thumbnailUrl) {
                  imageUrl = parsedLd.thumbnailUrl
                }
              } catch {
                // Ignore JSON-LD parse errors
              }
            }
          }

          // Resolve relative image URLs
          if (imageUrl) {
            if (imageUrl.startsWith('//')) {
              imageUrl = 'https:' + imageUrl
            } else if (imageUrl.startsWith('/')) {
              imageUrl = `${parsedUrl.protocol}//${parsedUrl.host}${imageUrl}`
            }
          }

          // Extract description
          const ogDescMatch =
            html.match(/<meta\s+property=["']og:description["']\s+content=["'](.*?)["']/i) ||
            html.match(/<meta\s+name=["']description["']\s+content=["'](.*?)["']/i)
          if (ogDescMatch && ogDescMatch[1]) {
            description = ogDescMatch[1].replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"')
          }
        }
      } catch (e) {
        console.warn('Metadata preview scraping note:', e)
      }
    }

    // 3. Fallback: if no image was extracted, fallback to Unsplash aesthetic gradient placeholder or snapshot
    if (!imageUrl) {
      imageUrl = `https://image.thum.io/get/width/1000/crop/750/noanimate/${encodeURIComponent(trimmedUrl)}`
    } else if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
      // Proxy the image to bypass CORS and hotlink protection
      imageUrl = `https://images.weserv.nl/?url=${encodeURIComponent(imageUrl)}&w=800&fit=inside`
    }

    return NextResponse.json({
      url: trimmedUrl,
      title: title || `${detectedPlatform?.name || domain} Reference`,
      description,
      imageUrl,
      platform: detectedPlatform?.name || domain || 'Web',
      platformId: detectedPlatform?.id || 'web',
      platformColor: detectedPlatform?.color || '#001f60',
    })
  } catch (error: unknown) {
    console.error('Error fetching link preview:', error)
    return NextResponse.json(
      { error: 'Failed to fetch link preview' },
      { status: 500 }
    )
  }
}
