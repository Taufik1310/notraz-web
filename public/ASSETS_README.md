# Asset Placeholders

## Logo Video
Place your looping logo video here:
```
public/brand/logo.mp4
```
The Navbar will auto-play this video looped and muted.

## Type Machine Font
Place the Type Machine font files here:
```
public/fonts/TypeMachine.woff2   ← preferred
public/fonts/TypeMachine.ttf     ← fallback
```
Until the files are present, the site falls back to Montserrat.

## Size Guide Charts
Place per-category size chart images here:
```
public/size-guides/t-shirt.jpg   ← for category slug: t-shirt / tshirt / tees
public/size-guides/hoodie.jpg    ← for category slug: hoodie / hoodies
public/size-guides/pants.jpg     ← for category slug: pants / trousers
public/size-guides/jacket.jpg    ← for category slug: jacket / jackets
```
To add a new category, edit the `SIZE_GUIDE_MAP` in:
`src/components/SizeGuideThumbnail.tsx`

Products whose category slug is NOT in the map will NOT show a size guide —
perfect for accessories or items that don't need one.

## Coming Soon Teaser Images (optional)
```
public/coming-soon/item-1.jpg
public/coming-soon/item-2.jpg
...
```
When ready, update `COMING_SOON` array in:
`src/components/ComingSoonSection.tsx`
