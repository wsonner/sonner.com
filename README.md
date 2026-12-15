# sonner.com

The author site for W.M. Sonner and *Phantom Snakes*. Plain HTML and CSS with no build step, made to run on GitHub Pages.

## What is here

| Path | What it is |
|---|---|
| `index.html` | Home page: the cover, the pitch, the blurb, Sea Glass, Gold Point (coming next) and About the Author |
| `series/index.html` | The Phantom Snakes Series page: both covers side by side, with the buy links for book one |
| `sea-glass/index.html` | The Sea Glass sign-up page. The QR codes point here: `https://sonner.com/sea-glass/` |
| `sea-glass/thanks/index.html` | Where Kit sends people after they sign up |
| `404.html` | The page GitHub shows for a bad address |
| `assets/css/site.css` | All the styling |
| `assets/js/signup.js` | Stops the sign-up form until it is connected to Kit |
| `assets/fonts/` | EB Garamond, the typeface inside the paperback |
| `assets/img/` | Cover, logos, Sea Glass title, dolphin, icons, link-preview pictures |
| `CNAME` | Tells GitHub Pages the site is sonner.com |

The Sea Glass story file does **not** go in this repo. The repo is public, so anything in it can be downloaded without signing up. Upload the file to Kit instead (step 3 below).

## 1. Put the site on GitHub Pages

1. Create a new public repository on GitHub, for example `sonner.com`.
2. Upload everything in this folder, including the hidden `.nojekyll` file.
3. In the repository, go to **Settings → Pages**. Under "Build and deployment," choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. The site shows up at `https://<your-username>.github.io/sonner.com/` within a minute or two. Everything works there except the 404 page, which needs the real domain.

## 2. Point sonner.com at GitHub, without touching your email

Your email depends on the **MX** records (and any **TXT** records) at your domain registrar. Leave those alone. Don't change the nameservers either.

1. Before changing anything, take a screenshot of every DNS record for sonner.com.
2. Add these four **A** records for the bare domain (the host is `@`):
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. Add a **CNAME** record for `www` pointing to `<your-username>.github.io`
4. If the registrar already has an A record for `@` that points somewhere else, such as a "parked domain" page, delete that one. Delete only that one.
5. Back in **Settings → Pages**, type `sonner.com` under "Custom domain" and save. Once GitHub says the DNS check passed, tick **Enforce HTTPS**.

GitHub keeps its current list of addresses in its help pages under "Managing a custom domain for your GitHub Pages site." Check it if anything above looks different from what GitHub shows.

## 3. Connect the sign-up form to Kit

1. Make a free Kit account (kit.com). The free Newsletter plan covers up to 10,000 subscribers.
2. Create a **Form** (choose the inline type) and call it "Sea Glass."
3. In the form's settings, turn on the **incentive email**, choose **Download**, and upload the Sea Glass file.
4. Set the form to send people to `https://sonner.com/sea-glass/thanks/` after they sign up.
5. Find the form's number in the address bar while you edit it. In `app.kit.com/forms/designers/123456/edit` the number is `123456`.
6. In `sea-glass/index.html`, put that number in the form's `action` address. The site is connected to the Sea Glass form, number `10285537`.

Kit will also ask for two things before it sends email:

- **A mailing address** to print at the bottom of every email. US law requires one in marketing email. A PO box works if you'd rather not use your home address.
- **Proof that you own sonner.com**, so mail from msonner@sonner.com doesn't land in spam. Kit gives you a few DNS records to add. Adding them doesn't affect your email. If Kit asks for an SPF record and sonner.com already has one (a TXT record starting with `v=spf1`), combine the two into one record. Two SPF records break both.

## Changing the site

- Words: edit the HTML files directly. Each page is plain text.
- Buy link: the Amazon link is in `index.html`. Search for `amazon.com`.
- When book two comes out, copy the hero section in `index.html` and swap in the new cover and pitch.
