/* ============================================================
   SIRIKWA HOTEL — CENTRAL CONFIGURATION
   ============================================================
   This file is the SINGLE SOURCE OF TRUTH for hotel content,
   contact details, booking configuration, and integrations.

   TO DEPLOY:
   1. Replace EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, and
      EMAILJS_TEMPLATE_* with your EmailJS credentials.
      (https://dashboard.emailjs.com/admin)
   2. Verify HOTEL_INFO phone, email, address are correct.
   3. Replace placeholder images in index.html with official
      Sirikwa Hotel photography before going live.
   ============================================================ */

const SIRIKWA_CONFIG = {

  /* ---------- Hotel Identity ---------- */
  hotel: {
    name: 'Sirikwa Hotel',
    legalName: 'Sirikwa Hotel Ltd',
    tagline: 'Experience Timeless Hospitality in Eldoret',
    description: 'Luxury hotel in Eldoret, Kenya offering 4-star accommodation, fine dining at Sitatunga Restaurant, world-class conference facilities, weddings and events.',
    foundedYear: 1985,
    starRating: 4,
    googleRating: 4.2,
    reviewCount: 1247,
    website: 'https://www.sirikwahotel.com',
    domain: 'sirikwahotel.com',
  },

  /* ---------- Contact Information ---------- */
  contact: {
    phone: '+254728680000',
    phoneDisplay: '+254 728 680 000',
    phoneAlt: '+254700000000',
    reservationsEmail: 'reservations@sirikwahotel.com',
    infoEmail: 'info@sirikwahotel.com',
    eventsEmail: 'events@sirikwahotel.com',
    whatsapp: '254728680000',
    address: {
      street: 'Elgeyo Road',
      city: 'Eldoret',
      region: 'Uasin Gishu County',
      postalCode: '30100',
      country: 'Kenya',
      countryCode: 'KE',
      plusCode: 'G7CG+75 Eldoret',
      latitude: 0.5143,
      longitude: 35.2698,
    },
    hours: {
      frontDesk: '24/7',
      checkIn: '14:00',
      checkOut: '10:00',
      restaurant: '6:30 AM - 10:30 PM',
      bar: '11:00 AM - 11:00 PM',
    },
    socials: {
      facebook: 'https://facebook.com/sirikwahotel',
      instagram: 'https://instagram.com/sirikwahotel',
      twitter: 'https://twitter.com/sirikwahotel',
      linkedin: 'https://linkedin.com/company/sirikwahotel',
      youtube: 'https://youtube.com/@sirikwahotel',
    },
  },

  /* ---------- EmailJS Integration ----------
     Get these from https://dashboard.emailjs.com/admin
     EmailJS is free up to 200 emails/month. */
  emailjs: {
    publicKey: 'YOUR_EMAILJS_PUBLIC_KEY',
    serviceId: 'service_sirikwa',
    templates: {
      booking: 'template_booking',
      contact: 'template_contact',
      conference: 'template_conference',
      wedding: 'template_wedding',
      newsletter: 'template_newsletter',
    },
    enabled: false, // Set to true after configuring keys above
  },

  /* ---------- Booking Engine ---------- */
  booking: {
    currency: 'KES',
    currencySymbol: 'Ksh',
    minAdvanceDays: 1,
    maxStayNights: 30,
    maxGuests: 10,
    childAgeMax: 12,
    taxes: [
      { name: 'VAT (16%)', rate: 0.16, included: true },
      { name: 'Catering Levy (2%)', rate: 0.02, included: true },
      { name: 'Tourism Levy (1.5%)', rate: 0.015, included: false },
    ],
    cancellationPolicy: 'Free cancellation up to 48 hours before check-in. Cancellations within 48 hours incur a one-night charge.',
  },

  /* ---------- Rooms ---------- */
  rooms: [
    {
      id: 'standard',
      name: 'Standard Room',
      category: 'Standard',
      price: 20984,
      capacity: 2,
      size: 28,
      bed: 'Queen Bed',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
      description: 'A comfortable retreat with modern amenities, ideal for solo travellers and couples seeking restful comfort in the heart of Eldoret.',
      amenities: ['Free WiFi', 'Smart TV', 'Tea/Coffee', 'Air Conditioning', 'Daily Housekeeping', 'En-suite Bathroom'],
    },
    {
      id: 'deluxe',
      name: 'Deluxe Room',
      category: 'Deluxe',
      price: 28500,
      capacity: 2,
      size: 35,
      bed: 'King Bed',
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80',
      description: 'Spacious room with a private balcony overlooking the gardens, premium king bed, and a luxurious bathtub for ultimate relaxation.',
      amenities: ['Free WiFi', 'Smart TV', 'Private Balcony', 'Bathtub', 'Mini Fridge', 'Work Desk', 'Air Conditioning'],
    },
    {
      id: 'executive',
      name: 'Executive Suite',
      category: 'Executive',
      price: 42000,
      capacity: 3,
      size: 52,
      bed: 'King Bed + Lounge',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
      description: 'A refined suite with separate living area, perfect for business executives who need both workspace and comfort during their Eldoret stay.',
      amenities: ['Free WiFi', 'Living Area', 'Work Desk', 'Minibar', 'Espresso Machine', 'Bathrobe & Slippers', 'Lounge Access'],
    },
    {
      id: 'family',
      name: 'Family Suite',
      category: 'Family',
      price: 55000,
      capacity: 4,
      size: 68,
      bed: '2 Bedrooms',
      image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80',
      description: 'Two connected bedrooms with a shared living area and kitchenette — designed for families seeking space, comfort, and togetherness.',
      amenities: ['Free WiFi', '2 Bedrooms', 'Kitchenette', '2 Bathrooms', 'Kids Area', 'Smart TVs', 'Family Bathroom'],
    },
    {
      id: 'presidential',
      name: 'Presidential Suite',
      category: 'Presidential',
      price: 95000,
      capacity: 4,
      size: 120,
      bed: 'Master + Guest Bedroom',
      image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80',
      description: 'The pinnacle of luxury at Sirikwa Hotel — a 120 m² suite with private dining, jacuzzi, butler service, and panoramic views of Eldoret.',
      amenities: ['Free WiFi', 'Butler Service', 'Private Jacuzzi', 'Private Dining', 'Master + Guest Bedroom', 'Walk-in Closet', 'Premium Bar', 'City View'],
    },
  ],

  /* ---------- Conference Venues ---------- */
  venues: [
    {
      id: 'boardroom',
      name: 'Sirikwa Boardroom',
      type: 'Boardroom',
      capacity: 20,
      image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=700&q=80',
      features: ['4K Projector', 'High-speed WiFi', 'Video Conferencing', 'Sound System'],
      layout: 'Boardroom',
    },
    {
      id: 'rift-valley',
      name: 'Rift Valley Hall',
      type: 'Conference Hall',
      capacity: 300,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&q=80',
      features: ['Premium Audio System', 'Stage & Lighting', 'Catering Available', 'Live Streaming'],
      layout: 'Theatre / Classroom / Banquet',
    },
    {
      id: 'elgeyo',
      name: 'Elgeyo Seminar Room',
      type: 'Seminar Room',
      capacity: 80,
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=700&q=80',
      features: ['Whiteboards & Flipcharts', 'Video Conferencing', 'Breakout Areas', 'Natural Light'],
      layout: 'U-shape / Classroom',
    },
    {
      id: 'kerio',
      name: 'Kerio Training Suite',
      type: 'Training Room',
      capacity: 60,
      image: 'https://images.unsplash.com/photo-1559523161-0fc0d8b38a7a?w=700&q=80',
      features: ['Individual Workstations', 'Power at Every Seat', 'Smart Boards', 'High-speed WiFi'],
      layout: 'Classroom / Theatre',
    },
  ],

  /* ---------- Wedding & Event Packages ---------- */
  packages: [
    {
      id: 'garden-ceremony',
      name: 'Garden Ceremony',
      icon: 'ring',
      capacity: 150,
      features: ['Floral Arch & Aisle Décor', 'Champagne Toast', 'Photography Corner', 'Bridal Suite Access'],
    },
    {
      id: 'reception',
      name: 'Reception Package',
      icon: 'glass-cheers',
      capacity: 300,
      features: ['3-Course Plated Dinner', 'Live Band & DJ', 'Decorated Ballroom', 'Wedding Cake'],
    },
    {
      id: 'corporate-gala',
      name: 'Corporate Gala',
      icon: 'briefcase',
      capacity: 400,
      features: ['Custom Branding', 'AV & Stage Production', 'Themed Catering', 'Award Presentation Setup'],
    },
    {
      id: 'birthday',
      name: 'Birthday Celebrations',
      icon: 'birthday-cake',
      capacity: 100,
      features: ['Custom Cake', 'Themed Décor', 'Kids Entertainment', 'Photographer'],
    },
  ],

  /* ---------- Awards & Certifications ---------- */
  awards: [
    { year: '2024', title: 'Best Hotel in Eldoret', org: 'Kenya Hospitality Awards' },
    { year: '2023', title: 'Excellence in Conference Hospitality', org: 'North Rift Tourism Board' },
    { year: '2023', title: 'Top Wedding Venue — Rift Valley', org: 'Kenya Wedding Awards' },
    { year: '2022', title: 'Certificate of Excellence', org: 'TripAdvisor Travelers\' Choice' },
  ],

  certifications: [
    { name: 'Kenya Tourism Board Licensed', code: 'KTB/LIC/2018/04472' },
    { name: 'ISO 9001:2015 Quality Management', code: 'ISO-QMS-2021' },
    { name: 'HACCP Food Safety Certified', code: 'HACCP-FS-2023' },
    { name: 'Fire Safety Compliance Certificate', code: 'FSC-2024-1182' },
  ],

  /* ---------- Corporate Partnerships ---------- */
  partners: [
    'KTB',
    'Kenya Association of Hotelkeepers',
    'Uasin Gishu Tourism',
    'Eldoret Chamber of Commerce',
    'Skyward Express',
    'Eldoret Express',
  ],

  /* ---------- Safety & Hygiene ---------- */
  safety: [
    { icon: 'shield-alt', title: '24/7 Security', desc: 'Trained security personnel and CCTV surveillance across all premises.' },
    { icon: 'pump-soap', title: 'Enhanced Hygiene', desc: 'Hospital-grade sanitation in all rooms and public spaces.' },
    { icon: 'fire-extinguisher', title: 'Fire Safety', desc: 'Fully compliant fire suppression systems and emergency exits.' },
    { icon: 'briefcase-medical', title: 'First Aid Ready', desc: 'On-site first aid responders and partnership with Eldoret hospitals.' },
    { icon: 'smile', title: 'Guest Verification', desc: 'Secure check-in protocols protecting both guests and staff.' },
    { icon: 'wifi', title: 'Secure WiFi', desc: 'Encrypted guest network with private VLAN isolation.' },
  ],

  /* ---------- Navigation ---------- */
  nav: [
    { label: 'Home', href: '#home' },
    { label: 'Rooms & Suites', href: '#rooms' },
    { label: 'Dining', href: '#dining' },
    { label: 'Meetings', href: '#conferences' },
    { label: 'Weddings', href: '#weddings' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Awards', href: '#awards' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],

  /* ---------- Map ---------- */
  map: {
    embedUrl: 'https://www.google.com/maps?q=Sirikwa+Hotel+Eldoret&output=embed',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Sirikwa+Hotel+Eldoret',
  },

  /* ---------- Payment Gateways (for future integration) ----------
     These are placeholders. Activate when integrating payments. */
  payments: {
    pesapal: { enabled: false, env: 'demo' },
    mpesa: { enabled: false, paybill: '000000' },
    stripe: { enabled: false, publishableKey: '' },
  },

  /* ---------- CMS / API Hooks (for future integration) ---------- */
  integrations: {
    cms: null,           // e.g. 'strapi' | 'contentful' | 'wordpress'
    pms: null,           // Property Management System
    crm: null,           // e.g. 'hubspot' | 'salesforce'
    channelManager: null,
    analytics: {
      googleAnalyticsId: '',
      facebookPixelId: '',
    },
  },
};

// Expose globally
window.SIRIKWA_CONFIG = SIRIKWA_CONFIG;
