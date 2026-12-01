/* ELSHA bilingual switch (বাংলা / English)
   - Default language: Bangla. Choice is remembered in localStorage.
   - Works on every page: static text, placeholders, aria-labels, titles and
     text that other scripts add later (products, cart, alerts, ...).
   - Product names/descriptions that come from the database are shown as entered in Admin. */
(function () {
  'use strict';
  var KEY = 'elsha_lang';
  var D = {
    /* ---------- header / footer / common ---------- */
    'বাংলাদেশজুড়ে ডেলিভারি': 'Delivery all over Bangladesh',
    'প্রতিটি পণ্য যত্নে হাতে তৈরি': 'Every piece handmade with care',
    'হোম': 'Home', '⌂ হোম': '⌂ Home', '← হোম': '← Home',
    'শপ কালেকশন': 'Shop Collection', 'কালেকশন': 'Collection',
    'কাস্টম অর্ডার': 'Custom Order', '✂️ কাস্টম অর্ডার': '✂️ Custom Order',
    'প্রশিক্ষণ': 'Training', '🎓 প্রশিক্ষণ': '🎓 Training',
    'আমাদের গল্প': 'Our Story',
    '♡ পছন্দ': '♡ Wishlist', 'কার্ট': 'Cart', 'যোগাযোগ': 'Contact', 'যোগাযোগ করুন': 'Contact Us',
    'প্রধান নেভিগেশন': 'Main navigation', 'পছন্দের তালিকা খুলুন': 'Open wishlist', 'শপিং কার্ট খুলুন': 'Open shopping cart',
    'বন্ধ করুন': 'Close', 'বন্ধ': 'Close', 'বাতিল': 'Cancel',
    'হাতে তৈরি ক্রোশে পোশাক ও অ্যাক্সেসরিজ। আপনার পছন্দ অনুযায়ী কাস্টমাইজ করে বানানো।': 'Handmade crochet clothing & accessories, customised just the way you like.',
    'ELSHA — হাতে তৈরি ক্রোশে পোশাক, আপনার পছন্দ অনুযায়ী কাস্টমাইজ করে বানানো।': 'ELSHA — handmade crochet clothing, customised just the way you like.',
    'ELSHA হাতে তৈরি ক্রোশে পোশাকে দুই শিশু': 'Two children in ELSHA handmade crochet clothes',
    'রঙিন হাতে বোনা ক্রোশে নিটওয়্যার': 'Colourful hand-knitted crochet knitwear',
    /* ---------- home ---------- */
    'হাতে বোনা ক্রোশে পোশাক—আপনার পছন্দের রং, ডিজাইন ও মাপ অনুযায়ী যত্ন নিয়ে তৈরি।': 'Hand-crocheted clothing — made with care in your choice of colour, design and size.',
    'কালেকশন দেখুন': 'View Collection', 'অর্ডার করতে যোগাযোগ করুন': 'Contact Us to Order',
    'আমাদের সেকশন': 'Our Sections',
    'যেকোনো সেকশনে ক্লিক করুন — আলাদা পেজে সব পাবেন।': 'Click any section — you will find everything on its own page.',
    'বাচ্চাদের পোশাক': "Kids' Wear",
    'সোয়েটার, টুপি, জুতা, মাফলার ও আরও': 'Sweaters, caps, shoes, mufflers and more',
    'মেয়েদের ড্রেস ও কাস্টমাইজ কার্ডিগান': "Girls' dresses and custom cardigans",
    'হ্যান্ডমেড ব্যাগ, মাফলার, ক্লিপ, ঘর সাজানো': 'Handmade bags, mufflers, clips, home décor',
    'নতুন': 'New',
    'অনলাইন লাইভ ক্রোশে ক্লাস শিখুন, ফ্রি ও পেইড কোর্স — তারপর আমাদের সাথে কাজ করে আয় করুন।': 'Learn crochet in live online classes — free and paid courses — then earn by working with us.',
    'আপনার পছন্দের রং, ডিজাইন ও মাপে বানিয়ে দিই।': 'We make it in the colour, design and size you choose.',
    'নতুন যুক্ত হওয়া নির্বাচিত ELSHA পণ্য।': 'Newly added, hand-picked ELSHA products.',
    'শীঘ্রই আসছে ELSHA-র নির্বাচিত ডিজাইন।': 'Hand-picked ELSHA designs coming soon.',
    'এই মুহূর্তে কোনো নতুন পণ্য নেই। শীঘ্রই নতুন ডিজাইন যুক্ত হবে।': 'No new arrivals right now. New designs will be added soon.',
    'নতুন ডিজাইন শীঘ্রই আসছে। আপডেটের জন্য আমাদের সঙ্গে থাকুন।': 'New designs are coming soon. Stay tuned for updates.',
    'আপনার পছন্দের হাতে বোনা ডিজাইনটি খুঁজে নিন।': 'Find the hand-knitted design you love.',
    'পণ্য লোড হচ্ছে...': 'Loading products...', 'কালেকশন লোড হচ্ছে...': 'Loading collection...',
    'সাজান': 'Sort', 'জনপ্রিয় / নতুন': 'Popular / New', 'দাম: কম থেকে বেশি': 'Price: low to high',
    'দাম: বেশি থেকে কম': 'Price: high to low', 'নাম অনুযায়ী': 'By name',
    'পণ্যের নাম দিয়ে খুঁজুন...': 'Search by product name...', 'পণ্য খুঁজুন': 'Search products', 'পণ্য সাজান': 'Sort products', 'ক্যাটাগরি ফিল্টার': 'Category filter', 'পেইড কোর্স': 'Paid course',
    'সব পণ্য': 'All products', 'বাচ্চাদের সোয়েটার': "Kids' Sweaters", 'মেয়েদের ড্রেস': "Girls' Dresses", 'অ্যাক্সেসরিজ': 'Accessories',
    'ELSHA-র প্রতিটি পোশাক অর্ডার পাওয়ার পর আপনার জন্য আলাদাভাবে বানানো হয়। তাই রং, সাইজ ও ডিজাইন সবই আপনার পছন্দমতো।': 'Every ELSHA piece is made separately for you after your order — so colour, size and design are all as you like.',
    'এখনই অর্ডার করুন': 'Order Now', 'পছন্দ বেছে নিন': 'Choose your pick', 'কালেকশন থেকে ডিজাইন নির্বাচন করুন।': 'Select a design from the collection.',
    'রং ও মাপ জানান': 'Tell us colour & size', 'ফোনে আপনার পছন্দ ও সাইজ জানান।': 'Tell us your preference and size by phone.',
    'আমরা হাতে বানাই': 'We handmake it', 'যত্ন নিয়ে তৈরি করে সারা বাংলাদেশে পাঠাই।': 'We craft it with care and ship across Bangladesh.',
    'ELSHA বিশ্বাস করে, সুন্দর পোশাক শুধু ট্রেন্ড নয়—এটি যত্ন আর ভালোবাসার প্রকাশ। ছোটদের আরামদায়ক ক্রোশে পোশাক থেকে শুরু করে প্রতিটি হ্যান্ডমেড ডিজাইনে আমরা রাখি নিখুঁত বুনন।': 'ELSHA believes beautiful clothing is not just a trend — it is an expression of care and love. From comfy crochet wear for little ones to every handmade design, we put in flawless stitching.',
    'বাংলাদেশের সর্বত্র ডেলিভারি': 'Delivery anywhere in Bangladesh', 'আপনার পছন্দ অনুযায়ী কাস্টমাইজ': 'Customised to your taste', 'যত্নে তৈরি, ভালোবাসায় বাছাই': 'Made with care, picked with love',
    /* ---------- about ---------- */
    'হাতে তৈরি ক্রোশে, যত্নের প্রতিটি বুননে।': 'Handmade crochet, with care in every stitch.',
    'ELSHA বিশ্বাস করে, সুন্দর পোশাক শুধু ট্রেন্ড নয়—এটি যত্ন, সৃজনশীলতা আর ভালোবাসার প্রকাশ। প্রতিটি ক্রোশে পণ্য হাতে তৈরি হয় এবং আপনার পছন্দের রং, মাপ ও ডিজাইন অনুযায়ী কাস্টমাইজ করার সুযোগ থাকে।': 'ELSHA believes beautiful clothing is not just a trend — it is an expression of care, creativity and love. Every crochet piece is handmade and can be customised to your choice of colour, size and design.',
    'ELSHA-এর যাত্রা শুরু হয়েছিল একটি ছোট্ট স্বপ্ন নিয়ে—নিজের হাতে বোনা সুন্দর পোশাক ছোট-বড় সবার কাছে পৌঁছে দেওয়ার স্বপ্ন। বাচ্চাদের নরম ক্রোশে পোশাক থেকে শুরু করে মেয়েদের ড্রেস ও কার্ডিগান—প্রতিটি পণ্য আমরা বানাই যত্ন আর ভালোবাসা দিয়ে।': 'ELSHA began with a small dream — to bring beautiful, hand-crocheted clothing to people of all ages. From soft crochet outfits for children to dresses and cardigans for girls, we make every piece with care and love.',
    'আমাদের ভবিষ্যৎ পরিকল্পনা': 'Our Future Plans',
    'ELSHA শুধু একটি ব্র্যান্ড হয়ে থাকতে চায় না। আমরা এগিয়ে যেতে চাই সবাইকে সঙ্গে নিয়ে।': 'ELSHA does not want to be just a brand. We want to move forward together with everyone.',
    'কর্মসংস্থান': 'Employment',
    'হতদরিদ্র মানুষকে দক্ষ করে গড়ে তুলে তাদের জন্য কাজের সুযোগ তৈরি করব।': 'We will train people living in extreme poverty and create work opportunities for them.',
    'অনলাইনে ক্রোশে শেখার সুযোগ দেব, আর প্রশিক্ষণ শেষে আমাদের সঙ্গে কাজ করে আয়ের পথ খুলে দেব।': 'We will offer online crochet learning, and after training, a way to earn by working with us.',
    'দান': 'Charity',
    'আমাদের লাভের ১.৫% গরিব-দুঃখী মানুষের মাঝে দান করব।': 'We will donate 1.5% of our profit to people in need.',
    'ইমেইল': 'Email', 'ইমেইল পাঠান': 'Send an email',
    'ছবি, রিল ও নতুন ডিজাইন দেখুন।': 'See photos, reels and new designs.',
    'হাতে বোনার ভিডিও ও আপডেট দেখুন।': 'Watch crochet videos and updates.',
    'আমাদের লক্ষ্য হলো ছোটদের আরামদায়ক পোশাক ও সুন্দর হ্যান্ডমেড অ্যাক্সেসরিজকে আরও বেশি মানুষের কাছে পৌঁছে দেওয়া।': 'Our aim is to bring comfortable kids’ clothing and lovely handmade accessories to more people.',
    'আপনার পছন্দ অনুযায়ী রং ও মাপ বেছে নিন।': 'Choose the colour and size you like.', 'প্রতিটি পণ্যে যত্নশীল বুনন ও ফিনিশিং।': 'Careful stitching and finishing on every product.', 'বাংলাদেশজুড়ে ডেলিভারির ব্যবস্থা।': 'Delivery arranged all over Bangladesh.',
    'ELSHA-এর গল্প, হাতে তৈরি ক্রোশে পোশাক ও অ্যাক্সেসরিজ।': 'The ELSHA story — handmade crochet clothing and accessories.',
    /* ---------- custom order page ---------- */
    "প্রতিটি সেলাইয়ে ভালোবাসা": "Love in every stitch",
    "হাতে বোনা প্রতিটি পোশাক — আমাদের যত্ন আর ভালোবাসার গল্প।": "Every hand-crocheted piece — a story of our care and love.",
    "ELSHA হাতে তৈরি ক্রোশে পোশাকের ভিডিও": "Video of ELSHA handmade crochet clothing",
    "আপনার পছন্দ, আমাদের হাতে তৈরি ভালোবাসা!": "Your choice, our handmade love!",
    "আপনার স্বপ্নের ডিজাইনটি আমাদের জানান। পছন্দের যেকোনো রং, সাইজ, ডিজাইন কিংবা স্টাইল অনুযায়ী আমরা তৈরি করে দেব আপনার মনের মতো হ্যান্ডমেড পোশাক। আপনার কাছে যদি কোনো ডিজাইনের ছবি থাকে, সেটি আমাদের পাঠিয়ে দিন — আমরা সেই ছবির অনুপ্রেরণায় যতটা সম্ভব একই রকম করে তৈরি করার চেষ্টা করব। এমনকি আপনার পছন্দের ড্রেসেও আনতে পারবেন নিজের মতো পরিবর্তন ও কাস্টমাইজেশন।": "Tell us about your dream design. In any colour, size, design or style you like, we will make handmade clothing just the way you imagine it. If you have a photo of a design, send it to us — we will do our best to make it as close as possible, inspired by that photo. You can even bring your own changes and customisation to the dress you love.",
    "আপনার কল্পনা, আমাদের বুনন — প্রতিটি কাজ তৈরি হবে যত্ন আর ভালোবাসায়।": "Your imagination, our stitches — every piece made with care and love.",
    "যেকোনো ডিজাইন": "Any design",
    "যেকোনো সাইজ": "Any size",
    "যেকোনো রং": "Any colour",
    "যেকোনো স্টাইল": "Any style",
    "ছবি দেখে তৈরি": "Made from your photo",
    "ড্রেসে কাস্টমাইজেশন": "Dress customisation",
    "ডিজাইন বেছে নিন বা ছবি পাঠান": "Pick a design or send a photo",
    "কালেকশন থেকে বেছে নিন, অথবা নিজের পছন্দের ডিজাইনের ছবি WhatsApp-এ পাঠান।": "Choose from our collection, or send a photo of the design you like on WhatsApp.",
    "রং, সাইজ ও পরিবর্তন জানান": "Tell us colour, size & changes",
    "কোন রং, কোন মাপ এবং ড্রেসে কী কী পরিবর্তন চান — সব জানিয়ে দিন।": "Let us know the colour, the size and any changes you want in the dress.",
    "আমরা হাতে বানাই": "We make it by hand",
    "যত্ন নিয়ে হাতে তৈরি করে সারা বাংলাদেশে পাঠাই।": "Handmade with care and delivered all over Bangladesh.",
    "📲 কাস্টমাইজ করুন": "📲 Customise Now",
    "বিস্তারিত দেখুন →": "See details →",
    "কাস্টম অর্ডার — আপনার পছন্দে হাতে তৈরি | ELSHA": "Custom Order — Handmade Your Way | ELSHA",
    "যেকোনো রং, সাইজ, ডিজাইন বা স্টাইলে আপনার মনের মতো হ্যান্ডমেড ক্রোশে পোশাক বানিয়ে নিন। ছবি পাঠালে সেই অনুপ্রেরণায় তৈরি করে দিই।": "Get handmade crochet clothing in any colour, size, design or style. Send a photo and we will make it inspired by it.",
    /* ---------- product dialog / cart / wishlist ---------- */
    '♡ পছন্দে রাখুন': '♡ Save to Wishlist', 'কার্টে যোগ করুন': 'Add to Cart', 'এখনই অর্ডার': 'Order Now', 'সম্পূর্ণ বিস্তারিত': 'Full details',
    'কাস্টম অর্ডার বা যেকোনো প্রশ্নে আমাদের জানান।': 'Tell us about custom orders or any question.', 'কল করুন': 'Call',
    'আপনার শপিং কার্ট': 'Your Shopping Cart', 'পছন্দের পণ্যগুলো এখানে একসঙ্গে দেখতে পারবেন।': 'See your chosen products together here.',
    'সর্বমোট': 'Total', 'চেকআউট করুন': 'Checkout', 'আরও কেনাকাটা': 'Continue Shopping',
    'আপনার পছন্দের তালিকা': 'Your Wishlist', 'পরে দেখার জন্য রাখা পণ্যগুলো এখানে পাবেন।': 'Products saved for later are here.', 'কালেকশনে ফিরে যান': 'Back to Collection',
    'শপিং কার্ট': 'Shopping Cart', 'আপনার বেছে নেওয়া পণ্যগুলো একসঙ্গে দেখুন এবং অর্ডার সম্পন্ন করুন।': 'View your chosen products together and complete your order.',
    'ELSHA শপিং কার্টে আপনার নির্বাচিত পণ্য দেখুন।': 'See your selected products in the ELSHA shopping cart.',
    'পছন্দের তালিকা': 'Wishlist', 'পরে কেনার জন্য আপনার পছন্দের পণ্যগুলো এখানে রাখুন।': 'Keep the products you like here to buy later.', 'ELSHA পছন্দের তালিকায় সংরক্ষিত পণ্যগুলো দেখুন।': 'See products saved in your ELSHA wishlist.',
    /* ---------- checkout ---------- */
    'আপনার নাম *': 'Your name *', 'মোবাইল নম্বর *': 'Mobile number *', 'সম্পূর্ণ ডেলিভারি ঠিকানা *': 'Full delivery address *', 'পেমেন্ট পদ্ধতি নির্বাচন করুন *': 'Select payment method *',
    'মোবাইল ব্যাংকিং নম্বর ও পেমেন্ট নির্দেশনা WhatsApp-এ নিশ্চিত করা হবে।': 'The mobile banking number and payment instructions will be confirmed on WhatsApp.',
    'যে নম্বর থেকে টাকা পাঠাবেন': 'Number you will send money from', 'Transaction ID (পেমেন্ট করে থাকলে)': 'Transaction ID (if already paid)',
    'অর্ডার নিশ্চিত করতে WhatsApp-এ আপনার তথ্য ও নির্বাচিত পেমেন্ট পদ্ধতি পাঠানো হবে।': 'To confirm the order, your details and chosen payment method will be sent via WhatsApp.',
    'WhatsApp-এ অর্ডার নিশ্চিত করুন': 'Confirm Order on WhatsApp', 'সম্পূর্ণ নাম': 'Full name', 'গ্রাম/এলাকা, থানা, জেলা': 'Village/area, thana, district',
    'আপনার বিকাশ/নগদ/রকেট নম্বর': 'Your bKash/Nagad/Rocket number', 'ঐচ্ছিক — পেমেন্টের পর লিখুন': 'Optional — enter after payment',
    'ক্যাশ অন ডেলিভারি': 'Cash on Delivery',
    'গুরুত্বপূর্ণ অর্ডার নীতিমালা': 'Important order policy', 'ক্যাশ অন ডেলিভারি অর্ডারের আগে': 'Before a Cash on Delivery order',
    'পণ্য তৈরি ও ডেলিভারির সময়': 'Making & delivery time',
    'আমাদের প্রতিটি পণ্য যত্নসহকারে হাতে তৈরি করা হয়। অর্ডার নিশ্চিত হওয়ার পর পণ্য তৈরি ও ডেলিভারি সম্পন্ন করতে': 'Each of our products is carefully handmade. After the order is confirmed, making and delivery will take',
    'কমপক্ষে ১৪ দিন (২ সপ্তাহ)': 'at least 14 days (2 weeks)', 'সময় লাগবে।': '.',
    'ক্যাশ অন ডেলিভারিতে অগ্রিম পেমেন্ট': 'Advance payment for Cash on Delivery',
    'ক্যাশ অন ডেলিভারিতে অর্ডার নিশ্চিত করতে মোট অর্ডার মূল্যের': 'To confirm a Cash on Delivery order, you must pay',
    '৬০% অগ্রিম পরিশোধ': '60% in advance', 'করতে হবে। বাকি': 'of the total order value. The remaining',
    '৪০% পণ্য হাতে পাওয়ার সময়': '40% on receiving the product', 'পরিশোধ করবেন।': 'is paid at delivery.',
    'অনুগ্রহ করে শর্তগুলো ভালোভাবে পড়ে সম্মতি দিয়ে অর্ডার প্রক্রিয়া চালিয়ে যান।': 'Please read the terms carefully, agree, and continue your order.',
    'আমি ডেলিভারির সময়সীমা ও ৬০% অগ্রিম পেমেন্টের শর্ত পড়েছি এবং সম্মত আছি।': 'I have read and agree to the delivery time and the 60% advance payment terms.',
    'সম্মতি দিচ্ছি ও এগিয়ে যান': 'I Agree & Continue', 'সম্মত নই': 'I Do Not Agree',
    /* ---------- contact ---------- */
    'কাস্টম অর্ডার, পণ্যের তথ্য অথবা যেকোনো প্রশ্নে আমাদের সঙ্গে কথা বলুন।': 'Talk to us about custom orders, product details or any question.',
    'WhatsApp-এ মেসেজ দিন': 'Message us on WhatsApp', 'ঠিকানা': 'Address',
    'ELSHA-এর আপডেট ও নতুন কালেকশন দেখুন।': 'See ELSHA updates and new collections.', 'আপনার পছন্দের ডিজাইন, রং ও মাপ জানিয়ে কাস্টম অর্ডার করুন।': 'Tell us your design, colour and size to place a custom order.',
    'WhatsApp-এ অর্ডার করুন': 'Order on WhatsApp', 'আপনার পছন্দ ও সাইজ জানান।': 'Tell us your preference and size.', 'যত্ন নিয়ে তৈরি করে পাঠাই।': 'We make it with care and ship it.',
    'ELSHA-এর সঙ্গে যোগাযোগ করুন এবং কাস্টম ক্রোশে অর্ডার দিন।': 'Contact ELSHA and place a custom crochet order.',
    /* ---------- FAQ ---------- */
    'সাধারণ জিজ্ঞাসা': 'FAQ', 'অর্ডার, কাস্টমাইজেশন, পেমেন্ট ও ডেলিভারি সম্পর্কে প্রয়োজনীয় তথ্য।': 'Key information about orders, customisation, payment and delivery.',
    'কীভাবে অর্ডার করব?': 'How do I place an order?',
    'Shop পেজ থেকে পণ্য বেছে বিস্তারিত দেখুন, কার্টে যোগ করুন অথবা এখনই অর্ডার করুন। চেকআউট শেষে WhatsApp-এ অর্ডারের তথ্য পাঠানো হবে।': 'Pick a product on the Shop page, view details, add to cart or order now. After checkout, the order details are sent via WhatsApp.',
    'পণ্য কি কাস্টমাইজ করা যায়?': 'Can products be customised?', 'হ্যাঁ। উপলভ্য পণ্যের ক্ষেত্রে রং, সাইজ ও ডিজাইন সম্পর্কে জানতে WhatsApp-এ যোগাযোগ করুন।': 'Yes. For available products, contact us on WhatsApp to ask about colour, size and design.',
    'কোন কোন পেমেন্ট পদ্ধতি আছে?': 'Which payment methods are available?',
    'চেকআউটে bKash, Nagad, Rocket এবং Cash on Delivery নির্বাচন করা যায়। মোবাইল ব্যাংকিংয়ের পেমেন্ট নম্বর ও নির্দেশনা WhatsApp-এ নিশ্চিত করা হবে।': 'At checkout you can choose bKash, Nagad, Rocket or Cash on Delivery. Mobile banking payment numbers and instructions are confirmed on WhatsApp.',
    'ডেলিভারি কোথায় দেওয়া হয়?': 'Where do you deliver?', 'বাংলাদেশজুড়ে ডেলিভারির জন্য অর্ডার নেওয়া হয়। ডেলিভারির সময় ও চার্জ অর্ডার নিশ্চিত করার সময় জেনে নিন।': 'We take orders for delivery all over Bangladesh. Confirm delivery time and charge when confirming the order.',
    'অর্ডার বা পণ্য নিয়ে প্রশ্ন থাকলে কী করব?': 'What if I have a question about an order or product?', '+8801621125589 নম্বরে WhatsApp বা ফোনে যোগাযোগ করুন।': 'Contact us on WhatsApp or phone at +8801621125589.',
    'ELSHA অর্ডার, পেমেন্ট ও ডেলিভারি সংক্রান্ত সাধারণ প্রশ্নের উত্তর।': 'Answers to common ELSHA questions about orders, payment and delivery.',
    /* ---------- product page ---------- */
    'পণ্যের বিস্তারিত': 'Product Details', 'ELSHA-এর হাতে তৈরি পণ্য সম্পর্কে বিস্তারিত জানুন।': 'Learn more about this ELSHA handmade product.', 'পণ্যের তথ্য লোড হচ্ছে...': 'Loading product details...', 'সব পণ্য দেখুন': 'View all products',
    'ELSHA পণ্যের বিস্তারিত, মূল্য, স্টক এবং অর্ডার তথ্য।': 'ELSHA product details, price, stock and order information.',
    'পণ্যটি পাওয়া যায়নি। Shop পেজে ফিরে যান।': 'Product not found. Please go back to the Shop page.', 'পণ্য নির্বাচন করতে Shop পেজে যান।': 'Go to the Shop page to choose a product.',
    /* ---------- shop ---------- */
    'আপনার পছন্দের হাতে বোনা পোশাক ও অ্যাক্সেসরিজ খুঁজে নিন—প্রতিটি ডিজাইন তৈরি হয় যত্ন ও ভালোবাসায়।': 'Find your favourite hand-knitted clothing and accessories — every design is made with care and love.',
    'ELSHA-র নতুন সংযোজনগুলো এক নজরে দেখে নিন।': 'See ELSHA’s newest additions at a glance.', 'শিগগিরই আসছে ELSHA-র নতুন ডিজাইনগুলো।': 'New ELSHA designs are coming soon.',
    'ক্যাটাগরি বেছে নিয়ে আপনার পছন্দের ডিজাইনটি খুঁজুন।': 'Choose a category and find your favourite design.', 'ELSHA Shop: হাতে তৈরি ক্রোশে পোশাক ও অ্যাক্সেসরিজের সম্পূর্ণ কালেকশন।': 'ELSHA Shop: the full collection of handmade crochet clothing and accessories.',
    'অ্যাক্সেসরিজের সাব-ক্যাটাগরি': 'Accessories sub-categories',
    'সোয়েটার ও কার্ডিগান': 'Sweaters & Cardigans', 'টুপি': 'Caps', 'জুতা': 'Shoes', 'মাফলার': 'Mufflers', 'ড্রেস': 'Dresses', 'কাস্টমাইজ কার্ডিগান': 'Custom Cardigans', 'হ্যান্ডমেড ব্যাগ': 'Handmade Bags', 'ঘর সাজানো (ডেকোর)': 'Home Décor', 'হাতে তৈরি ELSHA পণ্য': 'Handmade ELSHA products', 'সব': 'All',
    /* ---------- product sample data & dynamic messages ---------- */
    'আইভরি রঙের নরম ক্রোশে কার্ডিগান, গায়ে হাতে বোনা নীল ও সাদা ফুলের নকশা।': 'Soft ivory crochet cardigan with hand-knitted blue and white floral motifs.',
    'হাতে বোনা ফুলের ডিটেইল': 'Hand-knitted floral detail', 'নরম ও আরামদায়ক সুতা': 'Soft and comfortable yarn', 'রং ও সাইজ কাস্টমাইজ করা যায়': 'Colour and size can be customised',
    'নীল, সাদা ও সরিষা রঙের মিশ্রণে তৈরি রঙিন ব্লক ডিজাইনের ক্রোশে কার্ডিগান।': 'Colour-block crochet cardigan in a mix of blue, white and mustard.',
    'তিন রঙের ব্লক ডিজাইন': 'Three-colour block design', 'প্রতিদিনের ব্যবহারের জন্য আরামদায়ক': 'Comfortable for everyday wear', 'পছন্দমতো রং ও মাপে বানানো হয়': 'Made in your choice of colour and size',
    'ক্রিম রঙের গ্র্যানি স্কয়ার কার্ডিগান ও ম্যাচিং ক্যাপের সেট।': 'Cream granny-square cardigan and matching cap set.', 'কার্ডিগান ও ক্যাপ একসাথে': 'Cardigan and cap together', 'ঐতিহ্যবাহী গ্র্যানি স্কয়ার প্যাটার্ন': 'Traditional granny-square pattern',
    'নীল রঙের হাতে বোনা ক্রোশে হুডি, পকেটে টেডি বিয়ারের ডিজাইন।': 'Blue hand-crocheted hoodie with a teddy bear pocket design.', 'টেডি বিয়ার পকেট': 'Teddy bear pocket', 'ছোটদের জন্য নরম ও আরামদায়ক': 'Soft and comfy for little ones', 'মাপ ও রং অর্ডার অনুযায়ী': 'Size and colour as per your order',
    'রঙিন গ্র্যানি স্কয়ার প্যাটার্নে বোনা ক্রোশে সোয়েটার—প্রতিটি আলাদা ও বিশেষ।': 'Crochet sweater in a colourful granny-square pattern — each one unique and special.', 'রঙিন গ্র্যানি স্কয়ার বুনন': 'Colourful granny-square stitching', 'প্রতিটি পিস আলাদাভাবে তৈরি': 'Each piece made individually', 'রঙের কম্বিনেশন আপনার পছন্দে': 'Colour combination as you like',
    'মাথার ক্লিপ': 'Hair Clips', 'বাচ্চাদের জুতা': "Kids' Shoes", 'হ্যান্ডব্যাগ': 'Handbags', 'অন্যান্য': 'Others', 'নাম নেই': 'No name',
    'অর্ডার অনুযায়ী তৈরি করা যাবে': 'Can be made to order', 'বিস্তারিত দেখুন': 'View details',
    'আপনার খোঁজের সঙ্গে মেলে এমন কোনো পণ্য পাওয়া যায়নি।': 'No products match your search.', 'এই মুহূর্তে কোনো পণ্য দেখানোর জন্য নেই।': 'There are no products to show right now.',
    '♥ পছন্দে রাখা হয়েছে': '♥ Saved to Wishlist', 'ছবি পাওয়া যায়নি': 'Image not available',
    'আপনার কার্ট এখনো খালি। পছন্দের পণ্য কার্টে যোগ করুন।': 'Your cart is still empty. Add your favourite products to the cart.', 'দাম WhatsApp-এ নিশ্চিত করুন': 'Confirm price on WhatsApp',
    'একটি কমান': 'Decrease by one', 'একটি বাড়ান': 'Increase by one', 'বাদ দিন': 'Remove', 'দাম নিশ্চিত করতে হবে': 'Price to be confirmed',
    'এখনো কোনো পণ্য পছন্দের তালিকায় যোগ করেননি।': 'You have not added any product to your wishlist yet.', 'সরান': 'Remove',
    'হাতে তৈরি ELSHA ক্রোশে পণ্য। কাস্টম রং ও মাপ জানতে WhatsApp-এ যোগাযোগ করুন।': 'Handmade ELSHA crochet product. Contact us on WhatsApp for custom colours and sizes.',
    'প্রস্তুত স্টক নেই; অর্ডার অনুযায়ী তৈরি করা যাবে': 'Not in ready stock; can be made to order',
    'পণ্য হাতে পাওয়ার পর ডেলিভারির সময় নগদ টাকা পরিশোধ করুন।': 'Pay cash on delivery when you receive the product.',
    'পেমেন্ট পদ্ধতি নির্বাচন করুন।': 'Please select a payment method.', 'অর্ডারের জন্য কোনো পণ্য পাওয়া যায়নি।': 'No product found for the order.',
    'সর্বশেষ পণ্যের তথ্য লোড করা যায়নি; প্রদর্শনী পণ্য দেখানো হচ্ছে।': 'Could not load the latest products; showing sample products.', 'আপনার কার্ট খালি।': 'Your cart is empty.',
    'ক্যাশ অন ডেলিভারিতে মোট অর্ডার মূল্যের ৬০% অগ্রিম এবং বাকি ৪০% পণ্য হাতে পাওয়ার সময় পরিশোধ করতে হবে।': 'For Cash on Delivery, 60% of the total order value is paid in advance and the remaining 40% on receiving the product.',
    'ক্যাশ অন ডেলিভারির শর্তে সম্মতি দিতে হবে।': 'You must agree to the Cash on Delivery terms.',
    'অগ্রিম পেমেন্টের ব্যবস্থা ELSHA-র সঙ্গে যোগাযোগ করে নিশ্চিত করুন।': 'Arrange the advance payment by contacting ELSHA.',
    /* ---------- training ---------- */
    'ELSHA প্রশিক্ষণ — ক্রোশে শিখুন, আয় করুন': 'ELSHA Training — Learn Crochet, Earn Income', 'ELSHA প্রশিক্ষণ কেন্দ্র': 'ELSHA Training Centre',
    'ঘরে বসে ক্রোশে শিখুন,': 'Learn crochet at home,', 'নিজের আয় নিজে করুন': 'earn your own income',
    'অনলাইন লাইভ ক্লাসে ক্রোশে (কুশিকাটা) শিখুন। দক্ষ হলে ELSHA-র অর্ডারের পণ্য বানিয়ে আয় করুন — সারা বাংলাদেশের যেকোনো জায়গা থেকে।': 'Learn crochet in live online classes. Once skilled, earn by making ELSHA order products — from anywhere in Bangladesh.',
    'কোর্স দেখুন': 'View Courses', 'আমাদের সাথে কাজ করুন': 'Work With Us', '🎥 Zoom / Google Meet লাইভ ক্লাস': '🎥 Zoom / Google Meet live classes', '🇧🇩 সারা দেশে': '🇧🇩 Nationwide', '🧶 ফ্রি ও পেইড কোর্স': '🧶 Free & paid courses', '💼 কাজের সুযোগ': '💼 Work opportunity',
    'আপনি কোনটি চান?': 'What would you like?', 'নিচের যেকোনো একটিতে ক্লিক করুন।': 'Click any one below.', '🎁 ফ্রি ক্লাস': '🎁 Free Class', 'শুরু করার জন্য একদম বিনামূল্যে।': 'Completely free to get started.', 'ফ্রি ক্লাস দেখুন →': 'See free classes →',
    '🎓 পেইড কোর্স': '🎓 Paid Course', 'পূর্ণাঙ্গ ট্রেনিং, লাইভ গাইডলাইন ও সহায়তা।': 'Full training, live guidance and support.', 'কোর্স দেখুন →': 'See courses →', '💼 কাজ ও আয়': '💼 Work & Income', 'প্রশিক্ষণ শেষে ELSHA-র অর্ডার বানিয়ে কমিশন আয়।': 'After training, earn commission making ELSHA orders.', 'আবেদন করুন →': 'Apply →',
    'আমাদের কোর্সসমূহ': 'Our Courses', 'কোর্সের ফি ও সময়সূচি সরাসরি আমাদের সিস্টেম থেকে হালনাগাদ হয়।': 'Course fees and schedules are updated directly from our system.', 'ফ্রি': 'Free', 'পেইড': 'Paid', 'কোর্স লোড হচ্ছে...': 'Loading courses...',
    'শেখা থেকে আয় — ৪ ধাপে': 'From learning to earning — in 4 steps', 'প্রতিটি পণ্যের উপর আপনি কমিশন পাবেন।': 'You earn commission on every product.', 'শিখুন': 'Learn', 'অনলাইন লাইভ ক্লাসে ক্রোশের কাজ শিখুন।': 'Learn crochet work in live online classes.',
    'অনুশীলন করুন': 'Practise', 'নিজের ঘরে নিয়মিত কাজ করে দক্ষতা বাড়ান।': 'Build skill by working regularly at home.', 'অর্ডার নিন': 'Take orders', 'ELSHA-র অর্ডারের পণ্য আপনি তৈরি করে দিন।': 'You make the products for ELSHA orders.', 'কমিশন পান': 'Get commission', 'প্রতিটি তৈরি পণ্যের উপর নির্ধারিত কমিশন।': 'A fixed commission on every product made.',
    'কর্মহীন বা স্বচ্ছলতার অভাবে থাকা নারীদের দক্ষ কারিগর হিসেবে গড়ে তুলে কর্মসংস্থান তৈরি করাই আমাদের লক্ষ্য।': 'Our goal is to create employment by developing jobless or financially struggling women into skilled artisans.',
    'ঘরে বসে কাজ করার সুযোগ': 'Work from home', 'সারা বাংলাদেশ থেকে আবেদন করা যাবে': 'Apply from anywhere in Bangladesh', 'অর্ডার অনুযায়ী পণ্য তৈরি ও কমিশন': 'Make products to order and earn commission', 'নতুন ও অভিজ্ঞ — দুজনেরই জন্য': 'For beginners and experienced alike',
    'জেলা / এলাকা': 'District / area', 'ক্রোশের অভিজ্ঞতা': 'Crochet experience', 'একদম নতুন': 'Complete beginner', 'কিছুটা জানি': 'Know a little', 'ভালো পারি': 'Skilled', 'কিছু বলতে চাইলে': 'Anything to add', 'আবেদন পাঠান': 'Submit Application',
    'পেমেন্ট মাধ্যম *': 'Payment method *', 'যে নম্বর থেকে টাকা পাঠিয়েছেন': 'Number you sent money from', 'নিশ্চিত করুন': 'Confirm',
    'অনলাইন লাইভ ক্রোশে (কুশিকাটা) প্রশিক্ষণ। ফ্রি ক্লাস, পেইড কোর্স এবং ELSHA-র সাথে কাজ করে কমিশন আয়ের সুযোগ — সারা বাংলাদেশের নারীদের জন্য।': 'Live online crochet training. Free classes, paid courses and the chance to earn commission working with ELSHA — for women all over Bangladesh.',
    'কোর্স এখন লোড করা যাচ্ছে না। একটু পরে চেষ্টা করুন।': 'Courses cannot be loaded right now. Please try again shortly.', 'নতুন কোর্স শীঘ্রই আসছে। আপডেট পেতে আমাদের WhatsApp-এ যোগাযোগ করুন।': 'New courses are coming soon. Contact us on WhatsApp for updates.',
    'বিনামূল্যে': 'Free of charge', 'ফ্রি-তে যোগ দিন': 'Join for free', 'ভর্তি হন': 'Enrol',
    'নাম ও নম্বর দিন, আমরা ক্লাসে যোগ দেওয়ার তথ্য জানিয়ে দেব।': 'Give your name and number and we will send you the class joining details.',
    'পেমেন্ট নম্বর জানতে আমাদের WhatsApp-এ যোগাযোগ করুন।': 'Contact us on WhatsApp for the payment number.', 'সঠিক মোবাইল নম্বর দিন।': 'Please enter a valid mobile number.',
    'Transaction ID ছাড়া এগিয়ে যাবেন? পরে WhatsApp-এ পাঠাতে হবে।': 'Continue without a Transaction ID? You will need to send it on WhatsApp later.',
    'জমা হয়নি। আবার চেষ্টা করুন অথবা WhatsApp-এ জানান।': 'Not submitted. Please try again or tell us on WhatsApp.', 'ধন্যবাদ! ক্লাসে যোগ দিতে নিচের বাটনে চাপুন।': 'Thank you! Press the button below to join the class.',
    'ধন্যবাদ! আপনার আবেদন জমা হয়েছে। আমরা শীঘ্রই যোগাযোগ করব।': 'Thank you! Your application has been submitted. We will contact you soon.', 'ক্লাসে যোগ দিন': 'Join the Class', 'WhatsApp-এ নিশ্চিত করুন': 'Confirm on WhatsApp',
    'জমা হয়নি। আবার চেষ্টা করুন।': 'Not submitted. Please try again.', 'ধন্যবাদ! আপনার আবেদন পেয়েছি, শীঘ্রই যোগাযোগ করব।': 'Thank you! We received your application and will be in touch soon.'
  };
  /* sentences made of pieces (text + number) */
  var R = [
    [/^(\S+)\s*টি পণ্য$/, '$1 products'],
    [/^(\S+?)টি পণ্য · (.+) · কার্ট অর্ডার$/, '$1 item(s) · $2 · Cart order'],
    [/^স্টকে আছে:\s*(.+)$/, 'In stock: $1'],
    [/^দাম:\s*(.+)$/, 'Price: $1'],
    [/^আসন:\s*(.+)$/, 'Seats: $1'],
    [/^ফি: ৳\s*(.+?) — পেমেন্টের পর আমরা যাচাই করে ক্লাসের লিংক পাঠাব।$/, 'Fee: ৳$1 — after payment we verify and send the class link.'],
    [/^(.*)পেমেন্ট নম্বর:\s*(.+)$/, '$1Payment number: $2'],
    [/^প্রতিটি তৈরি পণ্যের উপর (.+)% পর্যন্ত কমিশন।$/, 'Up to $1% commission on every product made.'],
    [/^(.+?) — পেমেন্টের নম্বর ও নির্দেশনা অর্ডার WhatsApp-এ পাঠানোর পর নিশ্চিত করা হবে।$/, '$1 — the payment number and instructions will be confirmed after the order is sent on WhatsApp.'],
    [/^(.+?)\s*পেমেন্টের নম্বর ও নির্দেশনা অর্ডার WhatsApp-এ পাঠানোর পর নিশ্চিত করা হবে।$/, '$1 payment number and instructions will be confirmed after the order is sent on WhatsApp.']
  ];
  var BN = '০১২৩৪৫৬৭৮৯';
  function digits(s) { return s.replace(/[০-৯]/g, function (c) { return BN.indexOf(c); }); }
  function norm(s) { return s.normalize('NFC').replace(/\s+/g, ' ').trim(); }
  var DN = {}; Object.keys(D).forEach(function (k) { DN[norm(k)] = D[k]; });
  var HAS_BN = /[ঀ-৿]/;

  function tr(text) {                       /* Bangla -> English (keeps surrounding spaces) */
    if (!text || !HAS_BN.test(text)) return digits(text || '');
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(text), core = norm(m[2]), out = DN[core];
    if (out === undefined) {
      for (var i = 0; i < R.length; i++) { if (R[i][0].test(core)) { out = core.replace(R[i][0], R[i][1]); break; } }
    }
    if (out === undefined) out = core;
    if (out === '.') return m[1].replace(/\s+$/, '') + '.' + m[3];   /* "সময় লাগবে।" */
    return m[1] + digits(out) + m[3];
  }

  var lang = 'bn', busy = false, orig = new WeakMap(), origAttr = new WeakMap();
  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt', 'value'];
  function skip(n) { var p = n.parentNode; return !p || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|CODE)$/.test(p.nodeName); }

  function doText(n) {
    if (skip(n)) return;
    var cur = n.nodeValue;
    if (lang === 'en') {
      var o = orig.get(n);
      if (o && cur === o.en) return;           /* already ours */
      if (!HAS_BN.test(cur)) { if (!/[০-৯]/.test(cur)) return; }
      var en = tr(cur); orig.set(n, { bn: cur, en: en }); if (en !== cur) n.nodeValue = en;
    } else {
      var o2 = orig.get(n);
      if (o2 && cur === o2.en && o2.bn !== cur) n.nodeValue = o2.bn;
      orig.delete(n);
    }
  }
  function doEl(el) {
    if (el.nodeType !== 1) return;
    var a = origAttr.get(el) || {}, changed = false;
    ATTRS.forEach(function (name) {
      if (!el.hasAttribute(name)) return;
      if (name === 'value' && !(el.tagName === 'OPTION' || (el.tagName === 'INPUT' && /^(button|submit)$/.test(el.type)))) return;
      var cur = el.getAttribute(name);
      if (lang === 'en') {
        if (a[name] && cur === a[name].en) return;
        if (!HAS_BN.test(cur)) return;
        var en = tr(cur); a[name] = { bn: cur, en: en }; changed = true; if (en !== cur) el.setAttribute(name, en);
      } else if (a[name] && cur === a[name].en) { el.setAttribute(name, a[name].bn); delete a[name]; }
    });
    if (changed) origAttr.set(el, a);
  }
  function walk(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) doEl(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else doEl(n); }
  }
  function apply() {
    busy = true;
    try {
      walk(document.body);
      document.documentElement.lang = lang === 'en' ? 'en' : 'bn';
      var t = document.querySelector('title');
      if (t) { if (!t.__bn) t.__bn = t.textContent; t.textContent = lang === 'en' ? tr(t.__bn) : t.__bn; }
      var md = document.querySelector('meta[name="description"]');
      if (md) { if (!md.__bn) md.__bn = md.getAttribute('content'); md.setAttribute('content', lang === 'en' ? tr(md.__bn) : md.__bn); }
      var b = document.getElementById('elshaLang');
      if (b) { b.setAttribute('aria-label', lang === 'en' ? 'Switch to Bangla' : 'Switch to English'); b.dataset.lang = lang; }
    } finally { busy = false; }
  }
  function set(l) {
    lang = l === 'en' ? 'en' : 'bn';
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply();
  }

  /* language toggle button */
  function mount() {
    if (document.getElementById('elshaLang')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'elshaLang'; b.className = 'lang-toggle';
    b.innerHTML = '<span class="l-bn">বাং</span><span class="l-en">EN</span>';
    b.addEventListener('click', function () { set(lang === 'en' ? 'bn' : 'en'); });
    var host = document.querySelector('.header-actions') || document.querySelector('.main-header .nav') || document.querySelector('header');
    if (host) host.insertBefore(b, host.firstChild); else { b.classList.add('floating'); document.body.appendChild(b); }
  }
  var st = document.createElement('style');
  st.textContent = '.lang-toggle{display:inline-flex;align-items:center;border:1.5px solid #203D32;border-radius:999px;background:#fff;padding:2px;cursor:pointer;font:700 12px/1 system-ui,sans-serif;flex:none}' +
    '.lang-toggle span{padding:6px 9px;border-radius:999px;color:#203D32;transition:background .2s,color .2s}' +
    '.lang-toggle[data-lang="bn"] .l-bn,.lang-toggle[data-lang="en"] .l-en{background:#203D32;color:#fff}' +
    '.lang-toggle.floating{position:fixed;right:12px;bottom:12px;z-index:9999;box-shadow:0 4px 14px rgba(0,0,0,.2)}' +
    '@media(max-width:560px){.lang-toggle span{padding:5px 7px;font-size:11px}.header-actions .header-contact{display:none}}';
  document.head.appendChild(st);

  /* alert / confirm messages */
  var _alert = window.alert, _confirm = window.confirm;
  window.alert = function (m) { return _alert.call(window, lang === 'en' ? tr(String(m)) : m); };
  window.confirm = function (m) { return _confirm.call(window, lang === 'en' ? tr(String(m)) : m); };

  /* watch for text added later by page scripts */
  var mo = new MutationObserver(function (list) {
    if (busy || lang !== 'en') return;
    busy = true;
    try {
      list.forEach(function (m) {
        if (m.type === 'childList') m.addedNodes.forEach(function (n) { walk(n); });
        else if (m.type === 'characterData') doText(m.target);
        else if (m.type === 'attributes') doEl(m.target);
      });
    } finally { busy = false; }
  });

  function init() {
    var want = 'bn';
    try { want = new URLSearchParams(location.search).get('lang') || localStorage.getItem(KEY) || 'bn'; } catch (e) {}
    mount();
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    set(want);
  }
  window.ElshaLang = { set: set, get: function () { return lang; }, t: tr };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
