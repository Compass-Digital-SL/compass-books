/* ==========================================================================
   INK & MARGIN — fictional bookstore & stationery demo
   Vanilla JS: catalogue, filters, search, sort, product drawer, cart
   (localStorage), demo checkout, and GSAP/Lenis scroll storytelling.
   ========================================================================== */
(() => {
'use strict';

/* --------------------------------------------------------------------------
   1. DATA — edit products here.
   shelf: books | stationery | art | school | office
   Books have generated covers (cover: {c1,c2,c3,pattern,layout});
   stationery has a photo (img).
   -------------------------------------------------------------------------- */
const SHELVES = [
  { id: 'books', name: 'Books', note: 'Novels, essays, primers & picture books', subs: ['Fiction', 'Non-fiction', 'Academic', "Children's", 'Business & Self', 'Art & Design'] },
  { id: 'stationery', name: 'Stationery', note: 'Notebooks, journals, pens & paper', subs: ['Notebooks & Journals', 'Pens', 'Planners & Diaries', 'Paper & Letters', 'Gift Sets'] },
  { id: 'art', name: 'Art Supplies', note: 'Watercolour, brushes, sketchbooks', subs: ['Painting', 'Drawing'] },
  { id: 'school', name: 'School Essentials', note: 'Pencils, rulers, exercise books', subs: [] },
  { id: 'office', name: 'Office Supplies', note: 'Clips, organisers, desk order', subs: [] },
];

const COLLECTIONS = [
  { id: 'school', name: 'Back to School', img: 'assets/img/col-school.webp', colour: '#2B4C9A',
    intro: 'Sharpened, labelled and ready for the first bell — the essentials for a new term, plus two books that make homework feel lighter.' },
  { id: 'reading', name: 'The Reading Corner', img: 'assets/img/col-reading.webp', colour: '#7A1F2B',
    intro: 'For long evenings and short chapters. Our favourite novels, a book about walking, and a journal for the thoughts they leave behind.' },
  { id: 'studio', name: 'Creative Studio', img: 'assets/img/col-studio.webp', colour: '#C8902E',
    intro: 'Pigment, paper and permission to make a mess. Everything for a first sketchbook — or a fortieth.' },
  { id: 'essentials', name: 'Everyday Essentials', img: 'assets/img/col-essentials.webp', colour: '#1F4A3D',
    intro: 'The quiet workhorses of a good desk: a notebook that lies flat, pens that keep up, and somewhere to put them all.' },
  { id: 'gifts', name: 'Thoughtful Gifts', img: 'assets/img/col-gifts.webp', colour: '#C23B22',
    intro: 'Presents that get used, not shelved. Wrapped in kraft paper and tied with something you would keep.' },
];

const PRODUCTS = [
  /* ---------- BOOKS (fictional titles & authors) ---------- */
  { id: 'lantern-keeper', shelf: 'books', sub: 'Fiction', title: "The Lantern Keeper's Daughter", by: 'Amara Wells', price: 3450, badge: 'Bestseller', featured: true, collections: ['reading'],
    cover: { c1: '#7A1F2B', c2: '#C8902E', c3: '#F2EBDC', pattern: 'sun', layout: 'top' },
    desc: 'On an island where the lighthouse has been dark for forty years, a girl inherits a key, a logbook, and a promise her mother never explained. A slow-burning novel about light, inheritance and the stories families keep.',
    details: { Format: 'Paperback', Pages: '384', Genre: 'Literary fiction' } },
  { id: 'salt-small-hours', shelf: 'books', sub: 'Fiction', title: 'Salt and Small Hours', by: 'Ravi Senan', price: 2950, badge: 'New', featured: true, collections: ['reading'],
    cover: { c1: '#2B4C9A', c2: '#9FB6E0', c3: '#F2EBDC', pattern: 'waves', layout: 'big' },
    desc: 'Three night-shift workers in a coastal town, one long monsoon, and the small kindnesses that pass between strangers before dawn. Tender, funny and quietly devastating.',
    details: { Format: 'Hardback', Pages: '296', Genre: 'Contemporary fiction' } },
  { id: 'map-quiet-rooms', shelf: 'books', sub: 'Fiction', title: 'A Map of Quiet Rooms', by: 'Elise Marchetti', price: 3200, badge: 'Staff pick', featured: true, collections: ['reading'],
    cover: { c1: '#1F4A3D', c2: '#E6DAC2', c3: '#E6DAC2', pattern: 'arch', layout: 'framed' },
    desc: 'An architect returns to the house she grew up in to survey it for sale, and finds each room still holding a version of the family that lived there. A novel told floor by floor.',
    details: { Format: 'Paperback', Pages: '312', Genre: 'Literary fiction' } },
  { id: 'monsoon-archive', shelf: 'books', sub: 'Fiction', title: 'The Monsoon Archive', by: 'Dilan Ashcombe', price: 3600, badge: null, featured: false, collections: [],
    cover: { c1: '#3A2E4F', c2: '#7FA9A3', c3: '#F2EBDC', pattern: 'rain', layout: 'top' },
    desc: 'A misfiled box of letters sends a young archivist across three cities and two centuries in this inventive literary mystery.',
    details: { Format: 'Paperback', Pages: '348', Genre: 'Mystery' } },
  { id: 'shape-of-rivers', shelf: 'books', sub: 'Non-fiction', title: 'The Shape of Rivers', by: 'Tomas Achterberg', price: 4100, badge: 'New', featured: true, collections: [],
    cover: { c1: '#E6DAC2', c2: '#2B4C9A', c3: '#1A1B2E', pattern: 'contour', layout: 'big' },
    desc: 'Essays on water: how rivers carve valleys, cities and memories. Part natural history, part travelogue, with hand-drawn maps throughout.',
    details: { Format: 'Hardback', Pages: '272', Genre: 'Essays · Nature' } },
  { id: 'long-tables', shelf: 'books', sub: 'Non-fiction', title: 'Small Kitchens, Long Tables', by: 'Mira Okonjo', price: 3800, badge: null, featured: false, collections: ['gifts'],
    cover: { c1: '#C8902E', c2: '#7A1F2B', c3: '#1A1B2E', pattern: 'stripes', layout: 'top' },
    desc: 'A warm, generous book about cooking for more people than your kitchen was designed for — with stories, stretch-the-budget recipes and a guide to borrowing chairs.',
    details: { Format: 'Hardback', Pages: '240', Genre: 'Food writing' } },
  { id: 'notes-on-walking', shelf: 'books', sub: 'Non-fiction', title: 'Notes on Walking', by: 'Hal Brenner', price: 2650, badge: null, featured: false, collections: ['reading'],
    cover: { c1: '#F2EBDC', c2: '#1F4A3D', c3: '#1A1B2E', pattern: 'path', layout: 'framed' },
    desc: 'Short reflections gathered on long walks — on attention, slowness and the pleasure of going nowhere in particular.',
    details: { Format: 'Paperback', Pages: '176', Genre: 'Essays' } },
  { id: 'calculus-companion', shelf: 'books', sub: 'Academic', title: 'Foundations of Calculus: A Patient Companion', by: 'S. Valmont', price: 5900, badge: null, featured: false, collections: ['school'],
    cover: { c1: '#1A1B2E', c2: '#C8902E', c3: '#F2EBDC', pattern: 'grid', layout: 'top' },
    desc: 'A clear, step-by-step study companion that builds from limits to integrals with worked examples, margin hints and practice sets.',
    details: { Format: 'Paperback', Pages: '452', Level: 'Upper secondary / first year' } },
  { id: 'plain-grammar', shelf: 'books', sub: 'Academic', title: 'An Atlas of Plain Grammar', by: 'Ines Calder', price: 3300, badge: 'Staff pick', featured: false, collections: ['school'],
    cover: { c1: '#C23B22', c2: '#F2EBDC', c3: '#F2EBDC', pattern: 'blocks', layout: 'big' },
    desc: 'Grammar mapped like a country — every rule with a diagram, an example and a common mistake to avoid. For students, writers and the quietly curious.',
    details: { Format: 'Paperback', Pages: '224', Level: 'All levels' } },
  { id: 'ecology-illustrated', shelf: 'books', sub: 'Academic', title: 'Ecology, Illustrated', by: 'Kavi Ranadewa', price: 4750, badge: null, featured: false, collections: [],
    cover: { c1: '#1F4A3D', c2: '#A8C686', c3: '#F2EBDC', pattern: 'leaves', layout: 'top' },
    desc: 'An introductory textbook that explains ecosystems through clear illustration — food webs, cycles and habitats drawn rather than described.',
    details: { Format: 'Paperback', Pages: '312', Level: 'Introductory' } },
  { id: 'pip-paper-moon', shelf: 'books', sub: "Children's", title: 'Pip and the Paper Moon', by: 'Lottie Fern', price: 1850, badge: 'Bestseller', featured: true, collections: ['gifts'],
    cover: { c1: '#E7B8A8', c2: '#1A1B2E', c3: '#1A1B2E', pattern: 'moon', layout: 'center' },
    desc: 'When the moon goes missing, Pip folds a new one from paper — and learns that the night sky needs a little help sometimes. A picture book for ages 3–7.',
    details: { Format: 'Hardback picture book', Pages: '32', Ages: '3–7' } },
  { id: 'tall-giraffe', shelf: 'books', sub: "Children's", title: 'The Very Tall Giraffe Who Read', by: 'Ben Arlo', price: 1650, badge: null, featured: false, collections: [],
    cover: { c1: '#F2C14E', c2: '#7A1F2B', c3: '#1A1B2E', pattern: 'spots', layout: 'center' },
    desc: 'Gerald can reach the highest shelf in the library — but can he find the right book for every friend? A funny read-aloud about sharing stories.',
    details: { Format: 'Paperback picture book', Pages: '32', Ages: '4–8' } },
  { id: 'ten-brave-pencils', shelf: 'books', sub: "Children's", title: 'Ten Brave Pencils', by: 'Sora Mills', price: 1450, badge: 'New', featured: false, collections: ['school'],
    cover: { c1: '#2B4C9A', c2: '#F2C14E', c3: '#F2EBDC', pattern: 'pencils', layout: 'top' },
    desc: 'A counting book about ten pencils on their first day of school — and the one that is scared of being sharpened. Ages 3–6.',
    details: { Format: 'Board book', Pages: '24', Ages: '3–6' } },
  { id: 'patient-ledger', shelf: 'books', sub: 'Business & Self', title: 'The Patient Ledger', by: 'Arun Devakar', price: 3950, badge: null, featured: true, collections: [],
    cover: { c1: '#F2EBDC', c2: '#1A1B2E', c3: '#1A1B2E', pattern: 'ledger', layout: 'big' },
    desc: 'A practical book on building a small business slowly: honest bookkeeping, sensible growth and the long-term value of keeping promises.',
    details: { Format: 'Paperback', Pages: '256', Topic: 'Small business' } },
  { id: 'before-ink-dries', shelf: 'books', sub: 'Business & Self', title: 'Begin Before the Ink Dries', by: 'Nadia Holm', price: 2890, badge: 'Bestseller', featured: false, collections: [],
    cover: { c1: '#1A1B2E', c2: '#C23B22', c3: '#F2EBDC', pattern: 'splash', layout: 'top' },
    desc: 'Short chapters on starting things — projects, habits, apologies — before you feel ready. Encouraging without being loud about it.',
    details: { Format: 'Paperback', Pages: '208', Topic: 'Self-development' } },
  { id: 'quiet-hours', shelf: 'books', sub: 'Business & Self', title: 'Quiet Hours: Designing Deep Work', by: 'Leo Marsh', price: 3250, badge: null, featured: false, collections: ['essentials'],
    cover: { c1: '#9FB6E0', c2: '#1A1B2E', c3: '#1A1B2E', pattern: 'clock', layout: 'framed' },
    desc: 'How to shape a working day around focus: rituals, desk set-ups, and saying no to the right things.',
    details: { Format: 'Paperback', Pages: '232', Topic: 'Productivity' } },
  { id: 'colour-slowly', shelf: 'books', sub: 'Art & Design', title: 'Colour, Slowly', by: 'Yuki Arden', price: 6800, badge: 'Staff pick', featured: true, collections: ['studio'],
    cover: { c1: '#F2EBDC', c2: '#C23B22', c3: '#1A1B2E', pattern: 'swatches', layout: 'top' },
    desc: 'A large-format book of colour studies — how pigments mix, fade and sit beside each other — with exercises for painters and designers.',
    details: { Format: 'Hardback, large format', Pages: '208', Topic: 'Colour theory' } },
  { id: 'grids-graces', shelf: 'books', sub: 'Art & Design', title: 'Grids & Graces: A Typography Primer', by: 'Otto Varga', price: 5400, badge: null, featured: false, collections: [],
    cover: { c1: '#1A1B2E', c2: '#F2EBDC', c3: '#F2EBDC', pattern: 'grid', layout: 'big' },
    desc: 'An approachable primer on type and layout: measure, rhythm, hierarchy and the grids that hold a page together.',
    details: { Format: 'Paperback', Pages: '264', Topic: 'Typography' } },
  { id: 'light-small-places', shelf: 'books', sub: 'Art & Design', title: 'Light in Small Places', by: 'Mae Lindqvist', price: 7200, badge: 'New', featured: true, collections: ['gifts'],
    cover: { c1: '#2E2A26', c2: '#C8902E', c3: '#F2EBDC', pattern: 'window', layout: 'center' },
    desc: 'A photobook of windowsills, stairwells and corners caught at the moment the light arrives. Printed on heavy matte stock.',
    details: { Format: 'Hardback photobook', Pages: '144', Topic: 'Photography' } },
  { id: 'sketching-city', shelf: 'books', sub: 'Art & Design', title: 'Sketching the City', by: 'Paola Reyna', price: 4600, badge: null, featured: false, collections: ['studio'],
    cover: { c1: '#E6DAC2', c2: '#1A1B2E', c3: '#1A1B2E', pattern: 'skyline', layout: 'top' },
    desc: 'A field guide to urban sketching: quick perspective, loose lines and how to draw in public without feeling watched.',
    details: { Format: 'Flexi-bound', Pages: '160', Topic: 'Drawing' } },

  /* ---------- STATIONERY (fictional, unbranded products) ---------- */
  { id: 'dotgrid-notebook', shelf: 'stationery', sub: 'Notebooks & Journals', title: 'Margin Dot-Grid Notebook, A5', by: 'Ink & Margin Studio', price: 2450, badge: 'Bestseller', collections: ['essentials'], img: 'assets/img/p-dotgrid-notebook.webp',
    desc: 'A lay-flat A5 notebook with a 5 mm dot grid, numbered pages and a blank index. 100 gsm paper that takes fountain-pen ink with minimal show-through.',
    details: { Size: 'A5 (148 × 210 mm)', Pages: '192 numbered', Paper: '100 gsm, dot grid' } },
  { id: 'linen-journal', shelf: 'stationery', sub: 'Notebooks & Journals', title: 'Linen-Bound Journal', by: 'Ink & Margin Studio', price: 3200, badge: null, collections: ['reading'], img: 'assets/img/p-linen-journal.webp',
    desc: 'A cloth-covered journal with plain pages and a ribbon marker — for reading notes, commonplace quotes and whatever else is worth keeping.',
    details: { Size: 'B6', Pages: '160 plain', Cover: 'Linen cloth' } },
  { id: 'leather-journal', shelf: 'stationery', sub: 'Notebooks & Journals', title: 'Wrap Leather Journal', by: 'Ink & Margin Studio', price: 5600, badge: 'Staff pick', collections: ['gifts'], img: 'assets/img/p-leather-journal.webp',
    desc: 'A soft leather cover with a long wrap tie and a refillable insert. Ages beautifully with use.',
    details: { Size: 'A6', Insert: '96 pages, refillable', Cover: 'Leather wrap' } },
  { id: 'fountain-pen', shelf: 'stationery', sub: 'Pens', title: 'Everyday Fountain Pen', by: 'Ink & Margin Studio', price: 4200, badge: null, collections: ['gifts'], img: 'assets/img/p-fountain-pen.webp',
    desc: 'A balanced, medium-weight fountain pen with a fine steel nib. Takes standard cartridges or a converter. Two blue-black cartridges included.',
    details: { Nib: 'Fine, steel', Fill: 'Cartridge / converter', Includes: '2 cartridges' } },
  { id: 'gel-pens', shelf: 'stationery', sub: 'Pens', title: 'Colour Gel Pens, Set of 8', by: 'Ink & Margin Studio', price: 1650, badge: 'New', collections: ['essentials'], img: 'assets/img/p-gel-pens.webp',
    desc: 'Smooth 0.5 mm gel pens in eight colours for notes, journals and planners. Quick-drying ink.',
    details: { Tip: '0.5 mm', Colours: '8', Ink: 'Gel, quick-dry' } },
  { id: 'weekly-planner', shelf: 'stationery', sub: 'Planners & Diaries', title: 'Undated Weekly Planner', by: 'Ink & Margin Studio', price: 2900, badge: 'Bestseller', collections: ['essentials'], img: 'assets/img/p-weekly-planner.webp',
    desc: 'Undated week-to-view spreads, so you can start any Monday. Monthly overviews, habit trackers and lined notes at the back.',
    details: { Size: 'A5', Layout: 'Week-to-view, undated', Pages: '176' } },
  { id: 'desk-diary', shelf: 'stationery', sub: 'Planners & Diaries', title: 'Hardcover Desk Diary', by: 'Ink & Margin Studio', price: 3400, badge: null, collections: [], img: 'assets/img/p-desk-diary.webp',
    desc: 'A sturdy day-per-page diary with a cloth spine and a ribbon. Sits open on the desk all year.',
    details: { Size: 'A5', Layout: 'Day-per-page', Binding: 'Section-sewn' } },
  { id: 'letter-paper', shelf: 'stationery', sub: 'Paper & Letters', title: 'Letter Writing Set', by: 'Ink & Margin Studio', price: 1950, badge: null, collections: ['reading'], img: 'assets/img/p-letter-paper.webp',
    desc: 'Twenty sheets of laid writing paper and ten matching envelopes. For thank-you notes and letters that deserve a stamp.',
    details: { Contents: '20 sheets, 10 envelopes', Paper: '100 gsm laid', Size: 'A5 / C6' } },
  { id: 'washi-tape', shelf: 'stationery', sub: 'Paper & Letters', title: 'Washi Tape, Set of 6', by: 'Ink & Margin Studio', price: 1250, badge: 'New', collections: ['gifts'], img: 'assets/img/p-washi-tape.webp',
    desc: 'Six rolls of low-tack paper tape in muted patterns, for journals, labels and gift wrap. Tears cleanly by hand.',
    details: { Rolls: '6', Width: '15 mm', Length: '10 m each' } },
  { id: 'gift-set', shelf: 'stationery', sub: 'Gift Sets', title: 'The Writer’s Gift Box', by: 'Ink & Margin Studio', price: 6900, badge: 'Staff pick', collections: ['gifts'], img: 'assets/img/p-gift-set.webp',
    desc: 'A notebook, a pen and a set of bookmarks, wrapped in kraft paper and tied with twine. A ready-made present for someone who writes things down.',
    details: { Includes: 'Notebook, pen, 3 bookmarks', Wrap: 'Kraft paper & twine' } },

  { id: 'watercolour-set', shelf: 'art', sub: 'Painting', title: 'Studio Watercolour Pans, 24', by: 'Ink & Margin Studio', price: 5200, badge: 'Bestseller', collections: ['studio'], img: 'assets/img/p-watercolour-set.webp',
    desc: 'Twenty-four half pans in a metal palette tin, with a mixing lid. Bright, layerable colour for beginners and seasoned painters.',
    details: { Pans: '24 half pans', Case: 'Metal tin with mixing lid' } },
  { id: 'brush-set', shelf: 'art', sub: 'Painting', title: 'Round & Flat Brush Set', by: 'Ink & Margin Studio', price: 2800, badge: null, collections: ['studio'], img: 'assets/img/p-brush-set.webp',
    desc: 'Six synthetic brushes — three rounds, two flats and a liner — with a roll-up canvas case.',
    details: { Brushes: '6', Hair: 'Synthetic', Case: 'Canvas roll' } },
  { id: 'sketchbook', shelf: 'art', sub: 'Drawing', title: 'Heavyweight Sketchbook', by: 'Ink & Margin Studio', price: 2600, badge: 'New', collections: ['studio'], img: 'assets/img/p-sketchbook.webp',
    desc: 'Thick 160 gsm cartridge paper that handles pencil, ink and light washes. Stitched to open flat.',
    details: { Size: 'A4', Pages: '80', Paper: '160 gsm cartridge' } },
  { id: 'coloured-pencils', shelf: 'art', sub: 'Drawing', title: 'Coloured Pencils, Tin of 36', by: 'Ink & Margin Studio', price: 3900, badge: null, collections: ['school'], img: 'assets/img/p-coloured-pencils.webp',
    desc: 'Soft, blendable colour pencils in a reusable tin. Good for sketchbooks, colouring and classroom projects.',
    details: { Pencils: '36', Core: 'Soft wax', Case: 'Metal tin' } },
  { id: 'markers', shelf: 'art', sub: 'Drawing', title: 'Dual-Tip Markers, Set of 12', by: 'Ink & Margin Studio', price: 3100, badge: null, collections: ['studio'], img: 'assets/img/p-markers.webp',
    desc: 'Twelve markers with a brush tip and a fine tip — for lettering, illustration and colour-coding notes.',
    details: { Markers: '12', Tips: 'Brush + fine' } },

  { id: 'graphite-pencils', shelf: 'school', sub: null, title: 'Graphite Pencils, 2B–HB, 12', by: 'Ink & Margin Studio', price: 950, badge: 'Bestseller', collections: ['school'], img: 'assets/img/p-graphite-pencils.webp',
    desc: 'A dozen dependable graphite pencils in HB, B and 2B for writing, exams and sketching.',
    details: { Grades: 'HB, B, 2B', Count: '12' } },
  { id: 'school-kit', shelf: 'school', sub: null, title: 'Geometry & Pencil-Case Kit', by: 'Ink & Margin Studio', price: 1350, badge: null, collections: ['school'], img: 'assets/img/p-school-kit.webp',
    desc: 'Ruler, eraser, sharpener, compass, protractor and set squares — the full kit for maths class.',
    details: { Includes: 'Ruler, eraser, sharpener, compass, protractor, set squares' } },
  { id: 'exercise-books', shelf: 'school', sub: null, title: 'Ruled Exercise Books, Pack of 5', by: 'Ink & Margin Studio', price: 1150, badge: null, collections: ['school'], img: 'assets/img/p-exercise-books.webp',
    desc: 'Five stapled exercise books with 8 mm ruled pages and a margin — the dependable basics for every subject.',
    details: { Count: '5', Pages: '80 each', Ruling: '8 mm with margin' } },

  { id: 'desk-organiser', shelf: 'office', sub: null, title: 'Desk Organiser & Pen Pot', by: 'Ink & Margin Studio', price: 3600, badge: null, collections: ['essentials'], img: 'assets/img/p-desk-organiser.webp',
    desc: 'A simple organiser for pens, cards and the small things that drift across a desk. Keeps the surface clear for the work.',
    details: { Includes: 'Pen pot, tray', Finish: 'Matte' } },
  { id: 'binder-clips', shelf: 'office', sub: null, title: 'Binder Clips, Tin of 24', by: 'Ink & Margin Studio', price: 850, badge: null, collections: ['essentials'], img: 'assets/img/p-binder-clips.webp',
    desc: 'Twenty-four sturdy clips in mixed sizes, for drafts, receipts and loose pages.',
    details: { Count: '24', Sizes: 'Small, medium, large' } },
];

/* Desk hotspots (positions in % of the desk photo) — tuned to the image. */
let DESK_SPOTS = [
  { id: 'markers', x: 9, y: 37 },
  { id: 'school-kit', x: 37, y: 13 },
  { id: 'watercolour-set', x: 92, y: 22 },
  { id: 'binder-clips', x: 81, y: 47 },
];

const BADGE_CLASS = { 'New': 'badge--new', 'Bestseller': 'badge--best', 'Staff pick': 'badge--pick' };
const MAX_QTY = 10;
const STORE_KEY = 'inkmargin.bag.v1';
const SHIP = { standard: 450, express: 950 };

/* --------------------------------------------------------------------------
   2. HELPERS
   -------------------------------------------------------------------------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const money = n => 'LKR ' + Math.round(n).toLocaleString('en-US');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shelfName = id => (SHELVES.find(s => s.id === id) || {}).name || id;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const callNo = (p) => {
  const pre = { books: (p.sub || 'BK').slice(0, 3).toUpperCase(), stationery: 'STN', art: 'ART', school: 'SCH', office: 'OFF' }[p.shelf];
  return pre + '·' + String(PRODUCTS.indexOf(p) + 1).padStart(3, '0');
};

/* Generated, original book cover */
function coverHTML(p, size = '') {
  const c = p.cover;
  return `<div class="cover cover--${c.pattern} cover--${c.layout} ${size}" style="--c1:${c.c1};--c2:${c.c2};--c3:${c.c3}">
    <span class="cover__art" aria-hidden="true"></span>
    <span class="cover__title">${esc(p.title)}</span>
    <span class="cover__author">${esc(p.by)}</span>
  </div>`;
}
function mediaHTML(p, size = '') {
  if (p.cover) return coverHTML(p, size);
  return `<div class="photo ${size}"><img src="${p.img}" alt="${esc(p.title)}" width="900" height="1125" loading="lazy" decoding="async"></div>`;
}
const badgeHTML = p => p.badge ? `<span class="badge ${BADGE_CLASS[p.badge] || ''}">${esc(p.badge)}</span>` : '';

/* --------------------------------------------------------------------------
   3. CART (localStorage)
   -------------------------------------------------------------------------- */
const Cart = {
  items: {},
  load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      this.items = {};
      for (const [id, q] of Object.entries(raw)) if (byId[id] && q > 0) this.items[id] = Math.min(MAX_QTY, q | 0);
    } catch { this.items = {}; }
  },
  save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(this.items)); } catch { /* private mode */ } },
  add(id, qty = 1) {
    const now = this.items[id] || 0;
    const next = Math.min(MAX_QTY, now + qty);
    this.items[id] = next;
    this.save(); renderCart();
    return next - now;
  },
  set(id, qty) {
    if (qty <= 0) delete this.items[id]; else this.items[id] = Math.min(MAX_QTY, qty);
    this.save(); renderCart();
  },
  clear() { this.items = {}; this.save(); renderCart(); },
  count() { return Object.values(this.items).reduce((a, b) => a + b, 0); },
  subtotal() { return Object.entries(this.items).reduce((a, [id, q]) => a + byId[id].price * q, 0); },
};

