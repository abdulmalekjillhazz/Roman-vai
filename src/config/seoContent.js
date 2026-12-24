/**
 * Centralized, humanized SEO copy & service FAQs for Classical Decor ID (classicaldecorid.com).
 * Zero fixed prices — naturally encourages visitors to reach out for samples and tailored quotes.
 */

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://classicaldecorid.com';
export const OFFICIAL_EMAIL = 'contact@classicaldecorid.com';
export const OFFICIAL_PHONE = '+971 543 532 585';
export const OFFICIAL_WHATSAPP = '971543532585';

export const SHARED_SERVICE_FAQS = [
  {
    _id: 'faq-fallback-1',
    question: 'Should I choose SPC flooring or LVT flooring for my space in Dubai?',
    answer:
      'It depends on how the room is used. SPC (Stone Polymer Composite) has a rigid limestone core that stands up exceptionally well to humidity, heavy furniture, and busy hallways—making it a favorite for villas, kitchens, and offices. LVT (Luxury Vinyl Tile) feels slightly softer and quieter underfoot, so designers often pick it for bedrooms, hotel suites, boutiques, and lounge areas. If you tell us about your space, our team will happily recommend the right build for your project.',
    order: 1,
    isActive: true
  },
  {
    _id: 'faq-fallback-2',
    question: 'Can I see and feel the actual samples before deciding?',
    answer:
      'Of course—choosing flooring or wall finishes from a screen alone is never easy. We put together complimentary architectural sample boxes with real cut pieces of SPC flooring, LVT tiles, flexible stone, PU stone, and WPC fluted panels, along with technical sheets. Just message us on WhatsApp or email contact@classicaldecorid.com, and we can send samples straight to your office, site, or home anywhere in Dubai and the UAE.',
    order: 2,
    isActive: true
  },
  {
    _id: 'faq-fallback-3',
    question: 'How do I get a quotation, and why are prices not listed online?',
    answer:
      'Every project is a little different—the right finish, thickness, wear layer, total area, trims, and delivery location all affect what makes the most sense. Instead of showing generic numbers that might not fit your job, we prepare a clear, tailored quote directly for you. Send us your approximate square meters or floor plan on WhatsApp (+971 543 532 585) or at contact@classicaldecorid.com, and our trade desk will reply quickly with options suited to your budget.',
    order: 3,
    isActive: true
  },
  {
    _id: 'faq-fallback-4',
    question: 'How fast do you deliver across Dubai and the rest of the UAE?',
    answer:
      'For in-stock flooring and wall finishes, we typically dispatch within 24 to 48 hours across Dubai, Sharjah, and Ajman. Deliveries to Abu Dhabi, Ras Al Khaimah, Fujairah, and Umm Al Quwain generally take 2 to 3 business days. If you are working against a tight handover date, let us know early so we can coordinate the schedule with your site team.',
    order: 4,
    isActive: true
  },
  {
    _id: 'faq-fallback-5',
    question: 'Do you supply homeowners too, or only contractors and designers?',
    answer:
      'We work with both. Interior designers, fit-out contractors, and developers rely on us for project-scale supply and specification support, while homeowners renovating a single apartment or villa are just as welcome. There is no rigid minimum order on local in-stock items—reach out with whatever you are planning and we will guide you through it.',
    order: 5,
    isActive: true
  },
  {
    _id: 'faq-fallback-6',
    question: 'Are your flooring and wall materials suited to UAE humidity and heat?',
    answer:
      'Yes. Our SPC rigid core flooring is 100% waterproof and built to stay stable through humid weather and constant air-conditioning cycles without warping. Our LVT flooring carries commercial-grade wear protection and R10 slip resistance, and our WPC wall panels and PU stone cladding are engineered for low maintenance and indoor safety compliance. Ask us for the technical datasheet of any product you are specifying.',
    order: 6,
    isActive: true
  },
  {
    _id: 'faq-fallback-7',
    question: 'Do you also provide matching trims, skirting, underlay, and installation guidance?',
    answer:
      'Yes. To make installation straightforward for your contractor, we stock matching aluminum edge trims, stair nosing, skirting profiles, and structural adhesives designed to pair cleanly with our floors and wall panels. Share your layout or installer questions with our team and we will make sure nothing gets missed on site.',
    order: 7,
    isActive: true
  }
];

