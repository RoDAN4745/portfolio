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
    { label: 'Résumé', url: 'https://drive.google.com/file/d/1dm029l-8kHPbYWzZ_0HVJnXKGaqbmtgu/view?usp=sharing', icon: 'resume' },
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
         intro and these facts; on the right
         logo:   the brand's logo, in the wide box at the top (about 2400 x 1100, logo in the middle)
         photos: two pictures for the boxes below it
         Pictures fill their box edge to edge; { src, at: 'left' } chooses which part stays in view
   intro: one or two lines next to the title on the case study
   facts: optional; a short list under the big image, one fact per line, e.g.
            [{ label: 'Tool', value: 'Figma' }, { label: 'Scope', value: 'Audit, page design' }]
   sections: the case study, in order. Each section can have any of:
     lead:    'One line that says what the section is about', shown large above the text
     text:    ['paragraph', 'paragraph']
     quote:   { text, by }
     results: [{ value: '$15.00', label: 'in fees on a $1,000 order' }]   (only real numbers)
     images:  ['path', { src, caption, half: true }, ...]
              videos work too: { src: 'clip.mp4', poster: 'cover.jpg', caption }
     wide:    true, for image-led projects: the images use the full width of the page, under the text
     columns: 3, with wide and half images: three side by side instead of two
     screens: true, for tall phone screens: all of them side by side (on phones, two per row, or a row to swipe for three)
     source:  { text, url }, a link to where something in the text comes from
   To add a project: make a folder in assets/work/, then copy one of the
   entries below and change its text, page and image paths.
   -------------------------------------------------------------------------- */

// Primod.ai slides live in assets/work/primod-ai/ as "primod slide 1.png" … "primod slide 10.png"
const primod = (n) => `assets/work/primod-ai/primod slide ${n}.png`;

// ELUNO images live in assets/work/eluno-kora/<part folder>/
const eluno = (part, file) => `assets/work/eluno-kora/${part}/${file}`;

// SP3ND videos live in assets/work/sp3nd/<page>/, each with a matching "-poster.jpg" cover frame
const sp3nd = (name, caption) => ({ src: `assets/work/sp3nd/${name}.mp4`, poster: `assets/work/sp3nd/${name}-poster.jpg`, caption });