/* --------------------------------------------------------------------------
   4. TOAST
   -------------------------------------------------------------------------- */
let toastTimer;
function toast(msg, withLink = true) {
  const t = $('[data-toast]');
  t.innerHTML = `<span>${msg}</span>${withLink ? '<button type="button" data-action="open-cart">View bag</button>' : ''}`;
  t.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-on'), 3200);
}
function addToBag(id, qty = 1, btn) {
  const p = byId[id];
  const added = Cart.add(id, qty);
  if (added <= 0) { toast(`You already have the maximum of ${MAX_QTY} of “${esc(p.title)}”.`); return; }
  toast(`Added ${added > 1 ? added + ' × ' : ''}“${esc(p.title)}” to your bag.`);
  if (btn) {
    btn.classList.add('is-added');
    const label = btn.querySelector('.add-label');
    if (label) { const old = label.textContent; label.textContent = 'Added ✓'; setTimeout(() => { label.textContent = old; btn.classList.remove('is-added'); }, 1400); }
  }
  const bag = $('.bag-btn');
  bag.classList.remove('bump'); void bag.offsetWidth; bag.classList.add('bump');
}

/* --------------------------------------------------------------------------
   5. RENDER: shelves list, featured, desk, collections
   -------------------------------------------------------------------------- */