export const PRODUCT_SEO_CONTENT = {
  'spc-flooring': {
    metaTitle: 'SPC Flooring Dubai & UAE | Waterproof Rigid Core | Classical Decor ID',
    metaDescription:
      'Explore 100% waterproof SPC rigid core flooring in Dubai and across the UAE. Built-in IXPE backing, AC5 scratch resistance, and click-lock fit. Request free samples & a custom quote.',
    h1: 'SPC Rigid Core Flooring in Dubai, UAE',
    eyebrow: 'Waterproof Flooring · Straight Plank & Herringbone',
    lead:
      'Built for real life in the UAE—humid summers, sandy shoes, constant AC, and busy hallways. Our Stone Polymer Composite (SPC) planks combine natural wood-grain warmth with a rock-solid waterproof core that snaps cleanly into place.',
    sections: [
      {
        heading: 'Why SPC Flooring Works So Well in Dubai Homes & Workspaces',
        paragraphs: [
          'Traditional timber looks beautiful on day one, but Dubai’s coastal humidity and indoor-outdoor air-conditioning swings can cause wood to cup, swell, or gap over time. SPC rigid core flooring solves that headache quietly: its limestone-stabilized core barely reacts to temperature changes and shrugs off water completely.',
          'Whether you are refreshing a villa in Palm Jumeirah, finishing an apartment in Dubai Marina, or outfitting a busy office floor in Business Bay, SPC gives you the calm feel of oak or walnut without the delicate upkeep.'
        ]
      },
      {
        heading: 'Straight Plank, Herringbone & Thoughtful Finishes',
        paragraphs: [
          'We supply straight planks (1220 × 180 mm) for clean, open rooms as well as herringbone formats (600 × 100 mm) when you want a classic architectural statement. Each plank comes with a 1.5 mm IXPE acoustic backing already attached underneath, softening footsteps and reducing echo in high-ceiling rooms.',
          'Because photos only show part of the story, we always encourage designers and homeowners to check the grain and undertone under their own room lighting. Ask us for a complimentary sample box before you finalize your selection.'
        ]
      },
      {
        heading: 'Where Our Clients Use SPC Flooring',
        bullets: [
          'Residential villas, duplexes, and apartments—including kitchens and dining areas where spills happen.',
          'Corporate offices, executive boardrooms, and reception lobbies needing AC5 scratch resistance.',
          'Boutique hotels, serviced apartments, and retail showrooms with steady daily foot traffic.',
          'Fast renovations over flat existing tiles, thanks to the glue-free click-lock system.'
        ]
      }
    ],
    comparison: {
      heading: 'SPC vs LVT Flooring — Which Fits Your Project?',
      intro:
        'Not sure whether rigid core SPC or flexible LVT makes more sense for your floor plan? Here is an honest side-by-side look before you decide.',
      rows: [
        { feature: 'Core Construction', spc: 'Rigid limestone + virgin PVC core', lvt: 'Flexible multi-layer virgin PVC' },
        { feature: 'Underfoot Feel', spc: 'Firm, solid & highly stable', lvt: 'Slightly softer & warmer underfoot' },
        { feature: 'Best For', spc: 'Villas, kitchens, hallways & offices', lvt: 'Bedrooms, hotels, lounges & retail' },
        { feature: 'Thickness Range', spc: '5.0–6.5 mm incl. 1.5 mm IXPE', lvt: '2.5–4.0 mm heavy-duty wear layer' },
        { feature: 'Water Resistance', spc: '100% waterproof', lvt: 'Moisture & stain resistant' }
      ],
      relatedLink: {
        label: 'Explore LVT Luxury Vinyl Tile Flooring',
        href: '/product/lvt-flooring'
      }
    },
    ctaTitle: 'Planning an SPC flooring project? Let’s tailor it to your space.',
    ctaText:
      'Every floor needs a slightly different mix of thickness, finish, trims, and delivery timing—so rather than posting one-size-fits-all prices, we quote directly around your actual area and schedule. Share your rough square meters on WhatsApp or email us at contact@classicaldecorid.com for free samples and a straightforward quotation.',
    faqs: [
      {
        question: 'Is SPC flooring completely waterproof for Dubai kitchens and coastal homes?',
        answer:
          'Yes. The limestone-polymer core will not absorb water or swell from humidity, spills, or damp mopping, making it dependable for kitchens, living areas, and coastal villas.'
      },
      {
        question: 'Can SPC click-lock flooring be installed over existing floor tiles?',
        answer:
          'In most renovations, yes—as long as the existing tile floor is clean, dry, and level. Our team can walk your contractor through subfloor prep and expansion gaps before delivery.'
      },
      {
        question: 'How do I get the right SPC flooring quotation for my project?',
        answer:
          'Send us your approximate area (in sqm), preferred plank style (straight or herringbone), and delivery emirate via WhatsApp (+971 543 532 585) or contact@classicaldecorid.com. We will prepare a personalized quote along with sample options.'
      },
      {
        question: 'Do you offer matching skirting and transition trims with SPC planks?',
        answer:
          'Yes. We stock coordinating aluminum edge profiles, stair nosings, and skirting options so every doorway, staircase, and wall edge finishes cleanly.'
      },
      {
        question: 'How quickly can you deliver SPC flooring in Dubai and across the UAE?',
        answer:
          'In-stock finishes usually ship within 24 to 48 hours across Dubai, Sharjah, and Ajman, and within 2 to 3 business days to Abu Dhabi and the Northern Emirates.'
      }
    ]
  },

  'lvt-flooring': {
    metaTitle: 'LVT Flooring Dubai | Luxury Vinyl Tiles & Planks | Classical Decor ID',
    metaDescription:
      'Discover high-traffic LVT luxury vinyl tile flooring in Dubai & UAE. Stone, concrete, and wood finishes with R10 anti-slip safety. Request free samples & a custom quote.',
    h1: 'LVT Luxury Vinyl Tile Flooring in Dubai, UAE',
    eyebrow: 'Quiet Comfort · Stone, Concrete & Timber Finishes',
    lead:
      'When you want floors that look like honed stone, brushed concrete, or warm timber—while staying comfortable, quiet, and slip-resistant underfoot—Luxury Vinyl Tile (LVT) strikes a rare balance between design freedom and everyday practicality.',
    sections: [
      {
        heading: 'Designed for Comfort, Acoustics & Heavy Footfall',
        paragraphs: [
          'Our LVT flooring uses a multi-layer virgin PVC body topped with a ceramic bead wear shield and R10 anti-slip finish. In practice, that means less heel-click noise in corridors, fewer visible scuffs from everyday traffic, and a surface that feels noticeably warmer than porcelain tile when walking barefoot.',
          'Architects and hotel teams across Dubai turn to LVT when a room calls for calm acoustics, refined stone or wood aesthetics, and effortless day-to-day cleaning.'
        ]
      },
      {
        heading: 'Versatile Formats for Residential & Commercial Interiors',
        paragraphs: [
          'Available in square tile formats (600 × 600 mm) for polished stone and concrete layouts as well as plank dimensions (914 × 152 mm) for timber-effect floors, LVT gives you plenty of freedom to mix zones seamlessly across open-plan interiors.',
          'Because finish texture and tone shift under warm residential bulbs versus bright showroom spotlights, we are happy to drop off physical samples at your studio or site so you can compare them firsthand.'
        ]
      },
      {
        heading: 'Ideal Spaces for LVT Flooring',
        bullets: [
          'Bedrooms, dressing rooms, and family lounges where quiet underfoot comfort matters most.',
          'Boutique hotels, clinics, and hospitality suites seeking warm timber or slate aesthetics.',
          'Retail stores, galleries, and modern offices requiring R10 anti-slip commercial durability.',
          'Open-concept apartments combining stone-effect zones with wood-look accents.'
        ]
      }
    ],
    comparison: {
      heading: 'LVT vs SPC Flooring — Choosing the Right Build',
      intro:
        'Both options perform reliably in the UAE, so the right choice usually comes down to underfoot feel, subfloor condition, and room use.',
      rows: [
        { feature: 'Feel Underfoot', lvt: 'Softer, quieter & forgiving', spc: 'Firm, solid & rigid' },
        { feature: 'Format Options', lvt: '600×600 mm tiles & 914×152 mm planks', spc: '1220×180 mm planks & herringbone' },
        { feature: 'Slip Resistance', lvt: 'R10 anti-slip commercial shield', spc: 'Textured embossed wood grain' },
        { feature: 'Core Type', lvt: 'Multi-layer flexible virgin PVC', spc: 'Rigid limestone + virgin PVC core' },
        { feature: 'Ideal Setting', lvt: 'Hotels, retail, offices & bedrooms', spc: 'Villas, kitchens, corridors & busy spaces' }
      ],
      relatedLink: {
        label: 'Explore SPC Rigid Core Flooring',
        href: '/product/spc-flooring'
      }
    },
    ctaTitle: 'Looking for LVT samples or a custom project quote?',
    ctaText:
      'Rather than publishing flat prices that do not reflect your tile format, finish, or project quantity, we prepare clear quotes tailored directly to your requirements. Reach out on WhatsApp or email contact@classicaldecorid.com and our Dubai team will walk you through finishes, lead times, and complimentary samples.',
    faqs: [
      {
        question: 'Is LVT flooring durable enough for Dubai offices, hotels, and retail stores?',
        answer:
          'Yes. Our commercial LVT range features a ceramic bead protective shield, stain resistance, and R10 anti-slip rating built specifically for steady daily traffic.'
      },
      {
        question: 'How does LVT compare to real marble or porcelain tile?',
        answer:
          'LVT captures realistic stone, concrete, and wood textures while feeling warmer and quieter underfoot, absorbing less echo, and cutting down on breakage risk and long-term maintenance.'
      },
      {
        question: 'How do I check LVT pricing for my home or commercial space?',
        answer:
          'Share your room size or BOQ along with your preferred stone or timber look via WhatsApp (+971 543 532 585) or contact@classicaldecorid.com. We will reply with tailored pricing and sample availability.'
      },
      {
        question: 'Can I order physical LVT tile samples in Dubai?',
        answer:
          'Yes—we arrange complimentary sample boxes for designers, contractors, and active residential or commercial projects across Dubai and the UAE.'
      },
      {
        question: 'Do you supply matching trims and installation accessories for LVT?',
        answer:
          'Yes. Along with the tiles, we can supply compatible adhesives, edge trims, and skirting profiles so your installer gets everything coordinated from one place.'
      }
    ]
  }
};

