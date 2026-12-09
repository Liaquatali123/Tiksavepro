export const SITE_NAME = 'TikSave Pro';
export const SITE_DESCRIPTION = 'Download public TikTok videos in HD, with no watermark when available. Save MP4 video or MP3 audio directly to your device with a simple online downloader.';
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://tiksavepro.vercel.app').replace(/\/$/, '');
export const CONTACT_EMAIL = 'liaqatalicontact001@gmail.com';
export const absoluteUrl = (path: string) => new URL(path, `${SITE_URL}/`).toString();