function renderShelves() {
  const list = $('[data-shelf-list]');
  list.innerHTML = SHELVES.map((s, i) => {
    const n = PRODUCTS.filter(p => p.shelf === s.id).length;
    return `<li class="toc-row toc-row--${s.id}">
      <button type="button" data-open-shelf="${s.id}" aria-describedby="toc-${s.id}">
        <span class="toc-row__num">${String(i + 1).padStart(2, '0')}</span>
        <span class="toc-row__name">${s.name}</span>
        <span class="toc-row__note" id="toc-${s.id}">${s.note}</span>
        <span class="toc-row__leader" aria-hidden="true"></span>
        <span class="toc-row__count">${n} ${s.id === 'books' ? 'titles' : 'items'}</span>
      </button>
    </li>`;
  }).join('');
  const setActive = id => {
    $$('[data-shelf-art]').forEach(f => f.classList.toggle('is-active', f.dataset.shelfArt === id));
    $$('.toc-row').forEach(r => r.classList.toggle('is-active', r.classList.contains('toc-row--' + id)));
  };
  list.addEventListener('pointerover', e => { const b = e.target.closest('[data-open-shelf]'); if (b) setActive(b.dataset.openShelf); });
  list.addEventListener('focusin', e => { const b = e.target.closest('[data-open-shelf]'); if (b) setActive(b.dataset.openShelf); });
  setActive('books');
}

