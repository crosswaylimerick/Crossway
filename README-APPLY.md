# Crossway — modern, intergenerational homepage update

This update gives the public homepage a fresher, more contemporary visual style while keeping it welcoming to children, young people, adults, families and older generations.

## Design direction

- Contemporary editorial layout and stronger typography.
- Charcoal, warm off-white and confident orange, with the original logo's yellow and blue as accents.
- Clear navigation and a mobile menu.
- More prominent Sunday information.
- Dedicated section communicating that Crossway is an intergenerational community.
- Original user-provided logo artwork used without redrawing or altering the images.

## Files

Replace:
- `src/app/page.tsx`
- `src/app/globals.css`
- `src/app/layout.tsx`

Add/replace these exact image files:
- `public/images/crossway-wordmark.jpg`
- `public/images/crossway-community.jpg`

The two JPGs are the exact images provided by the user in this conversation.

## Important: existing GitHub image folder

The repository previously had the logo files at `src/public/Imagens/`. Next.js does not serve images from that location. They must be in the root-level `public/images/` folder exactly as shown above.

## Publish

Upload the three source files and the two image files to the paths above, commit to `main`, and let Vercel deploy. This package does not modify Supabase, authentication, or the members area.
