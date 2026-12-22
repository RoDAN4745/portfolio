/* ==========================================================================
   YOUR CONTENT: edit everything in this file.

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
   PRODUCT and BRAND: the two project pages
   brand:   the brand name, in bold on the card and first in the page heading
   title:   what the project is ('Brand identity'), the lighter text on the card
   heading: optional; the big heading on the project page. Leave it out and it
            reads "<brand> <title> project", e.g. "Halo Pay brand identity project"
   page: 'product' (the homepage) or 'brand' (/brand), in the order they're listed here
   cover: the big image at the top of the case study
   card: the project's place on the Product or Brand page. The text on the left is brand, title,
         intro and these facts; the pictures on the right are
         top:    three pictures: behind on the left, in front, behind on the right
         bottom: two pictures, side by side
         posters: true when the top pictures are upright posters instead of screens
         A picture can be { src, at: 'left top' } to choose which part shows when it's cropped
   intro: one or two lines next to the title on the case study
   facts: optional; a row of short facts under the big image, e.g.
            [{ label: 'Tool', value: 'Figma' }, { label: 'Scope', value: ['Audit', 'Page design'] }]
            (a list of values shows one per line)
   sections: the case study, in order. Each section can have any of:
     lead:    'One line that says what the section is about', shown large above the text
     text:    ['paragraph', 'paragraph']
     quote:   { text, by }
     results: [{ value: '$15.00', label: 'in fees on a $1,000 order' }]   (only real numbers)
     images:  ['path', { src, caption, half: true }, ...]
              videos work too: { src: 'clip.mp4', poster: 'cover.jpg', caption }
     wide:    true, for image-led projects: the images use the full width of the page, under the text
     columns: 3, with wide and half images: three side by side instead of two
   To add a project: make a folder in assets/work/, then copy one of the
   entries below and change its text, page and image paths.
   -------------------------------------------------------------------------- */

// Primod.ai slides live in assets/work/primod-ai/ as "primod slide 1.png" … "primod slide 10.png"
const primod = (n) => `assets/work/primod-ai/primod slide ${n}.png`;

// ELUNO images live in assets/work/eluno-kora/<part folder>/
const eluno = (part, file) => `assets/work/eluno-kora/${part}/${file}`;

// SP3ND videos live in assets/work/sp3nd/<page>/, each with a matching "-poster.jpg" cover frame
const sp3nd = (name, caption) => ({ src: `assets/work/sp3nd/${name}.mp4`, poster: `assets/work/sp3nd/${name}-poster.jpg`, caption });

// Superteam Ukraine files live in assets/work/superteam-ukraine/
const stua = (file) => `assets/work/superteam-ukraine/${file}`;

// SØD images live in assets/visuals/sod/; on the page they sit side by side
const sod = (name, caption) => ({ src: `assets/visuals/sod/${name}.png`, half: true, caption });