function renderFeatured() {
  const track = $('[data-featured]');
  track.innerHTML = PRODUCTS.filter(p => p.featured).map(p => `
    <li class="feature">
      <button type="button" class="feature__book" data-open-product="${p.id}" aria-label="View details: ${esc(p.title)}">
        <span class="book3d">${coverHTML(p, 'cover--lg')}<span class="book3d__pages" aria-hidden="true"></span></span>
      </button>
      <div class="feature__meta">
        <span class="call">${callNo(p)} · ${esc(p.sub)}</span>
        <h3 class="feature__title"><button type="button" data-open-product="${p.id}">${esc(p.title)}</button></h3>
        <p class="feature__by">${esc(p.by)}</p>
        <div class="feature__row">
          <span class="price">${money(p.price)}</span>
          ${badgeHTML(p)}
        </div>
        <button type="button" class="add-btn" data-add="${p.id}"><span class="add-label">Add to bag</span></button>
      </div>
    </li>`).join('');
}

function renderDesk() {
  const spots = $('[data-desk-spots]');
  const notes = $('[data-desk-notes]');
  spots.innerHTML = DESK_SPOTS.map((s, i) => {
    const p = byId[s.id];
    return `<button type="button" class="hotspot" style="left:${s.x}%;top:${s.y}%" data-open-product="${p.id}" aria-label="${i + 1}: ${esc(p.title)}, ${money(p.price)}"><span>${i + 1}</span></button>`;
  }).join('');
  notes.innerHTML = DESK_SPOTS.map((s, i) => {
    const p = byId[s.id];
    return `<li><span class="desk__n" aria-hidden="true">${i + 1}</span>
      <div><button type="button" class="desk__name" data-open-product="${p.id}">${esc(p.title)}</button>
      <span class="desk__price">${money(p.price)}</span></div>
      <button type="button" class="mini-add" data-add="${p.id}" aria-label="Add ${esc(p.title)} to bag">+</button></li>`;
  }).join('');
}

