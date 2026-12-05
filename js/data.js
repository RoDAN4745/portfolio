/* ==========================================================================
   YOUR CONTENT — edit everything in this file.

   Images: put files in /assets and reference them like 'assets/visuals/01.jpg'.
   ========================================================================== */

window.SITE = {
  name: 'Aditya Kaushik',
  role: 'Designer',
  note: 'Making pretty things even prettier',   // small line under your name; set to '' to hide
  // Timing board in the sidebar: "My time" uses this time zone; "Your time" is the visitor's own clock
  timezone: 'Asia/Kolkata',
  // Sidebar links. icon: resume | linkedin | instagram | x
  links: [
    { label: 'Résumé', url: 'https://drive.google.com/file/d/18YwZTKzbvGCuPzcAq8_AypBhPiEc2BI9/view?usp=sharing', icon: 'resume' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/aadityakaushik/', icon: 'linkedin' },
    { label: 'Instagram', url: 'https://www.instagram.com/aadityaa.psd/', icon: 'instagram' },
    { label: 'X', url: 'https://x.com/aadityaae_', icon: 'x' },
  ],
  // the Contact button (top right) opens the visitor's email app with a new message to this address
  email: 'aadityakaushik.biz@gmail.com',
};

/* --------------------------------------------------------------------------
   PRODUCT & BRAND
   brand:   the brand name, in bold on the card and first in the page heading
   title:   what the project is ('Brand identity'), the lighter text on the card
   heading: optional; the big heading on the project page. Leave it out and it
            reads "<brand> <title> project", e.g. "Halo Pay brand identity project"
   size: card width on a 12-column grid; keep each row adding up to 12
         l = 7, m = 5, s = 4, half = 6, xl = 12
   cover: the card image, also the big image at the top of the case study
   thumb: optional; a different image for the homepage card only (the case study keeps cover)
   intro: one or two lines next to the title on the case study
   sections: the case study, in order. Each section can have any of:
     text:    ['paragraph', 'paragraph']
     list:    ['point', ...]  or  [{ title, text }, ...]
     quote:   { text, by }
     results: [{ value, label }, ...]
     images:  ['path', { src, caption, half: true }, ...]
              videos work too: { src: 'clip.mp4', poster: 'cover.jpg', caption }
   To add a project: make a folder in assets/work/, then copy one of the
   entries below and change its text, size and image paths.
   -------------------------------------------------------------------------- */

// Primod.ai slides live in assets/work/primod-ai/ as "primod slide 1.png" … "primod slide 10.png"
const primod = (n) => `assets/work/primod-ai/primod slide ${n}.png`;

// ELUNO images live in assets/work/eluno-kora/<part folder>/
const eluno = (part, file) => `assets/work/eluno-kora/${part}/${file}`;

// SP3ND videos live in assets/work/sp3nd/<page>/, each with a matching "-poster.jpg" cover frame
const sp3nd = (name, caption) => ({ src: `assets/work/sp3nd/${name}.mp4`, poster: `assets/work/sp3nd/${name}-poster.jpg`, caption });

// Superteam Ukraine files live in assets/work/superteam-ukraine/
const stua = (file) => `assets/work/superteam-ukraine/${file}`;

window.PROJECTS = [
  {
    slug: 'sp3nd',
    brand: 'SP3ND',
    title: 'UX redesign',
    size: 'l',
    cover: sp3nd('shop/shop_1', 'Each item in the hero has its own small action: unboxing, a photo, a payment, a beat.'),
    thumb: 'assets/work/sp3nd/sp3nd-thumbnail.png?v=2',  // bump the ?v number after replacing the file
    intro: 'A redesign concept for SP3ND, a crypto checkout for everyday stores: flatter, friendlier and clearer about fees, safety and what is (and isn’t) available yet. Unofficial and self-initiated, not affiliated with SP3ND.',
    link: '',
    sections: [
      {
        title: 'Overview',
        text: [
          'SP3ND lets people buy from Amazon, eBay and other stores and pay with crypto (USDC, USDT or SOL) from a Solana wallet. SP3ND buys the item and ships it.',
          'I redesigned four of its pages in Figma: Shop, Travel, Collect and Extension. This is a concept: it isn’t shipped, it hasn’t been tested with users, and it uses sample data.',
        ],
        list: [
          { title: 'Role', text: 'research and audit, visual direction, page design, interaction and motion, copywriting.' },
          { title: 'Deliverables', text: 'designs for all four pages and a showcase video.' },
          { title: 'Tool', text: 'Figma.' },
        ],
      },
      {
        title: 'The problem',
        text: [
          'I audited the live site page by page on desktop and phone, including an automated accessibility scan. The same pattern kept coming up: the things people most need to know were hidden.',
        ],
        list: [
          { title: 'Fees were two clicks away', text: 'fees and refund rules only lived on the FAQ and About pages.' },
          { title: 'A fee cliff', text: 'under SP3ND’s published tiers, a $999 order costs $24.98 in fees, while a $1,000 order costs $15.00.' },
          { title: 'Travel’s limits were invisible', text: 'booking and payments aren’t available yet, but the page never said so, and people could hand over their name, email and wallet without knowing.' },
          { title: 'Collect was cluttered', text: 'a “Seller photo” label sat on every listing, titles were cut to one line, and locations showed as “WW”.' },
          { title: 'Privacy was buried', text: 'the extension’s privacy promise was small grey text at the very end of the page.' },
        ],
      },
      {
        title: 'Direction',
        text: [
          'The page structure borrows from Phantom’s website: a floating pill navigation, a large rounded hero with objects around the headline, oversized headlines, and stacks of cards that fan out as you scroll.',
          'The colour came from a dark teal-to-aqua reference image, turned into flat blocks with no gradients anywhere. Headlines are set in Cal Sans, with emphasis shown through colour rather than weight, and body text in Figtree. A tilted white sticker that gets pressed on, like “SP3ND” or “Early access”, became the signature detail.',
          'The motion idea: things get placed, pressed on or handed over, like a parcel being packed. Each animation is short and plays once.',
        ],
        list: [
          { title: 'Ink #02211E', text: 'page background, dark text and outlines' },
          { title: 'Teal #00625B', text: 'hero panels and cards' },
          { title: 'Aqua #2EC4B6', text: 'brand accent and main buttons' },
          { title: 'Mist #DCF3EF', text: 'light sections and cards' },
        ],
      },
      {
        title: 'Shop',
        text: [
          'The homepage explains itself in place instead of opening a seven-step tour. You can paste a link or try a sample product and get a receipt with the fee straight away.',
          'A fee calculator sits on the homepage, so the bill is visible before checkout. Between $800 and $999 it points out that the rate drops at $1,000. Four safety cards cover what SP3ND holds, when an ID check is needed, and what happens when something goes wrong.',
        ],
        images: [
          sp3nd('shop/shop_2', 'The fee is visible before checkout. The calculator flags when spending a little more lowers the fee rate.'),
        ],
      },
      {
        title: 'Travel',
        text: [
          'Travel became an honest early-access sign-up. The form looks like a boarding pass: your name appears on the ticket stub as you type, and the stub tears off when you join.',
          'The wallet requirement is stated before you start, the button says “Connect wallet to join”, and a “What’s open right now” departure board shows what you can and can’t do yet.',
        ],
        images: [
          sp3nd('travel/travel_1', 'Early access with honest limits. Booking isn’t available yet, and the page says so.'),
        ],
      },
      {
        title: 'Collect',
        text: [
          'Collect is for browsing trading cards with nothing extra. I removed the repeated “Seller photo” label, gave titles two lines, wrote market names and “Worldwide” in full, and let tile colour show the product type, backed up by text. Cards slide to their new places when you sort or filter.',
        ],
        images: [
          sp3nd('collect/collect_1', 'Browsing without the clutter. Cards slide into place as you sort and filter.'),
        ],
      },
      {
        title: 'Extension',
        text: [
          'The old demo played by itself. The new one lets you try it: pick a product, add it to SP3ND, and watch it fly to the toolbar as the cart total updates.',
          'The install button matches your browser, and phones get “Copy link for your computer” instead, since extensions can’t be installed there. The privacy promise now has its own panel, right before the final install button.',
        ],
        images: [
          sp3nd('extension/extension_1', 'A demo you can actually try, then a clear privacy promise before you install.'),
        ],
      },
      {
        title: 'Details',
        list: [
          { title: 'Motion that settles once', text: 'sections settle in as you scroll and never replay or reverse on the way back up. For people who turn on reduced motion, it’s designed to switch off.' },
          { title: 'Small touches', text: 'buttons press in, footer links underline, and the phone menu opens as a circle.' },
        ],
      },
      {
        title: 'What’s next',
        text: [
          'Confirming the fee formula with SP3ND (two of its pages show different fees for the same order), testing with real users, designing the Connect Wallet pop-up, and the footer pages.',
          'Unofficial concept. The SP3ND name and logo belong to their owners. Listings and prices are samples.',
        ],
      },
    ],
  },
  {
    slug: 'eluno',
    brand: 'Kora by ELUNO',
    title: 'Brand campaign concept',
    heading: 'ELUNO campaign and packaging project',
    size: 'm',
    cover: eluno('Part B — Packaging', 'ELUNO_edition01_pattern 1.png'),  // the Edition 01 stitch pattern: big image at the top of the project page
    thumb: 'assets/work/eluno-kora/kora_thumbnail.png',  // homepage card
    intro: 'A four-day brand campaign concept for ELUNO, a premium eyewear brand in Bengaluru: a key visual, limited-edition packaging, store facade art and an Instagram carousel.',
    link: '',
    sections: [
      {
        title: 'Overview',
        text: [
          'ELUNO comes from “El Uno”, meaning “The One”. The brand brings together distinctive frames, a careful eye exam, accurate fitting and personal styling, at fair prices.',
          'The brief asked for a campaign called “You Have Upgraded Everything Else”: the moment someone realises their eyewear should finally reflect who they have become. It had to feel premium, warm and precise; editorial, not cartoon. This is a concept, not commissioned work.',
        ],
      },
      {
        title: 'The challenge',
        text: [
          'ELUNO’s customers have upgraded how they dress, work and live, but their glasses haven’t caught up. The enemy isn’t expensive eyewear. It is the compromise in ordinary eyewear buying: frames that all look the same, rushed eye tests and prices that only pay for a logo.',
          'The work had to show care and precision through the process, never through loud claims.',
        ],
      },
      {
        title: 'The idea',
        text: [
          '“The one thing left.” You have upgraded your wardrobe, your workspace, your coffee and your travel. Your glasses are the one thing that hasn’t caught up.',
          'Every piece tells this idea in its own way, with one rule running through all of them: a single accent colour always marks the most important thing, usually the glasses.',
        ],
        quote: { text: 'You have upgraded everything else.', by: 'Campaign line' },
      },
      {
        title: 'Key visual',
        text: [
          'A monoline still life inside a tall arch: a blazer on a hanger, a framed mountain print, a plant, a cup of coffee and a laptop on a desk. Resting among them is an old, tired pair of glasses, the only thing drawn in brick red. The eye lands exactly where the upgrade hasn’t happened yet.',
          'The brief asked for hand-drawn work. With ELUNO’s agreement, the final visual is a digitally assisted vector illustration. My part was the concept, the composition, the palette, the single-accent rule and the iterations.',
        ],
        images: [
          { src: eluno('Part A — Illustration Key Visual', 'Conceptualisation.png'), half: true, caption: 'Composition sketch, with the glasses marked as the focal point' },
          { src: eluno('Part A — Illustration Key Visual', 'ELUNO_keyvisual 1.png'), half: true, caption: 'Final key visual, 1080 × 1350' },
        ],
      },
      {
        title: 'Packaging',
        text: [
          'Edition 01, “Kora”, is a sleeve-and-tray box for a limited drop of 500, holding a glasses case. The pattern comes from Kasuti, the counted-stitch hand embroidery of Karnataka, to root the edition in Bengaluru. Every stitch is counted and placed one at a time, the way ELUNO fits every frame.',
          'Hidden in the pattern on top of the sleeve is exactly one pair of glasses, a nod to El Uno, The One.',
        ],
        list: [
          { title: 'Outside', text: 'a cream sleeve with the stitch pattern on top, the edition story and number on the back.' },
          { title: 'Slide it out', text: 'the brick-red tray reads “Now, this.” on its back wall.' },
          { title: 'Lift the case', text: 'the base points you back to the sleeve to find the hidden pair of glasses.' },
        ],
        images: [
          { src: eluno('Part B — Packaging', 'ELUNO_sleeve_artwork 2.png'), caption: 'Outer sleeve dieline, 251 × 166 mm flat, 350 gsm textured cream board' },
          { src: eluno('Part B — Packaging', 'ELUNO_tray_artwork 1.png'), caption: 'Inner tray dieline, printed on both sides' },
        ],
      },
      {
        title: 'Store facade',
        text: [
          'An A0 artwork for the store window. The portrait sits behind blurred glass, with one clear, tilted strip across the eyes where everything is sharp. It feels like looking through the wrong lenses until one part comes into focus.',
          'Large condensed type carries the line “Precisely see. Be seen distinctly.” It stops people walking past without shouting.',
        ],
        images: [
          { src: eluno('Part C — Retail Store Art', 'retail-store-art 2.png'), caption: 'Warm colourway' },
          { src: eluno('Part C — Retail Store Art', 'retail-store-art 1.png'), caption: 'Cool colourway' },
        ],
      },
      {
        title: 'Instagram carousel',
        text: [
          'Four slides that move from the usual compromise to ELUNO’s considered way. Portraits are turned into two-colour risograph-style halftone, and only the glasses are drawn as fine, crisp line work. Small optician-style notes point at the details, so each slide is worth stopping on.',
        ],
        images: [
          { src: eluno('Part D — Social Media Carousel', 'ELUNO_carousel_01.png'), half: true, caption: '01 · The compromise' },
          { src: eluno('Part D — Social Media Carousel', 'ELUNO_carousel_02.png'), half: true, caption: '02 · The one thing left' },
          { src: eluno('Part D — Social Media Carousel', 'ELUNO_carousel_03.png'), half: true, caption: '03 · What better looks like' },
          { src: eluno('Part D — Social Media Carousel', 'ELUNO_carousel_04.png'), half: true, caption: '04 · Considered around you' },
        ],
      },
    ],
  },
  {
    slug: 'primod-ai',
    title: 'AI agent brand identity',
    brand: 'Primod.ai',
    heading: 'Primod.ai brand identity project',
    size: 'm',
    cover: primod(1),
    thumb: 'assets/work/primod-ai/primod_thumbnail.webp',  // smaller copy of primod slide 1, for the homepage card
    intro: 'A brand for an AI agent you can see through: it plans the steps, works across your apps and shows you everything it did.',
    link: '',
    sections: [
      {
        title: 'Overview',
        text: [
          'Primod is a concept AI agent. You hand it a goal, it plans the steps, works across the apps you already use, like Gmail, Sheets, Slack and your CRM, and reports back on everything it did. It asks before it sends, buys, deletes or shares anything.',
          'I designed the identity from the name up: the logo, colour, type, voice and the product itself, from the landing page to the app and the run screen on a phone.',
        ],
        images: [
          { src: primod(2), caption: 'Primod.ai landing page' },
        ],
      },
      {
        title: 'The challenge',
        text: [
          'Most AI agents are black boxes. You type a request and hope for the best, and the branding around them leans on sparkles, neon gradients and words like “magic”. None of that helps you trust something that acts on your behalf.',
          'Primod needed to feel like glass instead: precise, calm and candid, so people can see what it did, steer it and run it again.',
        ],
        quote: { text: 'Think. Then do.', by: 'Primary tagline' },
      },
      {
        title: 'The idea',
        text: [
          'The name is primitive plus mode, or module: advanced behaviour built from basic, understandable parts. It also nods to the primordial, the beginning of intelligence. That became the brand idea, basic primitives, advanced work.',
          'The wordmark isn’t typed in a font. Every letter is drawn from the same three parts.',
        ],
        list: [
          { title: 'A stroke', text: 'one line weight, 14 units thick, for every stem.' },
          { title: 'A ring', text: 'one circle, radius 21, for every bowl.' },
          { title: 'A dot', text: 'the dot over the i, the only colour in the logo. It stands for the agent: a single point of action.' },
        ],
        images: [
          { src: primod(10), caption: 'The aperture mark and the wordmark in three colourways' },
        ],
      },
      {
        title: 'Visual language',
        text: [
          'The same primitives carry through everything: flush blocks of rectangles, circles and half-circles on a 48px grid, an oversized p cropped by its frame, fine dashed construction lines and pins, isometric line drawings, and small monospaced labels like RUN 0427.',
        ],
        images: [
          { src: primod(3), caption: 'Poster series' },
        ],
      },
      {
        title: 'Colour and typography',
        text: [
          'All colour comes from three Pantone swatches. Plum carries the brand, sand keeps it warm, and ember, the agent’s spark, is the smallest and loudest, used once per view.',
          'Instrument Sans does the talking, one line of Instrument Serif Italic per page adds an editorial voice, and IBM Plex Mono is the agent’s machine voice for labels and step logs.',
        ],
        images: [
          { src: primod(5), half: true, caption: 'Plum, ember and sand' },
          { src: primod(6), half: true, caption: 'Instrument Sans, Instrument Serif and IBM Plex Mono' },
        ],
      },
      {
        title: 'In the product',
        text: [
          'In the app the brand gets out of the way. A calm home screen asks for a goal, every run is logged step by step, and nothing goes out until you approve it. Primod speaks in the first person and keeps it short: “14 emails ready. Waiting for you.”',
        ],
        images: [
          { src: primod(4), caption: 'The signed-in home screen' },
          { src: primod(7), half: true, caption: 'A run on mobile, waiting for approval' },
          { src: primod(8), half: true, caption: 'Tote bag and T-shirt' },
        ],
      },
      {
        title: 'Outcome',
        text: ['A complete identity system, from a single dot to a billboard.'],
        results: [
          { value: '3', label: 'Pantone colours, and nothing else' },
          { value: '3', label: 'typefaces, all free Google Fonts' },
          { value: '1', label: 'stroke, ring and dot behind every letter' },
        ],
        images: [
          { src: primod(9), caption: 'Letterhead and business cards' },
        ],
      },
    ],
  },
  {
    slug: 'superteam-ukraine',
    brand: 'Superteam Ukraine',
    title: 'Landing page redesign',
    size: 'l',
    cover: stua('thumbnail-1920x1080.png'),
    thumb: stua('thumbnail-1920x1080.png'),
    intro: 'A landing page concept for Superteam Ukraine, the Ukrainian chapter of the Solana builder community. I designed it in Figma for an open design bounty, then refined it after the bounty closed. A design challenge entry, not client work.',
    link: '',
    sections: [
      {
        title: 'Overview',
        text: [
          'Superteam is a global community of builders, founders and creatives in the Solana ecosystem, organised into regional chapters. Its Ukrainian chapter, previously known as Kumeka Team, was rebranding to Superteam Ukraine and posted an open bounty on Superteam Earn for its new landing page: dark mode first, in line with the global Superteam brand, with Ukrainian elements kept subtle rather than clichéd.',
          'I entered with a design made in Figma. There were 72 submissions, and mine didn’t place. Afterwards I came back to it and refined the visual design for my portfolio.',
        ],
        list: [
          { title: 'The submission', text: 'desktop landing page designed in Figma.' },
          { title: 'The refinement', text: 'a later visual pass, built as a responsive web page with the help of Claude Code, an AI coding assistant. I set the rules, directed the changes and made the decisions. The hero, sections and copy stayed the same.' },
          { title: 'Copy', text: 'the headings, stats and FAQ questions were supplied by Superteam Ukraine in the brief. The writing isn’t mine.' },
        ],
      },
      {
        title: 'Colour and typography',
        text: [
          'A midnight base, with Ukrainian yellow and blue used only as accents and warm gold glows standing in for a wheat field. Inter for everything people read, JetBrains Mono for small labels. Both support Cyrillic, so the page can be set in Ukrainian.',
        ],
        images: [
          { src: stua('08-colour-theme.svg'), caption: 'Colour theme' },
          { src: stua('09-typography.svg'), caption: 'Typography' },
        ],
      },
      {
        title: 'Hero',
        text: [
          'The page opens on the community: event photos beside two stat cards, blue for 15+ countries and yellow for 75+ gatherings, so together they echo the flag. Gold leaf ornaments frame the title. The hero is unchanged from the bounty.',
        ],
        images: [
          stua('01-homepage.svg'),
        ],
      },
      {
        title: 'Mission',
        text: [
          'The six focus areas sit in one bento grid with hairline dividers and small “+” marks where the lines meet.',
        ],
        images: [
          stua('02-our-mission.svg'),
        ],
      },
      {
        title: 'Events',
        text: [
          'Photo on top, then title, location and status below, so nothing sits on the image. Upcoming and past events get their own carousels, with past events in greyscale.',
        ],
        images: [
          stua('03-community-events.svg'),
        ],
      },
      {
        title: 'Members',
        text: [
          'Full-bleed photos under a shared tint, with names over the image. Hovering brings a photo back to full colour.',
        ],
        images: [
          stua('04-our-members.svg'),
        ],
      },
      {
        title: '2 Years in Review',
        text: [
          'The stats line up in rows with dividers over a gold outline map of Ukraine, with cleaner online and offline panels and a larger badge.',
        ],
        images: [
          stua('05-two-years-in-review.svg'),
        ],
      },
      {
        title: 'FAQ and footer',
        text: [
          'A two-column FAQ, with the heading on the left and the questions on the right, and a tidier footer with icon buttons and column labels.',
        ],
        images: [
          stua('06-faq.svg'),
          stua('07-footer.svg'),
        ],
      },
    ],
  },
];

/* --------------------------------------------------------------------------
   VISUALS — graphic design only. No titles, no descriptions: just the work.
   Add as many as you like; the layout adapts. Images and videos (.mp4) both work;
   videos play silently on a loop. The order here is the order on the page.
   ratio: width / height of the piece, e.g. 1 (square), 9 / 16 (tall), 16 / 9 (wide).
     Not required, but with it the page lays out at once instead of waiting for the file.
   sound: true   the video has sound: it gets a mute button and volume slider (it still starts muted).
   Optional tweaks (wide-screen layout only):
     slot: 'right'          put it in a named spot of the layout, video or image (see COMPOSITION in js/app.js:
                            videos 'top left' / 'bottom middle' / 'right',
                            images 'tall' / 'top' / 'bottom left' / 'top right')
     sameAs: 'visual-003'   make it the same size as that piece
     size: 1.3              30% bigger (or 0.9 = 10% smaller); applied after sameAs
     up: .08 / right: .05   nudge it up / right by a fraction of the page (negative = down / left)
     swap: 'visual-003'     trade places with that piece (each keeps its own size)
     { src: 'assets/visuals/visual-006.png' }
     { src: 'assets/visuals/video-004.mp4' }
   -------------------------------------------------------------------------- */
window.VISUALS = [
  { src: 'assets/visuals/video-001.mp4', ratio: 1, sound: true, first: true, top: true }, // first: lights up first (biggest file); top: sits at the top on phones
  { src: 'assets/visuals/visual-002.png', ratio: 9 / 16, slot: 'right', sameAs: 'visual-003', size: 1.08, up: -.06 },
  { src: 'assets/visuals/visual-003.png', ratio: 9 / 16 },
  { src: 'assets/visuals/video-002.mp4', ratio: 16 / 9 },
  { src: 'assets/visuals/visual-004.png', ratio: 9 / 16 },
  { src: 'assets/visuals/video-003.mp4', ratio: 9 / 16, slot: 'top right', sameAs: 'visual-003', size: 1.15 },
  { src: 'assets/visuals/visual-005.png', ratio: 9 / 16 },
];
