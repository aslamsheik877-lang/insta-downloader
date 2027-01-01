export type SiteConfig = typeof siteConfig

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://insta-downloader-wheat.vercel.app'
).replace(/\/+$/, '')

export const siteConfig = {
  name: 'InstaDownloader',
  shortName: 'InstaDL',
  tagline:
    'Download TikTok, Instagram, Facebook & YouTube videos in HD — Free, No Login',
  description:
    'Free online downloader for TikTok, Instagram, Facebook, YouTube & more. Save HD videos, Reels, Shorts, MP3 audio. No signup, no limits.',
  url: siteUrl,
  ogImage: `${siteUrl}/opengraph-image.png`,
  ogImageAlt:
    'InstaDownloader — Free HD video downloader for TikTok, Instagram, Facebook, YouTube. No login required.',
  locale: 'en_US',
  foundingYear: 2025,
  supportEmail: 'asalmsheikh026@gmail.com',
  author: {
    name: 'Asalm Sheikh',
    url: 'https://github.com/asalmsheikh026',
    twitter: '',
    jobTitle: 'Web Developer',
  },
  links: {
    twitter: '',
    github: 'https://github.com/asalmsheikh026',
    portfolio: '',
    reely: '',
    telegram: 'https://t.me/InstaDownload444bot',
  },
  twitterTag: '',
  keywords: [
    'TikTok downloader',
    'TikTok video downloader',
    'TikTok HD downloader',
    'TikTok MP3 downloader',
    'Instagram video downloader',
    'Instagram reels downloader',
    'Instagram reel downloader',
    'Facebook video downloader',
    'Facebook reels downloader',
    'YouTube video downloader',
    'YouTube Shorts downloader',
    'YouTube MP3 downloader',
    'free video downloader',
    'HD video downloader',
    'online video downloader',
    'social media downloader',
    'video saver online',
    'TikTok downloader no login',
    'Instagram downloader no login',
    'Facebook downloader no login',
    'TikTok downloader mobile',
    'TikTok downloader iPhone',
    'TikTok downloader Android',
    'reels downloader',
    'shorts downloader',
    'MP4 downloader',
    'MP3 extractor',
    'video to MP3',
  ],
}