let activeList = 0;
function renderLists() {
  const tabs = $('[data-list-tabs]');
  tabs.innerHTML = COLLECTIONS.map((c, i) => `
    <button type="button" role="tab" id="tab-${c.id}" aria-controls="list-panel" aria-selected="${i === activeList}" tabindex="${i === activeList ? 0 : -1}" style="--tab:${c.colour}" data-tab="${i}">
      <span class="tab__num">${String(i + 1).padStart(2, '0')}</span>${c.name}
    </button>`).join('');
  const panel = $('[data-list-panel]');
  panel.id = 'list-panel';
  const draw = () => {
    const c = COLLECTIONS[activeList];
    const items = PRODUCTS.filter(p => p.collections && p.collections.includes(c.id));
    panel.setAttribute('aria-labelledby', 'tab-' + c.id);
    panel.style.setProperty('--tab', c.colour);
    panel.innerHTML = `
      <figure class="list-hero"><img src="${c.img}" alt="" width="1200" height="1500" loading="lazy"></figure>
      <div class="list-body">
        <span class="call">List ${String(activeList + 1).padStart(2, '0')} · ${items.length} items</span>
        <h3 class="list-title">${c.name}</h3>
        <p class="list-intro">${c.intro}</p>
        <ul class="list-items">
          ${items.slice(0, 4).map(p => `
          <li class="list-item">
            <button type="button" class="list-item__media" data-open-product="${p.id}" aria-label="View ${esc(p.title)}">${mediaHTML(p, 'is-sm')}</button>
            <div class="list-item__meta">
              <button type="button" class="list-item__title" data-open-product="${p.id}">${esc(p.title)}</button>
              <span class="price">${money(p.price)}</span>
            </div>
            <button type="button" class="mini-add" data-add="${p.id}" aria-label="Add ${esc(p.title)} to bag">+</button>
          </li>`).join('')}
        </ul>
        <button type="button" class="btn btn--ink" data-shop-collection="${c.id}">Shop all of “${c.name}” <span aria-hidden="true">→</span></button>
      </div>`;
    panel.classList.remove('is-in'); void panel.offsetWidth; panel.classList.add('is-in');
  };
  const select = (i, focus) => {
    activeList = (i + COLLECTIONS.length) % COLLECTIONS.length;
    $$('[role=tab]', tabs).forEach((t, j) => { t.setAttribute('aria-selected', j === activeList); t.tabIndex = j === activeList ? 0 : -1; });
    if (focus) $$('[role=tab]', tabs)[activeList].focus();
    draw();
  };
  tabs.addEventListener('click', e => { const t = e.target.closest('[data-tab]'); if (t) select(+t.dataset.tab); });
  tabs.addEventListener('keydown', e => {
    const k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowDown') { e.preventDefault(); select(activeList + 1, true); }
    else if (k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); select(activeList - 1, true); }
    else if (k === 'Home') { e.preventDefault(); select(0, true); }
    else if (k === 'End') { e.preventDefault(); select(COLLECTIONS.length - 1, true); }
  });
  draw();
}

/* --------------------------------------------------------------------------
   6. CATALOGUE: search, filters, sort, pagination
   -------------------------------------------------------------------------- */
const state = { q: '', shelf: 'all', sub: 'all', collection: null, sort: 'featured', limit: 12 };
const PAGE = 12;

