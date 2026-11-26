# Adding your real video and photos

Everything is controlled from `IMAGES` in `lib/config.js`. Leave a value as `null` and the site shows its built-in illustration instead, so you can add media one piece at a time.

## 1. Hero video

**What to film or choose**
- 10 to 20 seconds, one continuous shot, calm movement (aerial of a skyline, beach, plane wing, city street). Fast cuts and shaky footage are tiring behind text.
- Landscape 16:9, at least 1920 x 1080.
- Nothing important on the left half, because the headline sits there.
- No audio track. Browsers only autoplay muted video.

**Where to get footage**
- Best: your own footage, or clips from the airlines, hotels and tourism boards you sell. They often supply free promotional video if you ask.
- Free stock: Pexels Videos, Pixabay Videos, Coverr. Their licenses allow commercial use, but read the license on each clip and avoid clips showing recognizable people or brand logos.
- Paid stock: Envato, Storyblocks, Adobe Stock, if you want more choice.

**Compress it.** A raw clip is often 100 MB or more. Aim for 3 to 6 MB. With [ffmpeg](https://ffmpeg.org) installed:

```bash
# MP4 (works everywhere)
ffmpeg -i input.mov -t 15 -vf "scale=1920:-2,fps=30" -an -c:v libx264 -crf 28 -preset slow -movflags +faststart hero.mp4

# WebM (smaller in Chrome and Firefox, optional)
ffmpeg -i input.mov -t 15 -vf "scale=1920:-2,fps=30" -an -c:v libvpx-vp9 -b:v 0 -crf 36 hero.webm

# Poster image: the first frame, shown while the video loads
ffmpeg -i hero.mp4 -frames:v 1 -q:v 3 hero.jpg
```

No ffmpeg? [HandBrake](https://handbrake.fr) does the same with buttons: preset "Fast 1080p30", remove audio, set quality around RF 26 to 28.

**Add it to the site**
1. Copy `hero.mp4` (and `hero.webm`) into `public/media/`.
2. Copy `hero.jpg` into `public/images/`.
3. In `lib/config.js`:

```js
export const IMAGES = {
  heroVideo: "/media/hero.mp4",
  heroVideoWebm: "/media/hero.webm", // or null
  hero: "/images/hero.jpg",          // the poster
  destinations: { ... },
};
```

The site already handles the rest: the video is muted, loops, plays inline on phones, has a pause button, and stays paused for visitors who have "reduce motion" turned on. The photo shows until the video is ready.

## 2. Photos for destinations

- One photo per destination, landscape, about 1600 x 1200 (4:3). JPG, under 400 KB. Compress at [squoosh.app](https://squoosh.app).
- Name each file after the destination slug, and save it in `public/images/`:
  `dubai.jpg`, `paris.jpg`, `istanbul.jpg`, `northern-pakistan.jpg`, `kuala-lumpur.jpg`, `london.jpg`, `maldives.jpg`, `lahore.jpg`
- Uncomment the matching lines in `IMAGES.destinations`.
- Free sources: Unsplash, Pexels, Pixabay. Your own or supplier photos are better still, because customers recognize stock photos.
- Next.js resizes and converts images to modern formats automatically when deployed, so you only need to supply one good file.

## 3. Adding a new destination with a photo

Add an entry to `DESTINATIONS` in `lib/config.js` with a new `slug`, `name`, `art` (any existing one, used only if there is no photo) and text, then put `public/images/<slug>.jpg` in place and add it to `IMAGES.destinations`.

## 4. Logo

The logo is `public/logo.jpeg` (also the favicon at `app/icon.jpeg`). A transparent PNG or SVG version would look sharper on the dark footer and hero. If you get one, replace the file and keep the same name.

## 5. Hosting notes

- Vercel serves files in `public/` fast, but keep the hero video under about 10 MB.
- For larger videos, upload to Vercel Blob, Cloudflare R2 or Bunny.net and paste the full `https://...` address into `heroVideo`.
- Do not use YouTube or Vimeo embeds as a background. They are slower and show player controls and logos.