// Samsung Wallet files live in assets/work/samsung-wallet/
const swal = (file) => `assets/work/samsung-wallet/${file}`;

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
    intro: 'An unofficial, self-initiated redesign of SP3ND, a crypto checkout for everyday stores. Four pages, reworked so the fee, the limits and the privacy promise are clear before anyone pays.',
    link: '',
    facts: [
      { label: 'Type', value: 'Unofficial concept, self-initiated' },
      { label: 'Scope', value: 'Research and audit, visual direction, page design, motion, copywriting' },
      { label: 'Pages', value: 'Shop, Travel, Collect, Extension' },
      { label: 'Tool', value: 'Figma' },
    ],
    card: {
      facts: [
        { label: 'Type', value: 'Unofficial concept, self-initiated' },
        { label: 'Scope', value: 'Research, visual direction, page design, motion, copywriting' },
        { label: 'Tool', value: 'Figma' },
      ],
      logo: 'assets/work/sp3nd/card-logo.png',
      photos: ['assets/work/sp3nd/card-receipt.png', { src: 'assets/work/sp3nd/card-flights.png', at: 'right bottom' }],
    },
    sections: [
      {
        title: 'Overview',
        text: [
          'SP3ND lets people buy from Amazon, eBay and other stores and pay with crypto (USDC, USDT or SOL) from a Solana wallet. SP3ND buys the item and ships it.',
          'Paying a middleman in crypto for something from another store asks for a lot of trust, and the website is where that trust is earned or lost. I audited the live site, then redesigned four of its pages in Figma as a concept.',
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
        title: 'What’s next',
        lead: 'Two things every page works towards.',
        text: [
          'People should understand the fee before they reach checkout, and know exactly what they are joining when they sign up for Travel. The signals to watch are fee questions sent to support, checkouts completed once the fee appears, and completed Travel sign-ups.',
          'The next steps are confirming the fee formula with SP3ND, designing the Connect Wallet pop-up, and the footer pages.',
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
    slug: 'samsung-wallet',
    brand: 'Samsung Wallet',
    title: 'UPI payments redesign',
    heading: 'Redesigning Samsung Wallet for everyday UPI payments',
    page: 'product',
    cover: { src: swal('cover.png'), caption: 'The app lock, the redesigned Home, and Bills & recharges' },
    intro: 'An unofficial, self-initiated redesign of Samsung Wallet in India that builds on the current app and keeps what already works. Everyday UPI payments move to the home screen, and the app gets a lock.',
    link: '',
    facts: [
      { label: 'Type', value: 'Unofficial concept, self-initiated' },
      { label: 'Role', value: 'UX and UI design' },
      { label: 'Platform', value: 'Android, Samsung Wallet in India' },
      { label: 'Tool', value: 'Figma' },
    ],
    card: {
      facts: [
        { label: 'Type', value: 'Unofficial concept, self-initiated' },
        { label: 'Role', value: 'UX and UI design' },
        { label: 'Platform', value: 'Android, Samsung Wallet in India' },
        { label: 'Tool', value: 'Figma' },
      ],
      logo: swal('card-logo.png'),
      photos: [swal('card-upi.png'), swal('card-lock.png')],
    },
    sections: [
      {
        title: 'Overview',
        text: [
          'Samsung Wallet lets people in India pay with UPI, the country’s instant bank-to-bank payment system. The app looks calm and distinct, and I didn’t want to lose that. But when I used it for everyday payments, the things I needed most weren’t on the home screen, and the app opened without checking who I was.',
          'So I didn’t start over. I kept the card, the tabs and the visual style, then redesigned Home around the tasks people repeat: paying someone again, paying a bill, scanning a code and sharing a UPI ID. I also added an app lock and designed the main screens that Home leads to.',
        ],
      },
      {
        title: 'The problem',
        lead: 'Everyday payments took more steps than they should.',
        text: [
          'I went through the current app on my own phone and compared its home screen with Google Pay’s. Home doesn’t show the people and shops I’ve paid, so paying the same person again starts from zero each time. Recharges and bill payments aren’t visible there either, so a new user may never learn that the app can do this.',
          'My UPI ID is plain text on the card, with no visible way to copy it or show a QR code, so getting paid takes longer than it should. The banner, the most visible spot on the screen, announced a feature instead of helping me do anything. The scan button has an icon but no label, and the fingerprint prompt is cut off: “Enable fingerprint payments on Centra…”.',
          'The app also opens with no lock, so anyone holding my unlocked phone can see my balance and UPI ID. I’m not the only one who missed it. On Samsung’s India community forum, a member asked for a fingerprint lock or password for opening Samsung Wallet. The thread has nearly 8,000 views, and other members have kept adding the same request over the years.',
        ],
        source: { text: 'Read the thread on Samsung’s community forum', url: 'https://community.samsung.com/in/conversations/samsung-wallet/Is-there-any-way-to-lock-the-Samsung-wallet-app/r2_13711631' },
      },
      {
        title: 'Direction',
        lead: 'Build on what’s there, and keep it a wallet.',
        text: [
          'The UPI card stays the main focus. The black background, Samsung’s typefaces, the floating tab bar and the banner position all come from the current app.',
          'Google Pay was a useful reference for what people expect, but Samsung Wallet isn’t a full payments app. I left out loan offers, rewards and investments.',
        ],
      },
      {
        title: 'Home',
        lead: 'The things people repeat, on one screen.',
        text: [
          'The banner keeps its place, its style and its close button. It can now carry an offer, such as cashback on a first bill, and it is clearly marked “Ad”. The panel under the card had three actions in an uneven layout. A fourth, My UPI ID, fills the gap and opens everything needed to get paid.',
          'Recent payments puts five people and shops one tap away, and shops carry a small badge so they’re easy to tell from friends. Bills & recharges makes mobile, electricity, FASTag, DTH and tickets visible the first time someone opens the app. “Book tickets” used to float above the card and now lives here. The unlabelled round scan button became a labelled tab in the centre of the bar, so scanning has a fixed, named place.',
          'The trade-off is that Home holds more than it did. To keep it calm, I used one spacing scale throughout and fitted everything on a single screen with no scrolling.',
        ],
        screens: true,
        images: [
          { src: swal('home-before.webp'), caption: 'Before' },
          { src: swal('home-after.webp'), caption: 'After' },
        ],
      },
      {
        title: 'App lock',
        lead: 'One line of text does the hardest job.',
        text: [
          'The wallet now asks for a fingerprint or a PIN when it opens. The keypad follows the proportions of Samsung’s own phone lock screen, so it should already feel familiar.',
          'The detail I care about most is one line: “This is not your UPI PIN.” People in India type their UPI PIN often, and a second PIN screen invites them to enter the wrong one. The wrong-PIN screen repeats the warning, because that is when the mix-up is most likely to have just happened.',
          'The lock can be turned on or off in Security settings. The same page has an option to hide the balance on Home until you tap it, for people who open the app in public. The fingerprint payments prompt moved there too, with the bank’s name shown in full.',
        ],
        wide: true,
        screens: true,
        images: [
          { src: swal('app-lock-fingerprint.webp'), caption: 'Fingerprint' },
          { src: swal('app-lock-pin.webp'), caption: 'PIN' },
          { src: swal('app-lock-wrong-pin.webp'), caption: 'Wrong PIN' },
          { src: swal('security-settings.webp'), caption: 'Security settings' },
        ],
      },
      {
        title: 'Behind Home',
        lead: 'Each task gets one clear screen.',
        text: [
          'My UPI ID opens as a sheet over Home. The QR code and the buttons to copy, download and share are all in one place, with a reminder never to share a PIN.',
          'Send money starts with one search box for a name, phone number or UPI ID. Below it, each recent contact shows the last payment and whether it was sent or received. Bills & recharges puts what’s due soon at the top with its own Pay button, and everything else is grouped below.',
        ],
        screens: true,
        images: [
          { src: swal('my-upi-id.webp'), caption: 'My UPI ID' },
          { src: swal('send-money.webp'), caption: 'Send money' },
          { src: swal('bills-and-recharges.webp'), caption: 'Bills & recharges' },
        ],
      },
      {
        title: 'What’s next',
        lead: 'Three questions to ask next.',
        text: [
          'The first is whether people find things faster. I would time how long it takes to pay a recent contact, pay a bill and share a UPI ID in both versions. The second is whether the PIN warning is understood, by watching whether anyone still types their UPI PIN into the app lock. The third is whether Home is still calm enough, by asking regular Samsung Wallet users whether the extra sections help or get in the way.',
          'I’d also confirm how many PIN attempts the app should allow. The “4 tries left” message assumes five in total.',
          'Unofficial concept. The current home screen shown here is rebuilt from a screenshot of the app taken in December 2026. The names, payments, account details and offers are made up. Samsung Wallet, Google Pay and UPI belong to their respective owners.',
        ],
      },
      {
        title: 'What I learned',
        lead: 'New features still have to feel like the same app.',
        text: [
          'My first version of Home solved the problems but looked like the wrong app. It had blue icon tiles, boxed sections and a bright gradient ad, and it read more like Google Pay than Samsung Wallet.',
          'I went back to the current app and measured it: colours, type sizes, card proportions, and later the tab bar. The boxes went away, the icons became plain white line icons on dark circles, and colour stayed only where it means something, such as an amber bill that’s due or green for money received. The features stayed the same, but it finally looked like Samsung Wallet.',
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
    intro: 'A landing page concept for Superteam Ukraine, the Ukrainian chapter of the Solana builder community. Designed in Figma for an open design bounty, then refined after the bounty closed.',
    link: '',
    facts: [
      { label: 'Type', value: 'Open design bounty' },
      { label: 'Scope', value: 'Landing page design, responsive refinement' },
      { label: 'Tool', value: 'Figma' },
      { label: 'Copy', value: 'Supplied by Superteam Ukraine' },
    ],
    card: {
      facts: [
        { label: 'Type', value: 'Open design bounty' },
        { label: 'Scope', value: 'Landing page design, responsive refinement' },
        { label: 'Tool', value: 'Figma' },
      ],
      logo: stua('card-logo.png'),
      photos: [stua('card-home.png'), stua('card-review.png')],
    },
    sections: [
      {
        title: 'Overview',
        text: [
          'Superteam is a global community of builders, founders and creatives in the Solana ecosystem, organised into regional chapters. Its Ukrainian chapter, previously known as Kumeka Team, was rebranding to Superteam Ukraine and posted an open bounty on Superteam Earn for its new landing page.',
          'The brief asked for dark mode first, in line with the global Superteam brand, with Ukrainian elements kept subtle rather than clichéd. The headings, stats and FAQ questions came with the brief, so the design had to work with words that were already fixed.',
        ],
        quote: { text: 'How might a chapter page feel Ukrainian without leaning on clichés?', by: 'The question behind the design' },
      },
      {
        title: 'Two passes',
        lead: 'A bounty entry, then a second look.',
        text: [
          'The submission was a desktop landing page designed in Figma.',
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
    slug: 'sod',
    brand: 'SØD',
    title: 'Brand identity',
    page: 'brand',
    cover: 'assets/visuals/sod/cover.png',
    intro: 'A playful identity for a contemporary fashion label with a lollipop in its name. Made for an Instagram design challenge.',
    link: '',
    facts: [
      { label: 'Type', value: 'Brand identity concept' },
      { label: 'Made for', value: 'An Instagram design challenge' },
      { label: 'Scope', value: 'Logo, colour and type, labels and tags, bags and shop front, posters' },
      { label: 'Process', value: 'Vector design, photo mockups' },
    ],
    card: {
      facts: [
        { label: 'Type', value: 'Brand identity concept' },
        { label: 'Made for', value: 'An Instagram design challenge' },
        { label: 'Scope', value: 'Logo, colour and type, labels and tags, bags and shop front, posters' },
      ],
      logo: 'assets/visuals/sod/card-logo.png',
      photos: ['assets/visuals/sod/bags.png', { src: 'assets/visuals/sod/shop-front.png', at: 'top' }],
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
        { label: 'Type', value: 'Brand campaign concept' },
        { label: 'Timeline', value: 'Four days' },
        { label: 'Scope', value: 'Key visual, packaging, store facade, Instagram carousel' },
      ],
      logo: 'assets/work/eluno-kora/kora_thumbnail.png',
      photos: [{ src: 'assets/work/eluno-kora/card-dieline.png', at: 'left' }, 'assets/work/eluno-kora/card-store.png'],
    },
    sections: [
      {
        title: 'Overview',
        text: [
          'ELUNO comes from “El Uno”, meaning “The One”. The brand brings together distinctive frames, a careful eye exam, accurate fitting and personal styling, at fair prices.',
          'The brief asked for a campaign called “You Have Upgraded Everything Else”: the moment someone realises their eyewear should finally reflect who they have become. It had to feel premium, warm and precise; editorial, not cartoon.',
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
      logo: primod(1),
      photos: [primod(7), { src: primod(8), at: '80%' }],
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