function renderChips() {
  const shelfChips = $('[data-shelf-chips]');
  const all = [{ id: 'all', name: 'All' }, ...SHELVES];
  shelfChips.innerHTML = all.map(s => {
    const n = s.id === 'all' ? PRODUCTS.length : PRODUCTS.filter(p => p.shelf === s.id).length;
    return `<button type="button" class="chip" data-shelf="${s.id}" aria-pressed="${state.shelf === s.id}">${s.name} <span class="chip__n">${n}</span></button>`;
  }).join('');
  const subWrap = $('[data-sub-chips]');
  const shelf = SHELVES.find(s => s.id === state.shelf);
  if (shelf && shelf.subs.length) {
    subWrap.hidden = false;
    subWrap.innerHTML = ['all', ...shelf.subs].map(s => `<button type="button" class="chip chip--sub" data-sub="${esc(s)}" aria-pressed="${state.sub === s}">${s === 'all' ? 'All ' + shelf.name.toLowerCase() : esc(s)}</button>`).join('');
  } else { subWrap.hidden = true; subWrap.innerHTML = ''; }
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  let list = PRODUCTS.filter(p =>
    (state.shelf === 'all' || p.shelf === state.shelf) &&
    (state.sub === 'all' || p.sub === state.sub) &&
    (!state.collection || (p.collections || []).includes(state.collection)) &&
    (!q || (p.title + ' ' + p.by + ' ' + (p.sub || '') + ' ' + shelfName(p.shelf)).toLowerCase().includes(q))
  );
  const s = state.sort;
  if (s === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
  else if (s === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
  else if (s === 'name-asc') list = [...list].sort((a, b) => a.title.localeCompare(b.title));
  else if (s === 'name-desc') list = [...list].sort((a, b) => b.title.localeCompare(a.title));
  else {
    // Featured: alternate books and stationery so the shelf feels browsable
    const books = list.filter(p => p.cover), other = list.filter(p => !p.cover), mixed = [];
    while (books.length || other.length) { if (books.length) mixed.push(books.shift()); if (other.length) mixed.push(other.shift()); }
    list = mixed;
  }
  return list;
}

function cardHTML(p) {
  return `<li class="card card--${p.shelf}">
    <button type="button" class="card__media" data-open-product="${p.id}" aria-label="View details: ${esc(p.title)}">
      ${mediaHTML(p)}
      <span class="card__fold" aria-hidden="true"></span>
    </button>
    ${badgeHTML(p)}
    <div class="card__body">
      <span class="call">${shelfName(p.shelf)}${p.sub ? ' · ' + esc(p.sub) : ''}</span>
      <h3 class="card__title"><button type="button" data-open-product="${p.id}">${esc(p.title)}</button></h3>
      <p class="card__by">${esc(p.by)}</p>
      <div class="card__foot">
        <span class="price">${money(p.price)}</span>
        <button type="button" class="add-btn add-btn--sm" data-add="${p.id}" aria-label="Add ${esc(p.title)} to bag"><span class="add-label">Add</span></button>
      </div>
    </div>
  </li>`;
}

function renderCatalogue(animate = true) {
  const list = filtered();
  const grid = $('[data-grid]');
  const shown = list.slice(0, state.limit);
  grid.innerHTML = shown.map(cardHTML).join('');
  if (animate && !reduceMotion) { grid.classList.remove('is-fresh'); void grid.offsetWidth; grid.classList.add('is-fresh'); }
  $('[data-empty]').hidden = list.length > 0;
  const more = $('[data-action="show-more"]');
  more.hidden = list.length <= state.limit;
  more.textContent = `Show more (${list.length - shown.length} more)`;
  $('[data-results-count]').textContent = list.length
    ? `Showing ${shown.length} of ${list.length} ${list.length === 1 ? 'product' : 'products'}${state.q ? ` for “${state.q}”` : ''}`
    : 'No products found';
  // active filter pills
  const pills = [];
  if (state.collection) pills.push(`<button type="button" class="pill" data-clear="collection">List: ${COLLECTIONS.find(c => c.id === state.collection).name} <span aria-hidden="true">×</span><span class="visually-hidden">(remove filter)</span></button>`);
  if (state.q) pills.push(`<button type="button" class="pill" data-clear="q">“${esc(state.q)}” <span aria-hidden="true">×</span><span class="visually-hidden">(clear search)</span></button>`);
  if (state.shelf !== 'all' || state.sub !== 'all' || state.collection || state.q) pills.push(`<button type="button" class="pill pill--reset" data-action="reset-filters">Clear all</button>`);
  $('[data-active-filters]').innerHTML = pills.join('');
}

function update({ resetLimit = true } = {}) {
  if (resetLimit) state.limit = PAGE;
  renderChips(); renderCatalogue();
}

function goToCatalogue(focusSearch = false) {
  const target = $('#catalogue');
  scrollToEl(target);
  if (focusSearch) setTimeout(() => $('[data-search]').focus({ preventScroll: true }), reduceMotion ? 0 : 700);
}

function bindCatalogue() {
  const input = $('[data-search]');
  const clear = $('[data-search-clear]');
  let t;
  input.addEventListener('input', () => {
    clear.hidden = !input.value;
    clearTimeout(t);
    t = setTimeout(() => { state.q = input.value; update(); }, 160);
  });
  input.addEventListener('keydown', e => { if (e.key === 'Escape' && input.value) { e.preventDefault(); input.value = ''; clear.hidden = true; state.q = ''; update(); } });
  clear.addEventListener('click', () => { input.value = ''; clear.hidden = true; state.q = ''; update(); input.focus(); });
  $('[data-sort]').addEventListener('change', e => { state.sort = e.target.value; update({ resetLimit: false }); });
  $('[data-shelf-chips]').addEventListener('click', e => {
    const b = e.target.closest('[data-shelf]'); if (!b) return;
    state.shelf = b.dataset.shelf; state.sub = 'all'; update();
  });
  $('[data-sub-chips]').addEventListener('click', e => {
    const b = e.target.closest('[data-sub]'); if (!b) return;
    state.sub = b.dataset.sub; update();
  });
  $('[data-active-filters]').addEventListener('click', e => {
    const b = e.target.closest('[data-clear]'); if (!b) return;
    if (b.dataset.clear === 'collection') state.collection = null;
    if (b.dataset.clear === 'q') { state.q = ''; input.value = ''; clear.hidden = true; }
    update();
  });
}

function resetFilters() {
  Object.assign(state, { q: '', shelf: 'all', sub: 'all', collection: null });
  $('[data-search]').value = ''; $('[data-search-clear]').hidden = true;
  update();
}

/* --------------------------------------------------------------------------
   7. DIALOGS (native <dialog>: focus containment + Esc)
   -------------------------------------------------------------------------- */
let lastFocus = null;
function openDialog(id) {
  const d = document.getElementById(id);
  if (!d || d.open) return;
  if (!$$('dialog[open]').length) lastFocus = document.activeElement;
  $$('dialog[open]').forEach(o => closeDialog(o.id, false));
  d.showModal();
  document.documentElement.classList.add('has-dialog');
  if (window.__lenis) window.__lenis.stop();
  requestAnimationFrame(() => d.classList.add('is-open'));
}
function closeDialog(id, restore = true) {
  const d = document.getElementById(id);
  if (!d || !d.open) return;
  d.classList.remove('is-open');
  const done = () => {
    d.close();
    if (!$$('dialog[open]').length) {
      document.documentElement.classList.remove('has-dialog');
      if (window.__lenis) window.__lenis.start();
      if (restore && lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
    }
  };
  if (reduceMotion || !restore) done(); else setTimeout(done, 260);
}
function bindDialogs() {
  $$('dialog').forEach(d => {
    d.addEventListener('cancel', e => { e.preventDefault(); closeDialog(d.id); });
    d.addEventListener('click', e => {
      if (e.target === d) closeDialog(d.id); // backdrop click
      if (e.target.closest('[data-close]')) closeDialog(d.id);
    });
  });
}

/* Product drawer */
function openProduct(id) {
  const p = byId[id]; if (!p) return;
  const related = PRODUCTS.filter(r => r.id !== p.id && (r.sub === p.sub || r.shelf === p.shelf)).slice(0, 3);
  const body = $('[data-product-body]');
  body.innerHTML = `
    <div class="drawer__head">
      <span class="call">${callNo(p)} · ${shelfName(p.shelf)}</span>
      <button class="close-btn" type="button" data-close aria-label="Close product details">×</button>
    </div>
    <div class="pd">
      <div class="pd__media">${mediaHTML(p, 'is-lg')}</div>
      <div class="pd__info">
        ${badgeHTML(p)}
        <h2 class="pd__title" id="pd-title">${esc(p.title)}</h2>
        <p class="pd__by">${p.cover ? 'by ' + esc(p.by) : esc(p.by)}</p>
        <p class="pd__price">${money(p.price)}</p>
        <p class="pd__desc">${esc(p.desc)}</p>
        <dl class="pd__details">
          ${Object.entries(p.details || {}).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
          <div><dt>Shelf</dt><dd>${shelfName(p.shelf)}${p.sub ? ' · ' + esc(p.sub) : ''}</dd></div>
        </dl>
        <div class="pd__buy">
          <div class="qty" role="group" aria-label="Quantity">
            <button type="button" data-pd-qty="-1" aria-label="Decrease quantity">−</button>
            <output data-pd-qty-val aria-live="polite">1</output>
            <button type="button" data-pd-qty="1" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="btn btn--ink pd__add" data-pd-add="${p.id}"><span class="add-label">Add to bag · ${money(p.price)}</span></button>
        </div>
        <p class="pd__fine">${p.cover ? 'Fictional title and author, with an original cover designed for this demo. No ISBN or publisher.' : 'Fictional, unbranded product shown with an illustrative photograph.'} Sample price; not a stock guarantee.</p>
      </div>
    </div>
    ${related.length ? `<div class="pd__related">
      <h3 class="call">You might also like</h3>
      <ul>${related.map(r => `<li><button type="button" data-open-product="${r.id}">${mediaHTML(r, 'is-xs')}<span><strong>${esc(r.title)}</strong><em>${money(r.price)}</em></span></button></li>`).join('')}</ul>
    </div>` : ''}`;
  let qty = 1;
  const out = $('[data-pd-qty-val]', body);
  const addBtn = $('[data-pd-add]', body);
  const sync = () => { out.textContent = qty; $('.add-label', addBtn).textContent = `Add to bag · ${money(p.price * qty)}`; };
  body.onclick = e => {
    const q = e.target.closest('[data-pd-qty]');
    if (q) { qty = Math.max(1, Math.min(MAX_QTY, qty + +q.dataset.pdQty)); sync(); }
    if (e.target.closest('[data-pd-add]')) {
      addToBag(p.id, qty);
      $('.add-label', addBtn).textContent = 'Added to bag ✓';
      setTimeout(sync, 1400);
    }
  };
  const d = $('#product');
  if (d.open) { d.querySelector('.drawer__inner').scrollTop = 0; $('.close-btn', body).focus(); }
  else openDialog('product');
}

/* Cart drawer */
function renderCart() {
  const n = Cart.count();
  $$('[data-cart-count]').forEach(el => { el.textContent = n; el.classList.toggle('is-empty', n === 0); });
  $('.bag-btn').setAttribute('aria-label', `Open your bag, ${n} ${n === 1 ? 'item' : 'items'}`);
  const body = $('[data-cart-body]');
  const foot = $('[data-cart-foot]');
  const entries = Object.entries(Cart.items);
  if (!entries.length) {
    body.innerHTML = `<div class="cart-empty">
      <p class="cart-empty__mark" aria-hidden="true">&amp;</p>
      <p class="cart-empty__title">Your bag is empty.</p>
      <p>Nothing here yet — the shelves are waiting.</p>
      <a class="btn btn--line" href="#catalogue" data-scroll data-close-after>Browse the catalogue</a>
    </div>`;
    foot.hidden = true;
  } else {
    body.innerHTML = `<ul class="cart-list">${entries.map(([id, q]) => {
      const p = byId[id];
      return `<li class="cart-line" data-line="${id}">
        <button type="button" class="cart-line__media" data-open-product="${id}" aria-label="View ${esc(p.title)}">${mediaHTML(p, 'is-xs')}</button>
        <div class="cart-line__info">
          <span class="cart-line__title">${esc(p.title)}</span>
          <span class="cart-line__meta">${money(p.price)} each</span>
          <div class="qty qty--sm" role="group" aria-label="Quantity for ${esc(p.title)}">
            <button type="button" data-qty="-1" aria-label="Decrease quantity of ${esc(p.title)}">−</button>
            <output aria-live="polite">${q}</output>
            <button type="button" data-qty="1" aria-label="Increase quantity of ${esc(p.title)}" ${q >= MAX_QTY ? 'disabled' : ''}>+</button>
          </div>
        </div>
        <div class="cart-line__end">
          <span class="cart-line__total">${money(p.price * q)}</span>
          <button type="button" class="link-btn" data-remove aria-label="Remove ${esc(p.title)} from bag">Remove</button>
        </div>
      </li>`;
    }).join('')}</ul>`;
    foot.hidden = false;
    $('[data-subtotal]').textContent = money(Cart.subtotal());
  }
  const d = new Date();
  $('[data-stamp]').textContent = `Receipt · ${d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}`;
}
function bindCart() {
  $('[data-cart-body]').addEventListener('click', e => {
    const line = e.target.closest('[data-line]'); if (!line) return;
    const id = line.dataset.line;
    const q = e.target.closest('[data-qty]');
    if (q) {
      const next = (Cart.items[id] || 0) + +q.dataset.qty;
      const idx = $$('[data-line]').indexOf(line);
      Cart.set(id, next);
      // keep focus on the same control after re-render
      const again = $(`[data-line="${id}"] [data-qty="${q.dataset.qty}"]`);
      if (again && !again.disabled) again.focus();
      else if (!again) { const lines = $$('[data-line]'); (lines[idx] || lines[idx - 1])?.querySelector('[data-qty]')?.focus() || $('#cart .close-btn').focus(); }
      else $(`[data-line="${id}"] [data-qty="-1"]`).focus();
    }
    if (e.target.closest('[data-remove]')) {
      const title = byId[id].title;
      const idx = $$('[data-line]').indexOf(line);
      Cart.set(id, 0);
      const lines = $$('[data-line]');
      const nextFocus = (lines[idx] || lines[idx - 1])?.querySelector('[data-remove]');
      (nextFocus || $('#cart .close-btn')).focus();
      toast(`Removed “${esc(title)}”.`, false);
    }
  });
}

/* Demo checkout */
const co = { step: 1 };
function showStep(n) {
  co.step = n;
  const form = $('[data-checkout-form]');
  $$('.co-step', form).forEach(s => { s.hidden = +s.dataset.step !== n; });
  $$('[data-step-dot]').forEach(d => {
    const k = +d.dataset.stepDot;
    d.classList.toggle('is-current', k === n);
    d.classList.toggle('is-done', k < n);
    if (k === n) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
  });
  $('[data-co-back]').hidden = n === 1 || n === 4;
  $('[data-co-actions]').hidden = n === 4;
  $('.steps').hidden = n === 4;
  $('[data-co-next]').textContent = n === 3 ? 'Finish demo' : 'Continue';
  $('[data-form-error]').textContent = '';
  if (n === 3) renderReview();
  const first = n === 4 ? $('.co-done') : $(`.co-step[data-step="${n}"] input`, form);
  if (first) setTimeout(() => first.focus(), 30);
}
function renderReview() {
  const f = $('[data-checkout-form]');
  const ship = f.elements.ship.value;
  const sub = Cart.subtotal();
  $('[data-review]').innerHTML = `
    <ul class="review__lines">${Object.entries(Cart.items).map(([id, q]) => `<li><span>${q} × ${esc(byId[id].title)}</span><span>${money(byId[id].price * q)}</span></li>`).join('')}</ul>
    <dl class="totals">
      <div><dt>Subtotal</dt><dd>${money(sub)}</dd></div>
      <div><dt>Delivery (${ship}, sample rate)</dt><dd>${money(SHIP[ship])}</dd></div>
      <div class="totals__grand"><dt>Total</dt><dd>${money(sub + SHIP[ship])}</dd></div>
    </dl>
    <p class="review__to"><strong>Deliver to:</strong> ${esc(f.elements.name.value)}, ${esc(f.elements.address.value)}, ${esc(f.elements.city.value)}</p>
    <p class="demo-banner demo-banner--sm">Pressing <strong>Finish demo</strong> will not charge anything or place an order.</p>`;
}
function validateStep(n) {
  const step = $(`.co-step[data-step="${n}"]`);
  const bad = $$('input[required]', step).find(i => !i.value.trim() || (i.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value.trim())));
  $$('input', step).forEach(i => i.removeAttribute('aria-invalid'));
  if (bad) {
    bad.setAttribute('aria-invalid', 'true');
    const label = step.querySelector(`label[for="${bad.id}"]`).textContent.replace(/\(.*\)/, '').trim();
    $('[data-form-error]').textContent = bad.value.trim() ? `Please enter a valid ${label.toLowerCase()}.` : `Please fill in ${label.toLowerCase()}.`;
    bad.focus();
    return false;
  }
  return true;
}
function bindCheckout() {
  const form = $('[data-checkout-form]');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (co.step < 3) { if (validateStep(co.step)) showStep(co.step + 1); }
    else if (co.step === 3) { form.reset(); showStep(4); }
  });
  $('[data-co-back]').addEventListener('click', () => showStep(Math.max(1, co.step - 1)));
}
function startCheckout() {
  if (!Cart.count()) return;
  $('[data-checkout-form]').reset();
  showStep(1);
  openDialog('checkout');
}

