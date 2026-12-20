/*
  content.js — single source of editable content
  How to add photos:
  - Add image files to the matching folder under /images:
      home → images/home/, fashion → images/fashion/, personal → images/personal-brand/,
      muse → images/muse/, redDress → images/red-dress/
  - Add an object entry to the relevant gallery array below with {file: 'images/<folder>/name.jpg', alt: 'Alt text'}

  How prices work:
  - Every price on the site comes from PRICES, ADDONS and DEPOSIT_PERCENT below.
  - SHOW_PRICES: false → pages show "Price on request" instead of numbers.
  - LAUNCH_PRICES: true → shows the "Launch prices — limited time" label, the launch
    price, and the regular price struck through. false → shows the regular price only.
*/
const CONTENT = {
  SITE_EMAIL: 'teianaphoto@gmail.com',
  PHONE: '204-295-0515',
  // Square Appointments online booking page ("Book now" in the price/details pop-ups)
  BOOK_URL: 'https://app.squareup.com/appointments/book/7dpwdufenxp67y/LT4F6SJK96HPS/start',
  INSTAGRAM: '@teiana.photo',
  FACEBOOK: 'poplavska.tetiana',
  // Social links: hero rail (desktop), mobile menu and every footer.
  // A link with an empty url is hidden until you fill it in.
  SOCIAL: [
    {label: 'Instagram', url: 'https://instagram.com/teiana.photo'},
    {label: 'Facebook',  url: 'https://facebook.com/poplavska.tetiana'}
  ],
  SHOW_PRICES: true,
  LAUNCH_PRICES: false,  // hourly prices since 29 Nov 2026 — no launch/regular pair
  CURRENCY_NOTE: 'All prices in CAD.',
  GALLERIES: {
    // Each photo: thumb (800px) + w/h (its size, so the strip doesn't jump while loading), file (max 2000px, lightbox) + fw (its width), alt (description for screen readers/SEO).
    // Web versions live in images/<folder>/web/ and are made from the originals in images/<folder>/.
    home: [
      // Shown in 3 columns that fill top-to-bottom, so this list goes column by column.
      // On screen (left to right, row by row): 1 0477 · 2 muse_0082 · 3 0322 / 4 0744 · 5 0272 · 6 0681 / 7 0917 · 8 3fashion_0846 · 9 0574 / 10 muse_0025 · 11 0787 · 12 0934
      // left column
      {thumb: 'images/red-dress/web/1red_dress_img_0477-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/1red_dress_img_0477-2000.jpg', alt: 'Red dress on the beach rocks at golden hour'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0744-800.jpg', w: 552, h: 800, file: 'images/personal-brand/web/personal-brand_img_0744-2000.jpg', alt: 'Laughing on a café terrace, hand at her neck'},
      {thumb: 'images/fashion/web/fashion_mg_0917-800.jpg', w: 533, h: 800, file: 'images/fashion/web/fashion_mg_0917-2000.jpg', alt: 'Arms crossed in a knit sweater and scarf outside a café'},
      {thumb: 'images/muse/web/6muse_0025-800.jpg', w: 533, h: 800, file: 'images/muse/web/6muse_0025-2000.jpg', alt: 'Black-and-white studio portrait in lingerie, low-key light'},
      // middle column
      {thumb: 'images/muse/web/2muse_0082-800.jpg', w: 501, h: 800, file: 'images/muse/web/2muse_0082-2000.jpg', alt: 'Black-and-white boudoir portrait in soft studio light'},
      {thumb: 'images/red-dress/web/4red_dress_img_0272-800.jpg', w: 529, h: 800, file: 'images/red-dress/web/4red_dress_img_0272-2000.jpg', alt: 'Red dress swirling mid-spin against a garden backdrop'},
      {thumb: 'images/fashion/web/3fashion_mg_0846-800.jpg', w: 533, h: 800, file: 'images/fashion/web/3fashion_mg_0846-2000.jpg', alt: 'Crouching on concrete steps in a black cape over a paisley dress'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0787-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/personal-brand_img_0787-2000.jpg', alt: 'In a pink beret and white shirt beside a café doorway'},
      // right column
      {thumb: 'images/fashion/web/5fashion_mg_0322-800.jpg', w: 533, h: 800, file: 'images/fashion/web/5fashion_mg_0322-2000.jpg', alt: 'Dynamic pose in the navy blazer and wide black trousers by a mural'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0681-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/personal-brand_img_0681-2000.jpg', alt: 'In a black hat and white shirt at a café table'},
      {thumb: 'images/red-dress/web/3red_dress_mg_0574-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/3red_dress_mg_0574-2000.jpg', alt: 'Lying on the rocks by the water, red fabric flowing'},
      {thumb: 'images/fashion/web/4fashion__mg_0934-800.jpg', w: 532, h: 800, file: 'images/fashion/web/4fashion__mg_0934-2000.jpg', alt: 'Burgundy hooded tunic against a cobalt-blue brick wall'}
    ],
    // Fashion page hero gallery (directly under the heading), in this order
    fashionHero: [
      {thumb: 'images/fashion/web/fashion_mg_0322-800.jpg', w: 533, h: 800, file: 'images/fashion/web/fashion_mg_0322-1600.jpg', alt: 'Dynamic pose in the navy blazer and wide black trousers by a mural'},
      {thumb: 'images/fashion/web/fashion_mg_0297-800.jpg', w: 600, h: 800, file: 'images/fashion/web/fashion_mg_0297-1600.jpg', alt: 'Detail of the navy blazer’s embroidered sleeve patch'},
      {thumb: 'images/fashion/web/fashion_mg_0296_1-800.jpg', w: 557, h: 800, file: 'images/fashion/web/fashion_mg_0296_1-1600.jpg', alt: 'Navy blazer with patch details and grey tee against an orange wall'}
    ],
    // Personal Brand page hero gallery, in this order
    personalHero: [
      {thumb: 'images/personal-brand/web/personal-brand_img_0806-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/personal-brand_img_0806-1600.jpg', alt: 'Raising a glass of red wine at a café table'},
      {thumb: 'images/personal-brand/web/personal-brand_0670_hero-800.jpg', w: 578, h: 800, file: 'images/personal-brand/web/personal-brand_0670_hero-1600.jpg', alt: 'Portrait in a black hat and trench coat, holding baguettes'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0681-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/personal-brand_img_0681-1600.jpg', alt: 'Seated at a café table in a white shirt, holding her glasses'}
    ],
    // Muse page hero gallery, in this order
    museHero: [
      {thumb: 'images/muse/web/muse_0025-800.jpg', w: 533, h: 800, file: 'images/muse/web/muse_0025-1600.jpg', alt: 'Black-and-white low-key silhouette with an arm raised'},
      {thumb: 'images/muse/web/muse_0082-800.jpg', w: 501, h: 800, file: 'images/muse/web/muse_0082-1600.jpg', alt: 'Black-and-white boudoir portrait in soft studio light'},
      {thumb: 'images/muse/web/muse_0064-800.jpg', w: 533, h: 800, file: 'images/muse/web/muse_0064-1600.jpg', alt: 'Black-and-white boudoir portrait, low-key studio light'}
    ],
    // The Red Dress page hero gallery, in this order
    redDressHero: [
      {thumb: 'images/red-dress/web/img_0213-copy-800.jpg', w: 528, h: 800, file: 'images/red-dress/web/img_0213-copy-1600.jpg', alt: 'Sitting on sea rocks in the red dress as a wave splashes'},
      {thumb: 'images/red-dress/web/red_dress_0595-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/red_dress_0595-1600.jpg', alt: 'Lying back against dark blue rocks in the red dress and black strappy heels'},
      {thumb: 'images/red-dress/web/img_0450_i-800.jpg', w: 665, h: 800, file: 'images/red-dress/web/img_0450_i-1600.jpg', alt: 'Sitting on sandy rocks in the red dress, arms crossed, in warm golden light'}
    ],
    fashion: [
      {thumb: 'images/fashion/web/1fashion_mg_0292-800.jpg', w: 533, h: 800, file: 'images/fashion/web/1fashion_mg_0292-2000.jpg', fw: 1227, alt: 'Detail: tattooed forearms over a grey coat with a burgundy scarf'},
      {thumb: 'images/fashion/web/1fashion_mg_0327-800.jpg', w: 533, h: 800, file: 'images/fashion/web/1fashion_mg_0327-2000.jpg', fw: 1333, alt: 'Grey wide-sleeved coat and wide trousers, framed through a metal ring in front of a mural'},
      {thumb: 'images/fashion/web/1fashion_mg_0329-800.jpg', w: 533, h: 800, file: 'images/fashion/web/1fashion_mg_0329-2000.jpg', fw: 1333, alt: 'Grey coat swinging in motion in front of a painted orange mural'},
      {thumb: 'images/fashion/web/1fashion_mg_0337-800.jpg', w: 533, h: 800, file: 'images/fashion/web/1fashion_mg_0337-2000.jpg', fw: 1334, alt: 'Close portrait in the grey coat and burgundy scarf, hand at the chin'},
      {thumb: 'images/fashion/web/2fashion_mg_0909-800.jpg', w: 538, h: 800, file: 'images/fashion/web/2fashion_mg_0909-2000.jpg', fw: 840, alt: 'Detail: brown mesh knit sweater and scarf over a tattooed arm'},
      {thumb: 'images/fashion/web/2fashion_mg_0910-800.jpg', w: 533, h: 800, file: 'images/fashion/web/2fashion_mg_0910-2000.jpg', fw: 1333, alt: 'Looking down in a brown mesh knit sweater with a red accent, café window behind'},
      {thumb: 'images/fashion/web/2fashion_mg_0917-800.jpg', w: 533, h: 800, file: 'images/fashion/web/2fashion_mg_0917-2000.jpg', fw: 1333, alt: 'Arms crossed in the brown mesh knit sweater and scarf outside a café'},
      {thumb: 'images/fashion/web/2fashion_mg_0928-800.jpg', w: 533, h: 800, file: 'images/fashion/web/2fashion_mg_0928-2000.jpg', fw: 1334, alt: 'Full-length: brown mesh knit and wide black trousers, one foot on a planter'},
      {thumb: 'images/fashion/web/3fashion_mg_0832-800.jpg', w: 533, h: 800, file: 'images/fashion/web/3fashion_mg_0832-2000.jpg', fw: 1334, alt: 'Black coat over a floral dress, leaning on a railing by a glass door'},
      {thumb: 'images/fashion/web/3fashion_mg_0839-800.jpg', w: 533, h: 800, file: 'images/fashion/web/3fashion_mg_0839-2000.jpg', fw: 1333, alt: 'Back view of the black coat and floral dress at a glass door'},
      {thumb: 'images/fashion/web/3fashion_mg_0846-800.jpg', w: 533, h: 800, file: 'images/fashion/web/3fashion_mg_0846-2000.jpg', fw: 1333, alt: 'Crouching on the steps in the black coat and floral dress'},
      {thumb: 'images/fashion/web/3fashion_mg_0858-800.jpg', w: 538, h: 800, file: 'images/fashion/web/3fashion_mg_0858-2000.jpg', fw: 1345, alt: 'Arms crossed in the black coat over a floral print dress, brick wall behind'},
      {thumb: 'images/fashion/web/4fashion__mg_0934-800.jpg', w: 532, h: 800, file: 'images/fashion/web/4fashion__mg_0934-2000.jpg', fw: 1331, alt: 'Model in a burgundy knit tunic against a blue brick wall'},
      {thumb: 'images/fashion/web/4fashion_0988-800.jpg', w: 568, h: 800, file: 'images/fashion/web/4fashion_0988-2000.jpg', fw: 1421, alt: 'Model in a black zip jacket and pink wide trousers against a grey brick wall'},
      {thumb: 'images/fashion/web/4fashion_0989-800.jpg', w: 528, h: 800, file: 'images/fashion/web/4fashion_0989-2000.jpg', fw: 1321, alt: 'Full-length look: black jacket and pink trousers by a blue-painted wall'},
      {thumb: 'images/fashion/web/4fashion_0998-800.jpg', w: 498, h: 800, file: 'images/fashion/web/4fashion_0998-2000.jpg', fw: 1245, alt: 'Back view of the black jacket with its graphic patch, pink trousers'},
      {thumb: 'images/fashion/web/4fashion_1002-800.jpg', w: 533, h: 800, file: 'images/fashion/web/4fashion_1002-2000.jpg', fw: 1333, alt: 'Model with arms crossed in the black zip jacket'},
      {thumb: 'images/fashion/web/4fashion_1002_1-800.jpg', w: 534, h: 800, file: 'images/fashion/web/4fashion_1002_1-2000.jpg', fw: 1334, alt: 'Detail of the jacket sleeve, zip and beaded bracelet'},
      {thumb: 'images/fashion/web/5fashion_mg_0296-800.jpg', w: 533, h: 800, file: 'images/fashion/web/5fashion_mg_0296-2000.jpg', fw: 1333, alt: 'Navy blazer with patch details and grey tee against an orange wall'},
      {thumb: 'images/fashion/web/5fashion_mg_0297-800.jpg', w: 600, h: 800, file: 'images/fashion/web/5fashion_mg_0297-2000.jpg', fw: 1365, alt: 'Detail of the navy blazer’s embroidered sleeve patch'},
      {thumb: 'images/fashion/web/5fashion_mg_0301-copy-800.jpg', w: 504, h: 800, file: 'images/fashion/web/5fashion_mg_0301-copy-2000.jpg', fw: 1260, alt: 'Navy blazer and wide black trousers in front of a painted mural'},
      {thumb: 'images/fashion/web/5fashion_mg_0322-800.jpg', w: 533, h: 800, file: 'images/fashion/web/5fashion_mg_0322-2000.jpg', fw: 1333, alt: 'Dynamic pose in the navy blazer and wide black trousers by a mural'},
      {thumb: 'images/fashion/web/6fashion_mg_0792-800.jpg', w: 533, h: 800, file: 'images/fashion/web/6fashion_mg_0792-2000.jpg', fw: 1333, alt: 'Geometric-print coat with leather pockets, outside a café'},
      {thumb: 'images/fashion/web/6fashion_mg_0798-800.jpg', w: 533, h: 800, file: 'images/fashion/web/6fashion_mg_0798-2000.jpg', fw: 1333, alt: 'Detail of the leather patch pocket on the printed coat'},
      {thumb: 'images/fashion/web/6fashion_mg_0798_1-800.jpg', w: 683, h: 800, file: 'images/fashion/web/6fashion_mg_0798_1-2000.jpg', fw: 1707, alt: 'Detail of the leather patch pocket on the printed coat'},
      {thumb: 'images/fashion/web/6fashion_mg_0798_2-800.jpg', w: 790, h: 800, file: 'images/fashion/web/6fashion_mg_0798_2-2000.jpg', fw: 1944, alt: 'Detail of the leather patch pocket on the printed coat'},
      {thumb: 'images/fashion/web/6fashion_mg_0799-800.jpg', w: 484, h: 800, file: 'images/fashion/web/6fashion_mg_0799-2000.jpg', fw: 1209, alt: 'Back view of the printed coat outside a brick café'}
    ],
    personal: [
      {thumb: 'images/personal-brand/web/1personal-brand_img_0703-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/1personal-brand_img_0703-2000.jpg', fw: 1333, alt: 'Trench coat and baguettes, smiling at the camera'},
      {thumb: 'images/personal-brand/web/2personal-brand_img_0716-800.jpg', w: 542, h: 800, file: 'images/personal-brand/web/2personal-brand_img_0716-2000.jpg', fw: 1356, alt: 'With a vintage bicycle beneath a flower-filled window'},
      {thumb: 'images/personal-brand/web/3personal-brand_img_0725-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/3personal-brand_img_0725-2000.jpg', fw: 1333, alt: 'Looking up beside a vintage bicycle, black hat and trench coat'},
      {thumb: 'images/personal-brand/web/4personal-brand_img_0671-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/4personal-brand_img_0671-2000.jpg', fw: 1333, alt: 'Portrait in a black hat holding baguettes, café lights behind'},
      {thumb: 'images/personal-brand/web/5personal-brand_img_0659-800.jpg', w: 523, h: 800, file: 'images/personal-brand/web/5personal-brand_img_0659-2000.jpg', fw: 1307, alt: 'Walking along a café-lined street in a trench coat and black hat'},
      {thumb: 'images/personal-brand/web/6personal-brand_img_0657-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/6personal-brand_img_0657-2000.jpg', fw: 1333, alt: 'Walking down a cobbled café street in a trench coat with baguettes'},
      {thumb: 'images/personal-brand/web/7personal-brand_img_0653-800.jpg', w: 800, h: 533, file: 'images/personal-brand/web/7personal-brand_img_0653-2000.jpg', fw: 2000, alt: 'Woman in a trench coat carrying baguettes along a cobbled café street'},
      {thumb: 'images/personal-brand/web/8hero_0670-800.jpg', w: 800, h: 533, file: 'images/personal-brand/web/8hero_0670-2000.jpg', fw: 2000, alt: 'Black hat and trench coat, holding baguettes outside a lit café'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0052-800.jpg', w: 800, h: 533, file: 'images/personal-brand/web/personal-brand_img_0052-2000.jpg', fw: 2000, alt: 'Woman in a black hat and white shirt with a checked scarf at a street café'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0681-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/personal-brand_img_0681-2000.jpg', fw: 1333, alt: 'Seated at a café table in a white shirt, holding her glasses'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0691-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/personal-brand_img_0691-2000.jpg', fw: 1333, alt: 'Sitting outside a café with a checked scarf and black hat'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0740-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/personal-brand_img_0740-2000.jpg', fw: 1333, alt: 'Sitting on a café chair in a white shirt and black boots'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0742-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/personal-brand_img_0742-2000.jpg', fw: 1333, alt: 'Seated on a café terrace, looking up'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0744-800.jpg', w: 552, h: 800, file: 'images/personal-brand/web/personal-brand_img_0744-2000.jpg', fw: 1381, alt: 'Laughing on a café terrace, hand at her neck'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0748-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/personal-brand_img_0748-2000.jpg', fw: 1333, alt: 'Smiling on a café terrace in a white shirt'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0755-800.jpg', w: 578, h: 800, file: 'images/personal-brand/web/personal-brand_img_0755-2000.jpg', fw: 1445, alt: 'Standing by a weathered stone wall, trench coat over her arm'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0760-800.jpg', w: 585, h: 800, file: 'images/personal-brand/web/personal-brand_img_0760-2000.jpg', fw: 1464, alt: 'By an old window and stone wall in a white shirt and pink beret'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0783-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/personal-brand_img_0783-2000.jpg', fw: 1333, alt: 'Pink beret and white shirt, leaning on a tree trunk'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0787-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/personal-brand_img_0787-2000.jpg', fw: 1333, alt: 'Thoughtful portrait in a pink beret beside a tree'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0791-800.jpg', w: 613, h: 800, file: 'images/personal-brand/web/personal-brand_img_0791-2000.jpg', fw: 1533, alt: 'Smiling over her shoulder in a pink beret'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0795-800.jpg', w: 800, h: 557, file: 'images/personal-brand/web/personal-brand_img_0795-2000.jpg', fw: 2000, alt: 'Black-and-white portrait at a café window'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0797-800.jpg', w: 607, h: 800, file: 'images/personal-brand/web/personal-brand_img_0797-2000.jpg', fw: 1517, alt: 'With a glass of red wine in front of a giant clock face'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0801-800.jpg', w: 564, h: 800, file: 'images/personal-brand/web/personal-brand_img_0801-2000.jpg', fw: 1409, alt: 'Seated at a café table by a giant clock, glass of wine in hand'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0806-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/personal-brand_img_0806-2000.jpg', fw: 1333, alt: 'Raising a glass of red wine at a café table'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0808-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/personal-brand_img_0808-2000.jpg', fw: 1333, alt: 'Still life: a glass of red wine and round glasses on a wooden table'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0810-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/personal-brand_img_0810-2000.jpg', fw: 1333, alt: 'Trench coat and pink beret beside a red lamp'},
      {thumb: 'images/personal-brand/web/personal-brand_img_0811-800.jpg', w: 533, h: 800, file: 'images/personal-brand/web/personal-brand_img_0811-2000.jpg', fw: 1333, alt: 'Detail: hand holding a glass of red wine above round glasses'}
    ],
    muse: [
      {thumb: 'images/muse/web/1muse_dpp_0084-800.jpg', w: 800, h: 533, file: 'images/muse/web/1muse_dpp_0084-2000.jpg', fw: 2000, alt: 'Seated on the floor in a black slip, soft studio light'},
      {thumb: 'images/muse/web/2muse_0082-800.jpg', w: 501, h: 800, file: 'images/muse/web/2muse_0082-2000.jpg', fw: 1109, alt: 'Black-and-white boudoir portrait in soft studio light'},
      {thumb: 'images/muse/web/3muse_0064-800.jpg', w: 533, h: 800, file: 'images/muse/web/3muse_0064-2000.jpg', fw: 1181, alt: 'Black-and-white boudoir portrait, low-key studio light'},
      {thumb: 'images/muse/web/4muse_dpp_0044-800.jpg', w: 800, h: 533, file: 'images/muse/web/4muse_dpp_0044-2000.jpg', fw: 2000, alt: 'Lace-gloved hands covering the face, black and white'},
      {thumb: 'images/muse/web/5muse_0023-800.jpg', w: 533, h: 800, file: 'images/muse/web/5muse_0023-2000.jpg', fw: 1333, alt: 'Black-and-white silhouette with an arm raised, in a bandeau top, soft side light'},
      {thumb: 'images/muse/web/6muse_0025-800.jpg', w: 533, h: 800, file: 'images/muse/web/6muse_0025-2000.jpg', fw: 1181, alt: 'Black-and-white low-key silhouette with an arm raised'},
      {thumb: 'images/muse/web/7muse_dpp_0027-800.jpg', w: 533, h: 800, file: 'images/muse/web/7muse_dpp_0027-2000.jpg', fw: 1333, alt: 'Standing silhouette in lingerie, dramatic studio light'},
      {thumb: 'images/muse/web/8muse_dpp_0028-800.jpg', w: 511, h: 800, file: 'images/muse/web/8muse_dpp_0028-2000.jpg', fw: 1278, alt: 'Seated on a studio chair in lingerie and heels, black and white'},
      {thumb: 'images/muse/web/9muse_dpp_0032-800.jpg', w: 511, h: 800, file: 'images/muse/web/9muse_dpp_0032-2000.jpg', fw: 1277, alt: 'Seated pose on a chair with lace gloves and stockings'},
      {thumb: 'images/muse/web/10muse_dpp_0043-800.jpg', w: 540, h: 800, file: 'images/muse/web/10muse_dpp_0043-2000.jpg', fw: 1350, alt: 'Black-and-white portrait with a lace mask'},
      {thumb: 'images/muse/web/11muse_0006-800.jpg', w: 800, h: 533, file: 'images/muse/web/11muse_0006-2000.jpg', fw: 1772, alt: 'Black-and-white crouching pose in lingerie, stockings and heels'}
    ],
    redDress: [
      {thumb: 'images/red-dress/web/1red_dress_img_0432-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/1red_dress_img_0432-2000.jpg', fw: 1333, alt: 'Close portrait in red on the rocks at sunset'},
      {thumb: 'images/red-dress/web/1red_dress_img_0439-800.jpg', w: 800, h: 533, file: 'images/red-dress/web/1red_dress_img_0439-2000.jpg', fw: 2000, alt: 'Seated among beach boulders in red, hand in her hair'},
      {thumb: 'images/red-dress/web/1red_dress_img_0444-800.jpg', w: 800, h: 533, file: 'images/red-dress/web/1red_dress_img_0444-2000.jpg', fw: 2000, alt: 'Sitting on the rocks in the red dress, ribbon trailing'},
      {thumb: 'images/red-dress/web/1red_dress_img_0450-800.jpg', w: 665, h: 800, file: 'images/red-dress/web/1red_dress_img_0450-2000.jpg', fw: 1661, alt: 'Hand on her shoulder, red dress draped over the stones'},
      {thumb: 'images/red-dress/web/1red_dress_img_0469-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/1red_dress_img_0469-2000.jpg', fw: 1333, alt: 'Reaching up, red dress catching the evening light'},
      {thumb: 'images/red-dress/web/1red_dress_img_0477-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/1red_dress_img_0477-2000.jpg', fw: 1333, alt: 'Holding the red skirt, sitting on rocks at the shore'},
      {thumb: 'images/red-dress/web/1red_dress_img_0486-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/1red_dress_img_0486-2000.jpg', fw: 1333, alt: 'Full-length in the red dress on the rocks'},
      {thumb: 'images/red-dress/web/1red_dress_img_0503-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/1red_dress_img_0503-2000.jpg', fw: 1333, alt: 'Standing by the lake shore in red at dusk'},
      {thumb: 'images/red-dress/web/2red_dress_img_0070-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/2red_dress_img_0070-2000.jpg', fw: 1333, alt: 'Walking along the water’s edge in a flowing red dress'},
      {thumb: 'images/red-dress/web/2red_dress_img_0086-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/2red_dress_img_0086-2000.jpg', fw: 1333, alt: 'Looking back over her shoulder, red dress and reflection'},
      {thumb: 'images/red-dress/web/2red_dress_img_0116-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/2red_dress_img_0116-2000.jpg', fw: 1333, alt: 'Twirling the red dress at the edge of the waves'},
      {thumb: 'images/red-dress/web/2red_dress_img_0131-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/2red_dress_img_0131-2000.jpg', fw: 1333, alt: 'Splashing through the shallows in the red dress'},
      {thumb: 'images/red-dress/web/2red_dress_img_0137-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/2red_dress_img_0137-2000.jpg', fw: 1333, alt: 'Spreading the skirt of the red dress against a clear sky'},
      {thumb: 'images/red-dress/web/2red_dress_img_0147-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/2red_dress_img_0147-2000.jpg', fw: 1333, alt: 'Seated on beach rocks in a red dress and sunglasses'},
      {thumb: 'images/red-dress/web/2red_dress_img_0148-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/2red_dress_img_0148-2000.jpg', fw: 1333, alt: 'Seated on a rocky beach, red dress falling over the stones'},
      {thumb: 'images/red-dress/web/2red_dress_img_0174-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/2red_dress_img_0174-2000.jpg', fw: 1333, alt: 'Sitting on beach boulders in red, the shoreline behind'},
      {thumb: 'images/red-dress/web/2red_dress_img_0208-800.jpg', w: 800, h: 533, file: 'images/red-dress/web/2red_dress_img_0208-2000.jpg', fw: 2000, alt: 'Seated on sea rocks at sunset in the red dress'},
      {thumb: 'images/red-dress/web/2red_dress_img_0213-800.jpg', w: 800, h: 534, file: 'images/red-dress/web/2red_dress_img_0213-2000.jpg', fw: 2000, alt: 'Sitting on sea rocks in the red dress as a wave splashes at sunset'},
      {thumb: 'images/red-dress/web/2red_dress_img_0233-800.jpg', w: 800, h: 533, file: 'images/red-dress/web/2red_dress_img_0233-2000.jpg', fw: 2000, alt: 'Red dress on the rocks at golden hour, sea behind'},
      {thumb: 'images/red-dress/web/3red_dress_mg_0469-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/3red_dress_mg_0469-2000.jpg', fw: 1333, alt: 'Lying back on dark rocks in the red dress, hand over her face'},
      {thumb: 'images/red-dress/web/3red_dress_mg_0539-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/3red_dress_mg_0539-2000.jpg', fw: 1333, alt: 'Lying back on the rocks by the water, red dress flowing'},
      {thumb: 'images/red-dress/web/3red_dress_mg_0574-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/3red_dress_mg_0574-2000.jpg', fw: 1333, alt: 'Lying across sea rocks with the red dress flowing'},
      {thumb: 'images/red-dress/web/3red_dress_mg_0595-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/3red_dress_mg_0595-2000.jpg', fw: 1333, alt: 'Lying back against dark blue rocks in the red dress and black strappy heels'},
      {thumb: 'images/red-dress/web/3red_dress_mg_0668-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/3red_dress_mg_0668-2000.jpg', fw: 1333, alt: 'Lying back across the sea rocks in the red dress and black heels'},
      {thumb: 'images/red-dress/web/4red_dress_img_0260-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/4red_dress_img_0260-2000.jpg', fw: 1333, alt: 'Twirling the red dress in a garden, red platform heels'},
      {thumb: 'images/red-dress/web/4red_dress_img_0272-800.jpg', w: 529, h: 800, file: 'images/red-dress/web/4red_dress_img_0272-2000.jpg', fw: 1322, alt: 'Red dress swirling mid-spin against a garden backdrop'},
      {thumb: 'images/red-dress/web/4red_dress_img_0286-800.jpg', w: 537, h: 800, file: 'images/red-dress/web/4red_dress_img_0286-2000.jpg', fw: 1342, alt: 'Walking away, showing the open back of the red dress'},
      {thumb: 'images/red-dress/web/4red_dress_img_0306-800.jpg', w: 546, h: 800, file: 'images/red-dress/web/4red_dress_img_0306-2000.jpg', fw: 1365, alt: 'Looking back while holding the red skirt'},
      {thumb: 'images/red-dress/web/4red_dress_img_0417-800.jpg', w: 800, h: 534, file: 'images/red-dress/web/4red_dress_img_0417-2000.jpg', fw: 2000, alt: 'Seated on a pier in the red dress, lake behind'},
      {thumb: 'images/red-dress/web/4red_dress_img_0429-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/4red_dress_img_0429-2000.jpg', fw: 1333, alt: 'Reclining on a pier, head tilted back, red dress and heels'},
      {thumb: 'images/red-dress/web/4red_dress_img_0436-800.jpg', w: 533, h: 800, file: 'images/red-dress/web/4red_dress_img_0436-2000.jpg', fw: 1333, alt: 'Sitting on the dock with the red dress spread out'}
    ]
  },
  // Session prices (CAD), per hour. Shown everywhere as "from $299 / hour".
  // (launch/regular still work if you ever want a struck-through price: set LAUNCH_PRICES: true and add them)
  PRICES: {
    'fashion':        {from: 599, unit: 'hour'},
    'personal-brand': {from: 299, unit: 'hour'},
    'muse':           {from: 499, unit: 'hour'},
    'red-dress':      {from: 349, unit: 'hour'}
  },
  // Add-ons (CAD). prefix: 'from' / '+' / '' ; amount: null → "Quoted separately"
  ADDONS: {
    studio:        {prefix: '',     amount: null},
    makeup:        {prefix: '',     amount: null},
    hair:          {prefix: '',     amount: null},
    extraImage:    {prefix: 'from', amount: 10},
    extraHour:     {prefix: '',     amount: 200},
    extraLooks:    {prefix: '+',    amount: 250},
    colourGrading: {prefix: 'from', amount: 150},
    transport:     {prefix: 'from', amount: 50},
    usage:         {prefix: '',     amount: null}
  },
  DEPOSIT_PERCENT: 30,

  // Session data: the "Price & details" pop-up and the Add-ons list on each session page.
  // (The separate sessions.html page was removed 13 Dec 2026; `tab` and `wide` are no longer shown.)
  // id must match a key in PRICES. images: [card/tab image, pop-up image 1, pop-up image 2].
  // tab: photo for the category card on sessions.html — a wide photo so heads aren't cut — and its crop position.
  // location: where it happens. extras: what is NOT in the price (paid separately).
  // addons: which ADDONS keys are shown as extra cards under this session.
  SESSIONS: [
    {
      id: 'fashion', name: 'Fashion', page: 'fashion.html', duration: 'Per hour',
      location: 'On location, or in a studio (studio rental extra)',
      short: 'Lookbooks, campaigns and e-commerce imagery for designers and boutiques.',
      intro: ['Lookbooks, campaigns and e-commerce imagery for designers and boutiques — with colour true to the fabric.',
              '15+ years in retouching, 4+ in professional colour management: what your customers see is what they receive, so fewer items come back.'],
      idealFor: 'Designers, brands and boutiques launching a collection.',
      includes: ['Priced per hour — book the time your collection needs', 'Each look with at least 3 shots: full-length, portrait and detail', 'A short video for Reels', 'All the best images in high resolution, colour-accurate, in an online gallery', 'Usage rights for your website and social media'],
      extras: ['Studio rental', 'Models (I can help you find them)'],
      tab: {src: 'images/fashion/web/fashion_mg_0486-800.jpg', pos: '50% 78%'},
      wide: {src: 'images/fashion/web/fashion_mg_0477-2000.jpg', pos: '50% 25%'},  // big photo tile on sessions.html
      images: ['images/fashion/web/fashion_mg_0934_hero.jpg', 'images/fashion/web/5fashion_mg_0322-800.jpg', 'images/fashion/web/1fashion_mg_0329-800.jpg'],
      addons: ['studio', 'extraImage', 'usage', 'transport']
    },
    {
      id: 'personal-brand', name: 'Personal Brand', page: 'personal-brand.html', duration: 'Per hour',
      location: 'Outdoors or at your location — studio optional (extra)',
      short: '1 hour outdoors or at your location: 30 photos and 3 short videos.',
      intro: ['Portraits and content for experts, creators and small business owners who are the face of their brand — bloggers, chefs, beauty professionals and more.',
              'One hour outdoors or at your own location — your office, café, salon or kitchen. You get 30 ready photos and 3 short videos. Prefer a studio? It can be added for an extra fee.'],
      idealFor: 'Experts, creators and small business owners who are the face of their brand.',
      includes: ['1 hour, outdoors or at your location', '30 ready photos', '3 short videos', 'Guidance on posing, so you look natural and confident'],
      extras: ['Studio rental (if you prefer a studio)'],
      tab: {src: 'images/personal-brand/web/8hero_0670-800.jpg', pos: '50% 22%'},
      wide: {src: 'images/personal-brand/web/personal-brand_img_0052-2000.jpg', pos: '50% 20%'},  // big photo tile on sessions.html
      images: ['images/personal-brand/web/personal-brand_0670_hero.jpg', 'images/personal-brand/web/personal-brand_img_0744-800.jpg', 'images/personal-brand/web/2personal-brand_img_0716-800.jpg'],
      addons: ['studio', 'colourGrading', 'extraImage', 'transport']
    },
    {
      id: 'muse', name: 'Muse', page: 'muse.html', duration: 'Per hour',
      location: 'Private photo studio — rental included',
      short: 'Sensual, artistic portraits — a boudoir-inspired session made just for you.',
      intro: ['Sensual, artistic portraits — bold looks, unexpected styling, a boudoir-inspired session made just for you.',
              'Your images are yours. Nothing is shared publicly without your written permission.'],
      idealFor: 'Anyone who wants to feel bold and beautiful — just for themselves.',
      includes: ['Relaxed session, priced per hour', 'Private photo studio — rental included in the price', '20 best images, fully retouched, in a private online gallery', 'A glass of something sparkling (alcohol-free) to celebrate'],
      extras: ['Makeup', 'Hair styling'],
      tab: {src: 'images/muse/web/1muse_dpp_0084-800.jpg', pos: '50% 55%'},
      wide: {src: 'images/muse/web/4muse_dpp_0044-2000.jpg', pos: '50% 30%'},  // big photo tile on sessions.html
      images: ['images/muse/web/muse_0025_hero.jpg', 'images/muse/web/2muse_0082-800.jpg', 'images/muse/web/4muse_dpp_0044-800.jpg'],
      addons: ['makeup', 'hair', 'extraImage']
    },
    {
      id: 'red-dress', name: 'The Red Dress', page: 'red-dress.html', duration: 'Per hour', signature: true,
      location: 'Outdoors, or in a studio (studio rental extra)',
      short: 'One iconic dress. One signature session.',
      intro: ['A signature session built around one iconic red dress — styled for you and photographed like a scene from a film.',
              'The dress comes in sizes XS–XL and is washed and ironed after every session, so it is fresh and clean, just for you.'],
      idealFor: 'Anyone who wants one unforgettable, cinematic portrait session.',
      includes: ['Photo session, priced per hour', 'The red dress (XS–XL)', '20 high-quality, fully retouched images in a private online gallery'],
      extras: ['Studio rental', 'Makeup', 'Hair styling'],
      tab: {src: 'images/red-dress/web/1red_dress_img_0444-800.jpg', pos: '50% 18%'},
      wide: {src: 'images/red-dress/web/2red_dress_img_0213-2000.jpg', pos: '50% 50%'},  // big photo tile on sessions.html
      images: ['images/red-dress/web/2red_dress_img_0137-800.jpg', 'images/red-dress/web/1red_dress_img_0432-800.jpg', 'images/red-dress/web/2red_dress_img_0213-800.jpg'],
      addons: ['studio', 'makeup', 'hair', 'transport']
    }
  ],
  // Names + notes for the "Add-ons" list on each session page (amounts are in ADDONS above;
  // which add-ons a page shows = that session's `addons` in SESSIONS)
  ADDON_INFO: {
    studio:        {name: 'Studio rental', note: 'When the shoot is in a studio.'},
    makeup:        {name: 'Makeup', note: 'Professional makeup artist.'},
    hair:          {name: 'Hair styling', note: 'A special hairstyle, planned before the shoot.'},
    extraImage:    {name: 'Extra image', note: 'More favourites from your gallery, fully retouched.'},
    colourGrading: {name: 'Colour grading in your style', note: 'A signature colour look for all your images.'},
    transport:     {name: 'Transport', note: 'Within Metro Vancouver.'},
    usage:         {name: 'Print & advertising usage', note: 'Print, advertising or billboard rights.'}
  }
};

/* Expose for other scripts */
window.TEIANA_CONTENT = CONTENT;
