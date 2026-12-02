# Little Knotja help pages

Plain static site, no build step. Upload the whole folder as it is.

    index.html            sends visitors to en/ or sl/ (by phone language)
    style.css             shared look (toy colours at the top)
    fonts/                Fredoka Knotja title font (Fredoka with Č č added) + licence
    en/index.html         English overview of all toys (EN | SL switch at the top of every page)
    sl/index.html         Slovenian overview of all toys
    en/robin/ en/oliver/ en/jack/   one page per toy (same in sl/)

QR codes in the booklets point to:
knotja.kopina.si/en/robin, /sl/robin, /en/oliver, /sl/oliver, /en/jack, /sl/jack

## Uploading to your own server
If kopina.si already has web hosting, ask for a subdomain knotja.kopina.si in the hosting panel.
Then upload everything inside this folder (not the folder itself) into that subdomain's web folder
(often called public_html/knotja or similar), with FTP or the panel's file manager.
Open knotja.kopina.si/en/robin on your phone to check it works.

## Or hosting for free
1. Put this folder in a GitHub repository, or upload it to Cloudflare Pages / Netlify (drag and drop works).
2. In the host, add the custom domain knotja.kopina.si.
3. In the kopina.si DNS settings, add the CNAME record the host shows you (name: knotja).
   HTTPS is switched on automatically.

## Adding a video later
Each video is one block in the page:
    <div class="vid"><div class="thumb">…</div><div><b>Magic ring</b> … <span class="soon">…</span></div></div>
Upload the video (for example to YouTube as unlisted, or Instagram), then wrap the block in
<a href="VIDEO-LINK"> … </a> and delete the <span class="soon"> line.

## To do
- Record my own videos for every technique. Magic ring and Colour change link to someone else's
  video for now (Treasurie and Crochet Guru on YouTube); swap in my own link when it's ready.
- Toy-specific videos are hidden with HTML comments (<!-- toy-specific, hidden for now: … -->):
  Robin's tail colourwork, Oliver's bib and straps, Jack's pumpkin segments (EN and SL pages).
  To show one again, delete the comment wrapper around its block.