/* --------------------------------------------------------------------------
   8. GLOBAL CLICK DELEGATION
   -------------------------------------------------------------------------- */
function scrollToEl(el) {
  if (!el) return;
  const offset = -($('.masthead').offsetHeight + 8);
  if (window.__lenis) window.__lenis.scrollTo(el, { offset, duration: 1.2 });
  else {
    const y = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
}
function bindGlobal() {
  document.addEventListener('click', e => {
    const t = e.target;
    const add = t.closest('[data-add]');
    if (add) { addToBag(add.dataset.add, 1, add); return; }
    const op = t.closest('[data-open-product]');
    if (op) { e.preventDefault(); openProduct(op.dataset.openProduct); return; }
    const shelf = t.closest('[data-open-shelf]');
    if (shelf) { Object.assign(state, { shelf: shelf.dataset.openShelf, sub: 'all', collection: null }); update(); goToCatalogue(); return; }
    const col = t.closest('[data-shop-collection]');
    if (col) { Object.assign(state, { shelf: 'all', sub: 'all', collection: col.dataset.shopCollection }); update(); goToCatalogue(); return; }
    const step = t.closest('[data-shelf-step]');
    if (step) { const v = $('[data-shelf-viewport]'); v.scrollBy({ left: +step.dataset.shelfStep * v.clientWidth * 0.7, behavior: reduceMotion ? 'auto' : 'smooth' }); return; }
    const a = t.closest('a[data-scroll]');
    if (a) {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const inDialog = a.closest('dialog');
        if (inDialog) { closeDialog(inDialog.id, false); }
        setTimeout(() => {
          scrollToEl(target);
          if (a.getAttribute('href') === '#catalogue') setTimeout(() => $('#cat-title').focus?.(), 50);
        }, inDialog ? 60 : 0);
      }
      return;
    }
    const act = t.closest('[data-action]');
    if (!act) return;
    switch (act.dataset.action) {
      case 'open-cart': openDialog('cart'); break;
      case 'open-menu': openDialog('menu'); break;
      case 'search': goToCatalogue(true); break;
      case 'checkout': closeDialog('cart', false); setTimeout(startCheckout, 30); break;
      case 'show-more': state.limit += PAGE; renderCatalogue(false); break;
      case 'reset-filters': resetFilters(); break;
      case 'clear-and-close': Cart.clear(); closeDialog('checkout'); toast('Your bag has been emptied.', false); break;
    }
  });
  // header shadow
  const head = $('.masthead');
  const onScroll = () => head.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  // "/" focuses search
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !e.target.closest('input, textarea, select') && !$$('dialog[open]').length) { e.preventDefault(); goToCatalogue(true); }
  });
}

