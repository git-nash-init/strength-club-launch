# The Strength Club website

The public website for The Strength Club, Sakinaka, Mumbai: <https://thestrengthclub.in>.

One page (`/`) plus a sign-up QR page (`/join`). React, TypeScript, Vite and Tailwind CSS.

## Run it

```sh
npm install
npm run dev      # http://localhost:8080
npm run build    # writes the finished site to dist/
```

## Put it live (Hostinger)

1. `npm run build`
2. In Hostinger's File Manager, open `public_html` for thestrengthclub.in.
3. Delete the old files there and upload **everything inside** `dist/`, including the hidden `.htaccess` file.

`.htaccess` makes `/join` work when opened directly and stops browsers holding on to an old copy of the page.

## Change the content

| What                                              | Where                                |
| ------------------------------------------------- | ------------------------------------ |
| Phone, email, address, hours, all text on the page | `src/content/site.ts`                |
| Trainer names and roles                           | `src/content/site.ts` → `trainers`   |
| Member reviews (section appears when the list has entries) | `src/content/site.ts` → `reviews` |
| New images (training, trainers, banner)           | drop files into `src/assets/generated/`, see `IMAGE_PROMPTS.md` |
| The four gym photos and the logo                  | originals in `assets-source/`, then `python scripts/optimise_images.py` |
| Colours and type                                  | `src/index.css`, `tailwind.config.ts` |

If the phone number, address or hours change, also update the business details block in `index.html` (search for `application/ld+json`).

## Layout of the code

```
src/
  content/       site.ts (text and contact details), images.ts, imageSlots.ts
  components/
    sections/    one file per section of the page, in page order
    ImageSlot.tsx, Reveal.tsx
    ui/          shared building blocks (dialog, sheet, ...)
  pages/         Index.tsx (home), QRPage.tsx (/join), NotFound.tsx
```