window.PROJECTS = [
  {
    slug: 'sp3nd',
    brand: 'SP3ND',
    title: 'UX redesign',
    heading: 'Putting SP3ND’s fine print up front',
    page: 'product',
    cover: sp3nd('shop/shop_1', 'Each item in the hero has its own small action: unboxing, a photo, a payment, a beat.'),
    intro: 'A redesign concept for SP3ND, a crypto checkout for everyday stores. Four pages, reworked so the fee, the limits and the privacy promise are clear before anyone pays. Unofficial and self-initiated, not affiliated with SP3ND.',
    link: '',
    facts: [
      { label: 'Type', value: ['Unofficial concept', 'Self-initiated'] },
      { label: 'Scope', value: ['Research and audit', 'Visual direction', 'Page design', 'Motion', 'Copywriting'] },
      { label: 'Pages', value: ['Shop', 'Travel', 'Collect', 'Extension'] },
      { label: 'Tool', value: 'Figma' },
      { label: 'Status', value: ['Not shipped', 'Not tested with users'] },
    ],
    card: {
      facts: [
        { label: 'Type', value: 'Unofficial concept, self-initiated' },
        { label: 'Scope', value: 'Research, visual direction, page design, motion, copywriting' },
        { label: 'Tool', value: 'Figma' },
      ],
      top: ['travel/travel_1', 'shop/shop_1', 'shop/shop_2'].map((f) => `assets/work/sp3nd/${f}-poster.jpg`),
      bottom: [{ src: 'assets/work/sp3nd/collect/collect_1-poster.jpg', at: 'left top' }, 'assets/work/sp3nd/extension/extension_1-poster.jpg'],
    },
    sections: [
      {
        title: 'Overview',
        text: [
          'SP3ND lets people buy from Amazon, eBay and other stores and pay with crypto (USDC, USDT or SOL) from a Solana wallet. SP3ND buys the item and ships it.',
          'Paying a middleman in crypto for something from another store asks for a lot of trust, and the website is where that trust is earned or lost. I audited the live site, then redesigned four of its pages in Figma. This is a concept: it isn’t shipped, it hasn’t been tested with users, and it uses sample data.',
        ],
        quote: { text: 'How might SP3ND show the fee, the limits and the safety net before anyone pays?', by: 'The question behind the redesign' },
      },
      {
        title: 'The problem',
        lead: 'The answers were there, just in the wrong place.',
        text: [
          'I audited the live site page by page on desktop and phone, including an automated accessibility scan. Fees and refund rules lived only on the FAQ and About pages, two clicks away from shopping.',
          'The same pattern repeated across the site. Travel never said that booking and payments weren’t available yet, so people could hand over their name, email and wallet without knowing. Collect buried each listing under a repeated “Seller photo” label, one-line titles and locations shown as “WW”. And the extension’s privacy promise sat in small grey text at the very end of its page.',
          'The published fee tiers also hid a cliff: spend one dollar more and the fee drops by almost ten dollars, with nothing on the site to say so.',
        ],
        results: [
          { value: '$24.98', label: 'in fees on a $999 order' },
          { value: '$15.00', label: 'in fees on a $1,000 order' },
        ],
      },
      {
        title: 'Direction',
        lead: 'Flatter, friendlier, and upfront about the details.',
        text: [
          'One rule runs through every page: put what people need to know right before the step it affects. The fee comes before checkout, Travel’s limits before sign-up, the privacy promise before install.',
          'The page structure borrows from Phantom’s website: a floating pill navigation, a large rounded hero with objects around the headline, oversized headlines, and stacks of cards that fan out as you scroll.',
          'The colour came from a dark teal-to-aqua reference image, turned into flat blocks with no gradients anywhere. Ink (#02211E) is the page background and the colour of dark text and outlines, Teal (#00625B) fills the hero panels and cards, Aqua (#2EC4B6) is the brand accent and the main buttons, and Mist (#DCF3EF) is for light sections. Headlines are set in Cal Sans, with emphasis shown through colour rather than weight, and body text in Figtree. A tilted white sticker that gets pressed on, like “SP3ND” or “Early access”, became the signature detail.',
          'The motion idea: things get placed, pressed on or handed over, like a parcel being packed. Each animation is short, plays once and never replays on the way back up, and it is designed to switch off for people who turn on reduced motion. Small touches fill in the rest: buttons press in, footer links underline, and the phone menu opens as a circle.',
        ],
      },
      {
        title: 'Shop',
        lead: 'The fee, before checkout.',
        text: [
          'On the live site, a first visit opened a seven-step tour and the fee rules sat on the FAQ. The redesign explains itself in place: paste a link or try a sample product, and you get a receipt with the fee straight away.',
          'A fee calculator sits on the homepage, and between $800 and $999 it points out that the rate drops at $1,000. Four safety cards cover what SP3ND holds, when an ID check is needed, and what happens when something goes wrong.',
        ],
        images: [
          sp3nd('shop/shop_2', 'The fee is visible before checkout. The calculator flags when spending a little more lowers the fee rate.'),
        ],
      },
      {
        title: 'Travel',
        lead: 'Honest about what isn’t open yet.',
        text: [
          'The live Travel page asked for a name, email and wallet without saying that booking and payments weren’t available. The redesign turns it into an honest early-access sign-up.',
          'The form looks like a boarding pass: your name appears on the ticket stub as you type, and the stub tears off when you join. The wallet requirement is stated before you start, the button says “Connect wallet to join”, and a “What’s open right now” departure board shows what you can and can’t do yet.',
        ],
        images: [
          sp3nd('travel/travel_1', 'Early access with honest limits. Booking isn’t available yet, and the page says so.'),
        ],
      },
      {
        title: 'Collect',
        lead: 'Less label, more card.',
        text: [
          'Every listing on the live page carried a “Seller photo” label, titles were cut to one line, and locations read “WW”.',
          'The redesign drops the repeated label, gives titles two lines, and writes market names and “Worldwide” in full. Tile colour shows the product type, backed up by text, and cards slide to their new places when you sort or filter.',
        ],
        images: [
          sp3nd('collect/collect_1', 'Browsing without the clutter. Cards slide into place as you sort and filter.'),
        ],
      },
      {
        title: 'Extension',
        lead: 'Try it first, then read the promise.',
        text: [
          'The old demo played by itself, and the privacy promise was small grey text at the very end of the page.',
          'The new demo lets you try it: pick a product, add it to SP3ND, and watch it fly to the toolbar as the cart total updates. The install button matches your browser, and phones get “Copy link for your computer” instead, since extensions can’t be installed there. The privacy promise now has its own panel, right before the final install button.',
        ],
        images: [
          sp3nd('extension/extension_1', 'A demo you can actually try, then a clear privacy promise before you install.'),
        ],
      },
      {
        title: 'Where it stands',
        lead: 'Clearer on paper, not proven yet.',
        text: [
          'Nothing here has been tested with users, so there are no results to report. What the redesign would need to prove is that people understand the fee before they reach checkout, and that nobody signs up for Travel expecting to book. The signals to watch would be fee questions sent to support, checkouts dropped once the fee appears, and completed Travel sign-ups.',
          'Next would be confirming the fee formula with SP3ND (two of its pages show different fees for the same order), testing with real users, designing the Connect Wallet pop-up, and the footer pages.',
          'Unofficial concept. The SP3ND name and logo belong to their owners. Listings and prices are samples.',
        ],
      },
      {
        title: 'What I learned',
        lead: 'Most of the fix was moving words, not adding screens.',
        text: [
          'Almost everything people needed was already on the site: the fee rules, the state of Travel, the privacy promise. The redesign rarely adds new information. It moves each piece to the moment someone needs it, and says it plainly.',
          'Being upfront about limits also gave the design its best ideas. Travel’s “not open yet” became the boarding pass, instead of something to hide.',
        ],
      },
    ],
  },
  {
    slug: 'superteam-ukraine',
    brand: 'Superteam Ukraine',
    title: 'Landing page redesign',
    heading: 'Ukrainian in the details',
    page: 'product',
    cover: stua('thumbnail-1920x1080.png'),
    intro: 'A landing page concept for Superteam Ukraine, the Ukrainian chapter of the Solana builder community. Designed in Figma for an open design bounty, then refined after the bounty closed. A design challenge entry, not client work.',
    link: '',
    facts: [
      { label: 'Type', value: ['Open design bounty', 'Not client work'] },
      { label: 'Scope', value: ['Landing page design', 'Responsive refinement'] },
      { label: 'Tool', value: 'Figma' },
      { label: 'Copy', value: 'Supplied by Superteam Ukraine' },
      { label: 'Result', value: ['72 entries', 'Didn’t place'] },
    ],
    card: {
      facts: [
        { label: 'Type', value: 'Open design bounty, not client work' },
        { label: 'Scope', value: 'Landing page design, responsive refinement' },
        { label: 'Tool', value: 'Figma' },
      ],
      top: [stua('card-mission.png'), stua('card-home.png'), stua('card-events.png')],
      bottom: [stua('card-review.png'), stua('card-colour.png')],
    },
    sections: [
      {
        title: 'Overview',
        text: [
          'Superteam is a global community of builders, founders and creatives in the Solana ecosystem, organised into regional chapters. Its Ukrainian chapter, previously known as Kumeka Team, was rebranding to Superteam Ukraine and posted an open bounty on Superteam Earn for its new landing page.',
          'The brief asked for dark mode first, in line with the global Superteam brand, with Ukrainian elements kept subtle rather than clichéd. The headings, stats and FAQ questions came with the brief, so the writing isn’t mine: the design had to work with words that were already fixed.',
        ],
        quote: { text: 'How might a chapter page feel Ukrainian without leaning on clichés?', by: 'The question behind the design' },
      },
      {
        title: 'Two passes',
        lead: 'A bounty entry, then a second look.',
        text: [
          'The submission was a desktop landing page designed in Figma. There were 72 entries, and mine didn’t place.',
          'The refinement came after the bounty closed: a visual pass, built into a responsive web page. The hero, sections and copy stayed the same. The pages below show the refined version, and point out where it changed.',
        ],
      },
      {
        title: 'Direction',
        lead: 'National colours as accents, never as the theme.',
        text: [
          'A midnight base, with Ukrainian yellow and blue used only as accents and warm gold glows standing in for a wheat field. Inter carries everything people read, and JetBrains Mono the small labels. Both support Cyrillic, so the page can be set in Ukrainian.',
        ],
        images: [
          { src: stua('08-colour-theme.svg'), caption: 'Colour theme' },
          { src: stua('09-typography.svg'), caption: 'Typography' },
        ],
      },
      {
        title: 'Hero',
        lead: 'The community comes first.',
        text: [
          'The page opens on event photos beside two stat cards, blue for 15+ countries and yellow for 75+ gatherings, so together they echo the flag without drawing one. Gold leaf ornaments frame the title. The hero is unchanged from the bounty.',
        ],
        images: [
          stua('01-homepage.svg'),
        ],
      },
      {
        title: 'Mission',
        lead: 'Six focus areas, one grid.',
        text: [
          'The six focus areas sit in one bento grid with hairline dividers and small “+” marks where the lines meet, so they read as one mission instead of six separate cards.',
        ],
        images: [
          stua('02-our-mission.svg'),
        ],
      },
      {
        title: 'Events',
        lead: 'Nothing sits on the photo.',
        text: [
          'Photo on top, then title, location and status below, so the details stay readable on any picture. Upcoming and past events get their own carousels, and past events turn greyscale so the next one stands out.',
        ],
        images: [
          stua('03-community-events.svg'),
        ],
      },
      {
        title: 'Members',
        lead: 'One tint for every face.',
        text: [
          'Full-bleed photos sit under a shared tint, so pictures from different events look like one set, with names over the image. Hovering brings a photo back to full colour.',
        ],
        images: [
          stua('04-our-members.svg'),
        ],
      },
      {
        title: '2 Years in Review',
        lead: 'The numbers, on the map.',
        text: [
          'The stats line up in rows with dividers over a gold outline map of Ukraine. The refinement cleaned up the online and offline panels and made the badge larger.',
        ],
        images: [
          stua('05-two-years-in-review.svg'),
        ],
      },
      {
        title: 'FAQ and footer',
        lead: 'Quiet at the end.',
        text: [
          'A two-column FAQ puts the heading on the left and the questions on the right. The refinement tidied the footer with icon buttons and column labels.',
        ],
        images: [
          stua('06-faq.svg'),
          stua('07-footer.svg'),
        ],
      },
      {
        title: 'Where it stands',
        lead: 'An entry that didn’t place.',
        text: [
          'The bounty drew 72 entries, and this one didn’t place. The refinement was never judged or tested with the community, so it shows where I would take the design next, not a result.',
        ],
      },
      {
        title: 'What I learned',
        lead: 'With the words fixed, the layout does the talking.',
        text: [
          'Because the copy came with the brief, every decision was about order, contrast and tone. The Ukrainian feel had to come from small things, a colour accent, a gold glow, an outline map, instead of flags and folk patterns.',
          'Coming back after the bounty also showed how much a second pass on spacing and detail can change, even when every section stays where it was.',
        ],
      },
    ],
  },
  {
    slug: 'eluno',
    brand: 'Kora by ELUNO',
    title: 'Brand campaign concept',
    heading: 'ELUNO campaign and packaging project',
    page: 'brand',
    cover: eluno('Part B — Packaging', 'ELUNO_edition01_pattern 1.png'),  // the Edition 01 stitch pattern: big image at the top of the project page
    intro: 'A four-day brand campaign concept for ELUNO, a premium eyewear brand in Bengaluru: a key visual, limited-edition packaging, store facade art and an Instagram carousel.',
    link: '',
    card: {
      facts: [
        { label: 'Type', value: 'Concept, not commissioned work' },
        { label: 'Timeline', value: 'Four days' },
        { label: 'Scope', value: 'Key visual, packaging, store facade, Instagram carousel' },
      ],
      posters: true,
      top: [1, 4, 3].map((n) => eluno('Part D — Social Media Carousel', `ELUNO_carousel_0${n}.png`)),
      bottom: ['assets/work/eluno-kora/kora_thumbnail-square.png', { src: 'assets/work/eluno-kora/card-store.png', at: 'left top' }],
    },
    sections: [
      {
        title: 'Overview',
        text: [
          'ELUNO comes from “El Uno”, meaning “The One”. The brand brings together distinctive frames, a careful eye exam, accurate fitting and personal styling, at fair prices.',
          'The brief asked for a campaign called “You Have Upgraded Everything Else”: the moment someone realises their eyewear should finally reflect who they have become. It had to feel premium, warm and precise; editorial, not cartoon. This is a concept, not commissioned work.',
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
          'From the outside it is a cream sleeve, with the stitch pattern on top and the edition story and number on the back. Slide the tray out and its brick-red back wall reads “Now, this.” Lift the case, and the base points you back to the sleeve to find the hidden pair of glasses.',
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
    slug: 'sod',
    brand: 'SØD',
    title: 'Brand identity',
    page: 'brand',
    cover: 'assets/visuals/sod/cover.png',
    intro: 'A playful identity for a contemporary fashion label with a lollipop in its name. Made for an Instagram design challenge: a concept, not client work.',
    link: '',
    facts: [
      { label: 'Type', value: 'Brand identity concept' },
      { label: 'Made for', value: 'An Instagram design challenge' },
      { label: 'Scope', value: ['Logo, colour and type', 'Labels and tags', 'Bags and shop front', 'Posters'] },
      { label: 'Process', value: ['Vector design', 'Photo mockups'] },
    ],
    card: {
      facts: [
        { label: 'Type', value: 'Brand identity concept' },
        { label: 'Made for', value: 'An Instagram design challenge' },
        { label: 'Scope', value: 'Logo, colour and type, labels and tags, bags and shop front, posters' },
      ],
      posters: true,
      top: ['bags', 'poster-logo', 'shop-front'].map((f) => `assets/visuals/sod/${f}.png`),
      bottom: ['assets/visuals/sod/card-square.png', 'assets/visuals/sod/winter-poster.png'],
    },
    sections: [
      {
        title: 'The idea',
        wide: true,
        lead: 'Sød means sweet in Danish, so I put a lollipop in it.',
        text: [
          'The letter Ø is an O with a line through it. Here the O becomes a swirl of candy and the line becomes its stick. Burgundy, cream and navy keep it sweet without looking childish.',
        ],
        images: [
          sod('brand-guide', 'Logo, colours and fonts'),
          sod('poster-logo', 'Poster'),
        ],
      },
      {
        title: 'Labels and tags',
        wide: true,
        lead: 'Stay sweet, down to the size tag.',
        text: [
          'The full logo is stitched into the clothes, printed on the tag and carved into the hanger. On the back of the tag, the chosen size is circled like a piece of candy.',
        ],
        images: [
          sod('hanger-and-label', 'Carved hanger and satin label'),
          sod('woven-label', 'Neck label'),
          sod('tag-front', 'Hang tag, front'),
          sod('tag-back', 'Hang tag, back'),
        ],
      },
      {
        title: 'Out in the world',
        wide: true,
        columns: 3,
        lead: 'The name, or just the lollipop.',
        text: [
          'The burgundy bag says the name and the navy bag lets the candy speak for it. The shop front is one deep burgundy, so the warm windows do the inviting.',
        ],
        images: [
          sod('bags', 'Shopping bags'),
          sod('shop-front', 'Shop front'),
          sod('winter-poster', 'Winter poster'),
        ],
      },
      {
        title: 'Credits',
        text: [
          'Made for an Instagram design challenge and submitted to @designerbriefs and @anmarkk. The mockups are edited from stock photos, and the winter poster’s layout is based on a reference poster shared on Pinterest by @Chaebiely2k.',
          'Fonts: Whimsy Pops by Blankids Studio, and Marhey by Nur Syamsi and Bustanul Arifin.',
        ],
      },
    ],
  },
  {
    slug: 'primod-ai',
    title: 'AI agent brand identity',
    brand: 'Primod.ai',
    heading: 'Primod.ai brand identity project',
    page: 'brand',
    cover: primod(1),
    intro: 'A brand for an AI agent you can see through: it plans the steps, works across your apps and shows you everything it did.',
    link: '',
    card: {
      facts: [
        { label: 'Type', value: 'Concept brand' },
        { label: 'Scope', value: 'Logo, colour, type, voice, landing page, app' },
      ],
      top: [primod(10), primod(2), primod(3)],
      bottom: [primod(7), primod(8)],
    },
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
          'The wordmark isn’t typed in a font. Every letter is drawn from the same three parts. Every stem is one stroke, 14 units thick, and every bowl is the same ring, a circle with a radius of 21. The third part is the dot over the i, the only colour in the logo, which stands for the agent: a single point of action.',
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
        text: ['A complete identity system, from a single dot to a billboard. It runs on three Pantone colours and nothing else, three typefaces that are all free Google Fonts, and one stroke, ring and dot behind every letter.'],
        images: [
          { src: primod(9), caption: 'Letterhead and business cards' },
        ],
      },
    ],
  },
];

/* --------------------------------------------------------------------------
   VISUALS: graphic design only. No titles, no descriptions: just the work.
   Add as many as you like; the layout adapts. Images and videos (.mp4) both work;
   videos play silently on a loop. The order here is the order on the page.
   ratio: width / height of the piece, e.g. 1 (square), 9 / 16 (tall), 16 / 9 (wide).
     Not required, but with it the page lays out at once instead of waiting for the file.
   sound: true   the video has sound: it gets a mute button and volume slider (it still starts muted).
   Optional tweaks (wide-screen layout only):
     slot: 'right'          put it in a named spot of the layout, video or image (see COMPOSITION in js/app.js:
                            videos 'top left' / 'bottom middle' / 'right' / 'bottom right',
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
  { src: 'assets/visuals/video-004.mp4', ratio: 9 / 16, slot: 'bottom right' },
];
