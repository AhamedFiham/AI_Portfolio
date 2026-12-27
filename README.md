# AI video portfolio

Built with Next.js. On Windows, double-click `start.bat`. Or run:

    npm install
    npm run dev

Then open http://localhost:3000.

## What to edit

- `lib/site.ts`: name, email, WhatsApp number, numbers, client quotes, FAQ
- `lib/work.ts`: which videos appear, their titles and categories
- `app/page.tsx` and `components/Hero.tsx`: headlines
- `app/globals.css`: colors, at the top of the file

## Add a video

Each video needs three files in `public/media`, sharing one name:

    ffmpeg -i source.mp4 -vf scale=720:-2 -c:v libx264 -crf 27 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart my-video.mp4
    ffmpeg -ss 2 -t 5 -i source.mp4 -an -vf scale=480:-2,fps=24 -c:v libx264 -crf 29 -pix_fmt yuv420p -movflags +faststart my-video-loop.mp4
    ffmpeg -i my-video-loop.mp4 -frames:v 1 my-video.jpg

For widescreen sources use `scale=-2:720` and `scale=-2:540`. Then add a line to `lib/work.ts`.