/* --------------------------------------------------------------------------
   9. MOTION — GSAP + ScrollTrigger + Lenis (skipped for reduced motion)
   -------------------------------------------------------------------------- */
function initMotion() {
  const root = document.documentElement;
  if (reduceMotion || !window.gsap || !window.ScrollTrigger) { root.classList.add('no-motion'); return; }
  root.classList.add('has-motion');
  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Hero intro
  const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
  intro.from('.hero__title .line > span', { yPercent: 110, duration: 1.3, stagger: 0.12 })
       .from('.hero .kicker, .hero__lede, .hero__ctas, .hero__note', { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, '-=1')
       .from('.book-stage', { y: 80, rotateX: 18, opacity: 0, duration: 1.5 }, '-=1.2')
       .to('.book-cover', { rotateY: -24, duration: 1.4, ease: 'power3.inOut' }, '-=0.6');

  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    // The book opens as you scroll
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=110%', scrub: 0.8, pin: true, anticipatePin: 1 } });
    tl.to('.book-cover', { rotateY: -168, ease: 'none' }, 0)
      .fromTo('.book-page__img img', { scale: 1.18 }, { scale: 1, ease: 'none' }, 0)
      .to('.book-stage', { xPercent: 20, scale: .84, ease: 'none' }, 0)
      .to('.hero__copy', { y: -80, opacity: 0, ease: 'none', duration: .5 }, 0.1)
      .to('.hero__scroll', { opacity: 0, ease: 'none' }, 0);

    // Featured shelf: pinned horizontal travel
    const vp = document.querySelector('[data-shelf-viewport]');
    const track = document.querySelector('[data-featured]');
    vp.classList.add('is-pinned');
    const dist = () => Math.max(0, track.scrollWidth - vp.clientWidth + 48);
    gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '.newshelf', start: 'top top', end: () => '+=' + dist(), scrub: 0.6, pin: '.newshelf__pin', invalidateOnRefresh: true, anticipatePin: 1 },
    });
    return () => vp.classList.remove('is-pinned');
  });
  mm.add('(max-width: 899px)', () => {
    gsap.to('.book-cover', { rotateY: -105, scrollTrigger: { trigger: '.hero__book', start: 'top 70%', end: 'bottom 30%', scrub: 0.6 } });
  });

  // Parallax figures
  gsap.utils.toArray('[data-parallax]').forEach(el => {
    gsap.fromTo(el, { yPercent: -(+el.dataset.parallax) }, { yPercent: +el.dataset.parallax, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // Elegant entrances
  gsap.utils.toArray('[data-reveal], .chapter-title, .contents__lede, .desk__head p, .colophon__inner > *').forEach(el => {
    gsap.from(el, { y: 36, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  ScrollTrigger.batch('.toc-row', { start: 'top 90%', once: true, onEnter: els => gsap.from(els, { x: -30, opacity: 0, stagger: 0.07, duration: 0.9, ease: 'expo.out' }) });
  gsap.utils.toArray('.ink-mark').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top 80%', once: true, onEnter: () => el.classList.add('is-inked') }));

  // Desk: plate settles, hotspots pop in
  gsap.from('.desk__img img', { scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.desk__plate', start: 'top bottom', end: 'center center', scrub: true } });
  gsap.from('.hotspot', { scale: 0, opacity: 0, stagger: 0.12, duration: 0.7, ease: 'back.out(2)', scrollTrigger: { trigger: '.desk__plate', start: 'top 60%', once: true } });

  // Colophon image drift
  gsap.fromTo('.colophon__img img', { yPercent: -8, scale: 1.1 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.colophon', start: 'top bottom', end: 'bottom top', scrub: true } });

  // Refresh once images settle
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

/* --------------------------------------------------------------------------
   10. BOOT
   -------------------------------------------------------------------------- */
function boot() {
  Cart.load();
  renderShelves();
  renderFeatured();
  renderDesk();
  renderLists();
  renderChips();
  renderCatalogue(false);
  renderCart();
  bindCatalogue();
  bindDialogs();
  bindCart();
  bindCheckout();
  bindGlobal();
  $('#cat-title').tabIndex = -1;
  initMotion();
  // keep bag in sync across tabs
  window.addEventListener('storage', e => { if (e.key === STORE_KEY) { Cart.load(); renderCart(); } });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