export const CATEGORY_SEO_CONTENT = {
  'flooring-products': {
    name: 'Flooring Collections',
    metaTitle: 'SPC & LVT Flooring Suppliers in Dubai, UAE | Classical Decor ID',
    metaDescription:
      'Browse waterproof SPC rigid core flooring and commercial LVT luxury vinyl tiles in Dubai & UAE. Request free architectural sample boxes and custom project quotes.',
    h1: 'SPC & LVT Flooring in Dubai, UAE',
    intro:
      'Whether you need rigid waterproof SPC planks for a busy villa or quiet, R10 anti-slip LVT tiles for a hotel or office, our flooring range is curated for real UAE living. Compare the finishes below or talk to our team for free samples and tailored quotations.'
  },
  'wall-products': {
    name: 'Wall Panels & Stone Finishes',
    metaTitle: 'Architectural Wall Panels & Flexible Stone Dubai | Classical Decor ID',
    metaDescription:
      'Explore flexible stone veneers, PU stone wall panels, WPC fluted louvers, acoustic slat panels, and PVC marble sheets supplied across Dubai and the UAE.',
    h1: 'Wall Panels, Flexible Stone & Cladding in Dubai',
    intro:
      'Bring warmth, depth, and clean architectural texture to feature walls, curved columns, and facades. Reach out for complimentary cut samples and project-specific quotations.'
  },
  details: {
    name: 'Profiles, Trims & Fixing Materials',
    metaTitle: 'Aluminum Profiles & Installation Adhesives Dubai | Classical Decor ID',
    metaDescription:
      'Architectural aluminum profiles, edge trims, skirting transitions, and structural silicone adhesives for seamless flooring and wall panel installations in UAE.',
    h1: 'Architectural Profiles, Trims & Adhesives',
    intro:
      'The small finishing details make every installation look effortless. We stock matching aluminum profiles, trims, and bonding silicones engineered to pair with our flooring and wall collections.'
  }
};
