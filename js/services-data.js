import { db } from './firebase-config.js';
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// WebWorldBD Services Data Dictionary (Bilingual Support EN/BN)
// Slugs: business, ecommerce, portfolio, blog, news, educational, social, webapp-saas,
//        booking, marketplace, forum, entertainment, landing, government-ngo, ai-tools, custom

export const servicesData = [
  {
    id: 'business',
    icon: 'fa-solid fa-globe',
    badge: { en: 'TOP CHOICE', bn: 'সেরা পছন্দ' },
    isTopChoice: true,
    title: { en: 'Business Website', bn: 'বিজনেস ওয়েবসাইট' },
    category: { en: 'Corporate & Company', bn: 'কর্পোরেট ও কোম্পানি' },
    shortDescription: {
      en: 'High-converting, responsive, and SEO-optimized custom business websites to build authority and convert visitors.',
      bn: 'আপনার ব্যবসার অনলাইন গ্রহণযোগ্যতা বৃদ্ধি ও ভিজিটরকে ক্লায়েন্টে রূপান্তর করতে আকর্ষণীয় এবং এসইও ফ্রেন্ডলি কাস্টম ওয়েবসাইট।'
    },
    detailedDescription: {
      en: 'A professional business website serves as the digital storefront for your brand. We craft tailor-made, ultra-fast corporate websites designed to project maximum credibility, showcase corporate services, and capture qualified leads effortlessly.',
      bn: 'একটি আধুনিক বিজনেস ওয়েবসাইট যেকোনো ব্র্যান্ডের নির্ভরযোগ্য পরিচিতি তুলে ধরে। আমরা দ্রুতগতির, আকর্ষণীয় ও নিরাপদ কর্পোরেট ওয়েবসাইট তৈরি করি যা ভিজিটরদের সরাসরি ক্লায়েন্টে রূপান্তর করতে সহায়তা করে।'
    },
    whoItIsFor: {
      en: 'Ideal for local enterprises, consulting agencies, corporate firms, and growing businesses.',
      bn: 'যেকোনো ব্যবসা প্রতিষ্ঠান, কনসালটেন্সি এজেন্সি, কর্পোরেট অফিস ও উদীয়মান উদ্যোক্তাদের জন্য।'
    },
    features: [
      {
        title: { en: 'Responsive & Modern UI', bn: 'রেসপন্সিভ ও আধুনিক ডিজাইন' },
        desc: { en: 'Flawless touch-friendly layouts crafted for mobile, tablet, and desktop screens.', bn: 'মোবাইল, ট্যাবলেট এবং ডেস্কটপ সব ডিভাইসে অনন্য ও মসৃণ ইউজার ইন্টারফেস।' }
      },
      {
        title: { en: 'Speed & SEO Optimization', bn: 'আল্ট্রা ফাস্ট স্পিড ও এসইও' },
        desc: { en: 'Clean semantic code ensuring fast load times and top Google ranking scores.', bn: 'গুগল সার্চে এগিয়ে থাকার জন্য পারফেক্ট অন-পেজ এসইও ও সুপারফাস্ট স্পিড।' }
      },
      {
        title: { en: 'Lead Capture & Inquiry Forms', bn: 'লিড সংগ্রহ ও কনট্যাক্ট ফর্ম' },
        desc: { en: 'Direct email notifications, interactive Google Map, and instant WhatsApp chat.', bn: 'ক্লায়েন্ট ইনকোয়ারি সরাসরি ইমেইল ও হোয়াটসঅ্যাপে পাওয়ার সুব্যবস্থা।' }
      },
      {
        title: { en: 'Brand Authority Showcase', bn: 'ব্র্যান্ড ভ্যালু ও সার্ভিস শোকেস' },
        desc: { en: 'Highlight your client testimonials, case studies, and corporate certifications.', bn: 'গ্রাহক পর্যালোচনা, সফল প্রজেক্ট ও সার্টিফিকেশন তুলে ধরার সুনির্দিষ্ট সেকশন।' }
      }
    ],
    technologies: ['HTML5 / CSS3', 'Tailwind CSS', 'Vanilla JavaScript (ES6+)', 'Firebase / Cloudflare CDN'],
    deliveryTime: { en: '3 – 5 Days', bn: '৩ – ৫ দিন' },
    faqs: [
      {
        q: { en: 'Can I manage content without coding skills?', bn: 'আমি কি কোডিং জ্ঞান ছাড়াই ওয়েবসাইট কন্টেন্ট পরিবর্তন করতে পারব?' },
        a: { en: 'Yes, we structure the website so that contact information, services, and media can be updated easily or connected to an intuitive admin portal.', bn: 'হ্যাঁ, ওয়েবসাইট এমনভাবে সাজানো হয় যাতে টেক্সট, ছবি ও তথ্য সহজেই আপডেট করা যায়।' }
      },
      {
        q: { en: 'Will the website rank well on Google search?', bn: 'ওয়েবসাইটটি কি গুগলে সহজে র‍্যাংক করবে?' },
        a: { en: 'Yes, every business site is built with semantic HTML tags, schema data, fast caching, and meta descriptions optimized for local and global SEO.', bn: 'হ্যাঁ, প্রতিটি সাইটে প্রপার মেটা ট্যাগ, দ্রুত লোডিং স্পিড এবং এসইও সেরা নিয়মাবলী মেনে কোড করা হয়।' }
      },
      {
        q: { en: 'Do you provide business email setup?', bn: 'আপনারা কি কর্পোরেট বিজনেস ইমেইল সেটআপে সাহায্য করেন?' },
        a: { en: 'Yes, we assist in connecting your custom domain with Google Workspace, Zoho, or standard cPanel webmail.', bn: 'হ্যাঁ, আপনার ডোমেইনের সাথে প্রফেশনাল বিজনেস ইমেইল সংযোগ করতে আমরা পূর্ণ সহায়তা দিই।' }
      }
    ],
    relatedServices: ['ecommerce', 'portfolio', 'landing']
  },
  {
    id: 'ecommerce',
    icon: 'fa-solid fa-cart-shopping',
    badge: { en: 'TOP CHOICE', bn: 'সেরা পছন্দ' },
    isTopChoice: true,
    title: { en: 'E-commerce Website', bn: 'ই-কমার্স ওয়েবসাইট' },
    category: { en: 'Online Store & Retail', bn: 'অনলাইন শপ ও রিটেইল' },
    shortDescription: {
      en: 'Empower your online store with custom product catalogs, shopping cart, instant checkout, bKash/Nagad/Card payment gateways, customer account portal, and order status tracking.',
      bn: 'প্রোডাক্ট ক্যাটালগ, শপিং কার্ট, বিকাশ/নগদ/কার্ড পেমেন্ট গেটওয়ে, কাস্টমার অ্যাকাউন্ট ও অর্ডার ট্র্যাকিং সহ শক্তিশালী অনলাইন স্টোর।'
    },
    detailedDescription: {
      en: 'Empower your online store with custom product catalogs, shopping cart, instant checkout, bKash/Nagad/Card payment gateways, customer account portal, and order status tracking.',
      bn: 'Empower your online store with custom product catalogs, shopping cart, instant checkout, bKash/Nagad/Card payment gateways, customer account portal, and order status tracking.'
    },
    whoItIsFor: {
      en: 'Designed for retail brands, online boutiques, wholesale merchants, and multichannel sellers.',
      bn: 'খুচরা বিক্রেতা, অনলাইন ব্র্যান্ড, পাইকারি মার্চেন্ট ও উদ্যোক্তাদের জন্য আদর্শ।'
    },
    features: [
      {
        title: { en: 'Payment Gateway Integration', bn: 'পেমেন্ট গেটওয়ে ইন্টিগ্রেশন' },
        desc: { en: 'Integrated bKash, Nagad, SSLCommerz, Stripe, and COD options.', bn: 'Integrated bKash, Nagad, SSLCommerz, Stripe, and COD options.' }
      },
      {
        title: { en: 'Product & Stock Management', bn: 'প্রোডাক্ট ও স্টক ম্যানেজমেন্ট' },
        desc: { en: 'Categorize products, track stock, and control discount coupons.', bn: 'Categorize products, track stock, and control discount coupons.' }
      },
      {
        title: { en: 'Order Tracking Dashboard', bn: 'অর্ডার ট্র্যাকিং ড্যাশবোর্ড' },
        desc: { en: 'Real-time notification for new orders and status updates.', bn: 'Real-time notification for new orders and status updates.' }
      },
      {
        title: { en: 'Mobile App Compatible', bn: 'মোবাইল অপটিমাইজড শপিং' },
        desc: { en: 'Ultra-responsive touch shopping interface for mobile buyers.', bn: 'Ultra-responsive touch shopping interface for mobile buyers.' }
      }
    ],
    technologies: ['React / Vanilla JS', 'Tailwind CSS', 'Node.js / Express', 'MongoDB / Firebase'],
    deliveryTime: { en: '7 – 12 Days', bn: '৭ – ১২ দিন' },
    faqs: [
      {
        q: { en: 'Can local Bangladeshi customers pay via bKash and Nagad?', bn: 'গ্রাহকরা কি বিকাশ ও নগদের মাধ্যমে পেমেন্ট করতে পারবেন?' },
        a: { en: 'Yes, we integrate both automated Merchant payment APIs and manual send-money/merchant verification for bKash, Nagad, Rocket, and cards.', bn: 'হ্যাঁ, বিকাশ, নগদ, রকেট এবং ব্যাংক কার্ডের মাধ্যমে সরাসরি পেমেন্ট নেয়ার অটোমেটিক ব্যবস্থা যুক্ত করা হয়।' }
      },
      {
        q: { en: 'Can I add unlimited products to my store?', bn: 'আমি কি যত খুশি পণ্য আপলোড করতে পারব?' },
        a: { en: 'Yes, our architecture supports unlimited product categories, image variants, inventory quantities, and discount coupons.', bn: 'হ্যাঁ, ক্যাটাগরি, ভ্যারিয়েন্ট, ছবি ও অফার সহ অসংখ্য প্রোডাক্ট যুক্ত করা যায়।' }
      },
      {
        q: { en: 'Will I get instant notifications for new orders?', bn: 'নতুন অর্ডার আসলে কি সাথে সাথে নোটিফিকেশন পাব?' },
        a: { en: 'Yes, real-time alerts can be sent to your admin dashboard, WhatsApp, or email immediately upon customer checkout.', bn: 'হ্যাঁ, গ্রাহক অর্ডার সম্পন্ন করলেই সাথে সাথে ইমেইল ও হোয়াটসঅ্যাপে রিয়েল-টাইম অ্যালার্ট পাঠানো সম্ভব।' }
      }
    ],
    relatedServices: ['business', 'marketplace', 'landing']
  },
  {
    id: 'portfolio',
    icon: 'fa-solid fa-user',
    badge: null,
    isTopChoice: false,
    title: { en: 'Portfolio Website', bn: 'পোর্টফোলিও ওয়েবসাইট' },
    category: { en: 'Personal Branding & Resume', bn: 'ব্যক্তিগত ব্র্যান্ডিং ও রেজুমে' },
    shortDescription: {
      en: 'Showcase your work, skills, and resume with a stunning, interactive personal portfolio website.',
      bn: 'আপনার কাজ, দক্ষতা ও রেজুমে আকর্ষণীয় ৩ডি ভিজ্যুয়াল স্টাইলে তুলে ধরার অনন্য ব্যক্তিগত পোর্টফোলিও।'
    },
    detailedDescription: {
      en: 'Stand out from the crowd with a luxury dynamic portfolio website. Perfect for developers, designers, agencies, executives, and freelancers looking to attract premium clients worldwide.',
      bn: 'ক্লায়েন্ট ও আন্তর্জাতিক নিয়োগকারীদের আকৃষ্ট করতে ৩ডি গ্লাসমরফিক ডিজাইন, প্রজেক্ট শোকেস ও লাইভ প্রিভিউ সহ অত্যাধুনিক পোর্টফোলিও ওয়েবসাইট।'
    },
    whoItIsFor: {
      en: 'Best for software engineers, digital creators, photographers, consultants, and freelancers.',
      bn: 'সফটওয়্যার ইঞ্জিনিয়ার, গ্রাফিক্স ডিজাইনার, ফ্রিল্যান্সার ও কনসালট্যান্টদের জন্য।'
    },
    features: [
      {
        title: { en: 'Interactive Project Gallery', bn: 'ইন্টারেক্টিভ প্রজেক্ট গ্যালারি' },
        desc: { en: 'Categorized project showcases with live preview buttons, GitHub links, and screenshots.', bn: 'ক্যাটাগরি ফিল্টার, লাইভ প্রিভিউ ও প্রজেক্টের বিস্তারিত তথ্য উপস্থাপনা।' }
      },
      {
        title: { en: 'Downloadable Resume / CV', bn: 'রেজুমে ও সিভি ডাউনলোড' },
        desc: { en: 'Instant one-click CV download button and animated skill progression bars.', bn: 'এক ক্লিকে রেজুমে ডাউনলোড ও অ্যানিমেটেড স্কিল বার প্রদর্শন।' }
      },
      {
        title: { en: 'Direct Client Inquiry Channel', bn: 'সরাসরি যোগাযোগের মাধ্যম' },
        desc: { en: 'Instant lead inquiries delivered directly to your email, WhatsApp, or live chat.', bn: 'ক্লায়েন্ট মেসেজ সরাসরি আপনার হোয়াটসঅ্যাপ বা ইমেইলে গ্রহণের সুবিধা।' }
      },
      {
        title: { en: 'Social Proof & Testimonials', bn: 'ক্লায়েন্ট রিভিউ ও রেটিং' },
        desc: { en: 'Client recommendations, ratings, and certifications displayed with credibility.', bn: 'সন্তুষ্ট ক্লায়েন্টদের প্রশংসাপত্র ও রেটিং আকর্ষণীয় কার্ডে শো করার ব্যবস্থা।' }
      }
    ],
    technologies: ['HTML5 / CSS3', 'Tailwind CSS', 'JavaScript (ES6+)', 'Cloudinary CDN'],
    deliveryTime: { en: '2 – 4 Days', bn: '২ – ৪ দিন' },
    faqs: [
      {
        q: { en: 'Can I link my GitHub, LinkedIn, and Fiverr profiles?', bn: 'আমি কি গিটহাব, লিঙ্কডইন ও ফাইবার প্রোফাইল যুক্ত করতে পারব?' },
        a: { en: 'Yes, interactive social and freelance badges are integrated seamlessly with animated hover states.', bn: 'হ্যাঁ, আপনার সব প্রফেশনাল প্রোফাইল ও সোশ্যাল মিডিয়া লিংক সুন্দরভাবে যুক্ত করা হবে।' }
      },
      {
        q: { en: 'Does the portfolio look good on smartphones?', bn: 'স্মার্টফোনে পোর্টফোলিও কেমন দেখাবে?' },
        a: { en: 'Every layout is mobile-first, ensuring ultra-smooth scrolling, responsive images, and rapid loading on 4G networks.', bn: 'মোবাইল স্ক্রিনে এটি অত্যন্ত আকর্ষণীয়, দ্রুত এবং অ্যাপ-এর মতো মসৃণ অভিজ্ঞতা প্রদান করে।' }
      },
      {
        q: { en: 'Can I add new projects in the future?', bn: 'আমি কি ভবিষ্যতে নতুন প্রজেক্ট যোগ করতে পারব?' },
        a: { en: 'Yes, the structure allows easy addition of new project items without breaking the layout.', bn: 'হ্যাঁ, কোডের সহজ গঠনের কারণে সহজেই নতুন প্রজেক্ট ও ছবি যোগ করা যায়।' }
      }
    ],
    relatedServices: ['business', 'blog', 'landing']
  },
  {
    id: 'blog',
    icon: 'fa-solid fa-book-open',
    badge: null,
    isTopChoice: false,
    title: { en: 'Blog Website', bn: 'ব্লগ ওয়েবসাইট' },
    category: { en: 'Publishing & Media', bn: 'পাবলিশিং ও মিডিয়া' },
    shortDescription: {
      en: 'Fast, readable, and AdSense-ready blogging platform designed for content creators and writers.',
      bn: 'অ্যাডসেন্স উপযোগী, দ্রুতগতির ও সুন্দর ব্লগিং প্ল্যাটফর্ম যা কন্টেন্ট ক্রিয়েটরদের জন্য নিখুঁত।'
    },
    detailedDescription: {
      en: 'Publish articles, share ideas, and monetize your content with a clean, fast-loading blogging website equipped with rich category tags, dark mode, social sharing, and instant search support.',
      bn: 'লেখালেখি প্রকাশ, সোশ্যাল শেয়ারিং এবং গুগল অ্যাডসেন্স থেকে আয়ের সুবিধার্থে নির্মিত আধুনিক ব্লগিং প্ল্যাটফর্ম।'
    },
    whoItIsFor: {
      en: 'Perfect for journalists, content creators, tech bloggers, niche educators, and marketing teams.',
      bn: 'লেখক, ব্লগার, সাংবাদিক ও কন্টেন্ট ক্রিয়েটরদের জন্য উপযুক্ত।'
    },
    features: [
      {
        title: { en: 'Google AdSense & Monetization', bn: 'অ্যাডসেন্স ও বিজ্ঞাপন স্লট' },
        desc: { en: 'Strategically placed, high-CTR responsive ad units that maximize revenue.', bn: 'উচ্চ আয়ের লক্ষ্যে অপটিমাইজড গুগল অ্যাডসেন্স ও ব্যানার অ্যাড স্পেস।' }
      },
      {
        title: { en: 'Rich Reading Typography', bn: 'আই-ফ্রেন্ডলি চমৎকার টাইপোগ্রাফি' },
        desc: { en: 'Distraction-free reading experience with light/dark theme toggle and reading timer.', bn: 'সহজে পড়ার উপযোগী ফন্ট, রিডিং টাইম ও ডার্ক মোড সাপোর্ট।' }
      },
      {
        title: { en: 'Tag & Category Hierarchy', bn: 'ট্যাগ ও ক্যাটাগরি ফিল্টার' },
        desc: { en: 'Effortlessly organize articles across unlimited topics and keywords.', bn: 'বিষয়ভিত্তিক ট্যাগ ও ক্যাটাগরিতে পোস্টগুলো নিখুঁতভাবে সাজানোর সুবিধা।' }
      },
      {
        title: { en: 'Social Sharing & Comments', bn: 'সোশ্যাল শেয়ার ও কমেন্ট বক্স' },
        desc: { en: 'One-tap Facebook, WhatsApp, and Twitter share buttons with interactive comments.', bn: 'এক ক্লিকে সোশ্যাল মিডিয়ায় শেয়ার ও পাঠকদের মন্তব্য করার সুবিধা।' }
      }
    ],
    technologies: ['HTML5 / CSS3', 'Tailwind CSS', 'JavaScript (ES6+)', 'Firebase Firestore'],
    deliveryTime: { en: '3 – 5 Days', bn: '৩ – ৫ দিন' },
    faqs: [
      {
        q: { en: 'Is the blog eligible for Google AdSense approval?', bn: 'সাইটটি কি গুগল অ্যাডসেন্স অনুমোদনের উপযোগী হবে?' },
        a: { en: 'Yes, we follow all Google Webmaster and AdSense structural guidelines including privacy policy, clean layout, and fast loading.', bn: 'হ্যাঁ, গুগল অ্যাডসেন্সের সকল নিয়ম ও পলিসি মেনে সাইটের সম্পূর্ণ আর্কিটেকচার তৈরি করা হয়।' }
      },
      {
        q: { en: 'Does it support Bengali content writing?', bn: 'এতে কি বাংলা ও ইংরেজি উভয় ভাষায় লেখা যাবে?' },
        a: { en: 'Yes, full bilingual UTF-8 typography support is built-in with beautiful Bengali web fonts.', bn: 'হ্যাঁ, দৃষ্টিনন্দন বাংলা ফন্ট ও স্পষ্ট ইংরেজি উভয় মাধ্যমেই নির্বিঘ্নে লেখা যায়।' }
      },
      {
        q: { en: 'Can visitors comment on posts?', bn: 'পাঠকরা কি ব্লগে মন্তব্য করতে পারবে?' },
        a: { en: 'Yes, an integrated comment system lets visitors engage with your content securely.', bn: 'হ্যাঁ, পাঠকদের সরাসরি লাইক ও গঠনমূলক মন্তব্য করার অপশন যুক্ত থাকে।' }
      }
    ],
    relatedServices: ['news', 'portfolio', 'entertainment']
  },
  {
    id: 'news',
    icon: 'fa-solid fa-newspaper',
    badge: null,
    isTopChoice: false,
    title: { en: 'News Website', bn: 'নিউজ ওয়েবসাইট' },
    category: { en: 'Journalism & Media', bn: 'সাংবাদিকতা ও মিডিয়া' },
    shortDescription: {
      en: 'Dynamic online news portal with category management, breaking news ticker, and multi-author access.',
      bn: 'ব্রেকিং নিউজ স্ক্রলার, বিভাগীয় ক্যাটাগরি এবং একাধিক রিপোর্টার এক্সেস সহ অনলাইন নিউজ পোর্টাল।'
    },
    detailedDescription: {
      en: 'Comprehensive news portal built for heavy reader traffic, breaking news alerts, multimedia news galleries, localized language support, and reporter editorial management.',
      bn: 'বিপুল পাঠকের চাপ সামলাতে সক্ষম দ্রুতগতির অনলাইন নিউজ পোর্টাল। জাতীয়, আন্তর্জাতিক, রাজনীতি, বিনোদন ও লাইভ ভিডিও সংযুক্তির সম্পূর্ণ সুবিধা।'
    },
    whoItIsFor: {
      en: 'Tailored for online newspapers, local district news outlets, media houses, and digital magazines.',
      bn: 'অনলাইন পত্রিকা, আঞ্চলিক সংবাদ সংস্থা, ম্যাগাজিন ও মিডিয়া হাউজের জন্য।'
    },
    features: [
      {
        title: { en: 'Breaking News Ticker', bn: 'ব্রেকিং নিউজ স্ক্রলার' },
        desc: { en: 'Instant animated top headline ticker bar updated in real time.', bn: 'হেডারে তাৎক্ষণিক ব্রেকিং নিউজের স্ক্রল বার।' }
      },
      {
        title: { en: 'Categorized News Feeds', bn: 'বিভাগীয় সংবাদ বিন্যাস' },
        desc: { en: 'National, International, Sports, Business, and Tech sections with featured lead stories.', bn: 'জাতীয়, আন্তর্জাতিক, খেলাধুলা ও বাণিজ্য বিভাগের সুশৃঙ্খল উপস্থাপনা।' }
      },
      {
        title: { en: 'Reporter & Sub-Editor Roles', bn: 'রিপোর্টার ও এডিটর প্যানেল' },
        desc: { en: 'Separated credentials for field journalists to submit drafts for editor approval.', bn: 'সাংবাদিকদের সংবাদ সাবমিট ও সম্পাদকের অনুমোদনের বিশেষ ব্যবস্থা।' }
      },
      {
        title: { en: 'High-Concurrency CDN', bn: 'হাই-ট্রাফিক ক্লাউড সিডিএন' },
        desc: { en: 'Edge caching ensuring zero downtime even during massive breaking news spikes.', bn: 'হঠাৎ লাখ লাখ পাঠক এলেও সার্ভার সচল ও দ্রুত লোড হওয়ার নিশ্চয়তা।' }
      }
    ],
    technologies: ['Tailwind CSS', 'JavaScript (ES6+)', 'Firebase / Node.js', 'Cloudinary CDN'],
    deliveryTime: { en: '5 – 8 Days', bn: '৫ – ৮ দিন' },
    faqs: [
      {
        q: { en: 'Can the portal handle thousands of simultaneous readers?', bn: 'একসাথে হাজার হাজার পাঠক নিউজ পড়লে সাইট স্লো হবে?' },
        a: { en: 'No, with edge CDN caching and static asset distribution, the site remains lightning fast under viral traffic.', bn: 'না, উচ্চগতির সিডিএন ক্যাশিং ব্যবহারের ফলে সার্ভার ডাউন না হয়ে অত্যন্ত দ্রুত লোড হয়।' }
      },
      {
        q: { en: 'Can reporters upload news from smartphones?', bn: 'রিপোর্টাররা কি মোবাইল থেকে সরাসরি নিউজ পাঠাতে পারবে?' },
        a: { en: 'Yes, the editorial panel is 100% mobile responsive so field reporters can submit news instantly.', bn: 'হ্যাঁ, মোবাইল থেকেই সরাসরি ছবি ও খবর সাবমিট করার ফুল রেসপনসিভ প্যানেল থাকে।' }
      },
      {
        q: { en: 'Can live TV or YouTube video streams be embedded?', bn: 'লাইভ টিভি বা ইউটিউব ভিডিও যুক্ত করা যাবে?' },
        a: { en: 'Yes, dedicated live video player widgets can be pinned right on the homepage.', bn: 'হ্যাঁ, হোমপেজে সরাসরি লাইভ বুলেটিন বা ভিডিও সংবাদের সেকশন যুক্ত থাকে।' }
      }
    ],
    relatedServices: ['blog', 'entertainment', 'business']
  },
  {
    id: 'educational',
    icon: 'fa-solid fa-graduation-cap',
    badge: null,
    isTopChoice: false,
    title: { en: 'Educational Website', bn: 'এডুকেশনাল ওয়েবসাইট' },
    category: { en: 'Education & Coaching', bn: 'শিক্ষা ও কোচিং ইনস্টিটিউট' },
    shortDescription: {
      en: 'Complete learning platform with online course enrollment, routine, result, and student portal.',
      bn: 'অনলাইন কোর্স, ক্লাস রুটিন, নোটিশ বোর্ড, রেজাল্ট এবং স্টুডেন্ট পোর্টাল সহ শিক্ষা প্রতিষ্ঠানের সাইট।'
    },
    detailedDescription: {
      en: 'Empower schools, colleges, coaching academies, or EdTech startups with course enrollment, video lecture access, exam notices, student login dashboards, and downloadable study materials.',
      bn: 'স্কুল, কলেজ, কোচিং একাডেমি বা অনলাইন লার্নিং প্ল্যাটফর্ম পরিচালনার জন্য কোর্স তালিকা, ভিডিও লেকচার, ফলাফল ও নোটিশ বোর্ড সমৃদ্ধ স্বয়ংসম্পূর্ণ ওয়েবসাইট।'
    },
    whoItIsFor: {
      en: 'Ideal for schools, madrasahs, colleges, admission coaching, and private EdTech instructors.',
      bn: 'শিক্ষা প্রতিষ্ঠান, মাদ্রাসা, কোচিং সেন্টার ও অনলাইন শিক্ষকদের জন্য।'
    },
    features: [
      {
        title: { en: 'Course & Lecture Management', bn: 'কোর্স ও ভিডিও ক্লাস মডিউল' },
        desc: { en: 'Organize subjects, video lessons, and downloadable PDF study notes cleanly.', bn: 'বিষয়ভিত্তিক অধ্যায়, ভিডিও লেকচার ও পিডিএফ শিট সাজানোর ব্যবস্থা।' }
      },
      {
        title: { en: 'Digital Notice Board & Results', bn: 'ডিজিটাল নোটিশ ও রেজাল্ট' },
        desc: { en: 'Publish official circulars, exam schedules, and roll-based grade results.', bn: 'সহজেই নোটিশ প্রকাশ ও শিক্ষার্থীদের ফলাফল দেখার সুবিধা।' }
      },
      {
        title: { en: 'Student Registration & Profile', bn: 'শিক্ষার্থী রেজিস্ট্রেশন ও প্রোফাইল' },
        desc: { en: 'Secure student accounts with enrolled courses list and payment records.', bn: 'শিক্ষার্থীদের নিজস্ব প্রোফাইল ও ভর্তি সংক্রান্ত তথ্য সংরক্ষণ।' }
      },
      {
        title: { en: 'Fee Collection & Verification', bn: 'অনলাইন ফি কালেকশন' },
        desc: { en: 'Accept admission fees via bKash, Nagad, or bank slip uploads.', bn: 'বিকাশ ও নগদের মাধ্যমে টিউশন ফি গ্রহণের ব্যবস্থা।' }
      }
    ],
    technologies: ['HTML5 / CSS3', 'Tailwind CSS', 'JavaScript (ES6+)', 'Firebase Auth & Firestore'],
    deliveryTime: { en: '5 – 9 Days', bn: '৫ – ৯ দিন' },
    faqs: [
      {
        q: { en: 'Can students access lecture notes on mobile phones?', bn: 'শিক্ষার্থীরা কি মোবাইল থেকেই সব লেকচার দেখতে পারবে?' },
        a: { en: 'Yes, the interface is optimized for smooth smartphone access without heavy app installations.', bn: 'হ্যাঁ, যেকোনো স্মার্টফোনে কোনো জটিল অ্যাপ ছাড়াই সহজে ক্লাস করা ও শিট পড়া যায়।' }
      },
      {
        q: { en: 'Can video lectures be protected against downloads?', bn: 'ভিডিও ক্লাস কি সুরক্ষিত থাকবে?' },
        a: { en: 'Yes, we embed video players via secure unlisted YouTube, Vimeo, or private Cloudflare streams.', bn: 'হ্যাঁ, প্রাইভেট স্ট্রিমিং পদ্ধতির মাধ্যমে ভিডিও সুরক্ষিত রাখার ব্যবস্থা করা হয়।' }
      },
      {
        q: { en: 'Can we publish admit cards and routines?', bn: 'পরীক্ষার রুটিন ও প্রবেশপত্র আপলোড করা সম্ভব?' },
        a: { en: 'Yes, the administration can publish downloadable PDF documents directly to students.', bn: 'হ্যাঁ, পিডিএফ বা ইমেজ আকারে রুটিন ও নোটিশ তাৎক্ষণিক প্রকাশ করা যায়।' }
      }
    ],
    relatedServices: ['webapp-saas', 'business', 'booking']
  },
  {
    id: 'social',
    icon: 'fa-solid fa-share-nodes',
    badge: null,
    isTopChoice: false,
    title: { en: 'Social Media Website', bn: 'সোশ্যাল মিডিয়া ওয়েবসাইট' },
    category: { en: 'Community & Connections', bn: 'কমিউনিটি ও কানেকশন' },
    shortDescription: {
      en: 'Interactive social platform with profile creation, posts feed, likes, comments, and real-time chat.',
      bn: 'ইউজার প্রোফাইল, পোস্ট ফিড, লাইক, কমেন্ট ও রিয়েল-টাইম চ্যাটিং সহ সামাজিক প্ল্যাটফর্ম।'
    },
    detailedDescription: {
      en: 'Custom social network built with real-time newsfeed updates, user connections and follow system, notification bells, media uploads, and instant direct messaging.',
      bn: 'ব্যবহারকারীদের নিজস্ব প্রোফাইল তৈরি, পোস্ট শেয়ারিং, রিয়েল-টাইম মেসেজিং, নোটিফিকেশন অ্যালার্ট ও গ্রুপ কমিউনিটির আকর্ষণীয় সামাজিক প্ল্যাটফর্ম।'
    },
    whoItIsFor: {
      en: 'Created for niche professional communities, university alumni, hobbyist clubs, and social startups.',
      bn: 'নির্দিষ্ট প্রফেশনাল কমিউনিটি, প্রাক্তন শিক্ষার্থী সংগঠন ও নতুন সোশ্যাল স্টার্টআপের জন্য।'
    },
    features: [
      {
        title: { en: 'Real-Time Dynamic Feed', bn: 'লাইভ নিউজফিড' },
        desc: { en: 'Live post streaming with rich photo/video attachments, likes, and nested replies.', bn: 'ছবি ও ভিডিও সহ পোস্ট করা, লাইক দেওয়া এবং সরাসরি কমেন্ট করার সুযোগ।' }
      },
      {
        title: { en: 'Instant Direct Messaging', bn: 'রিয়েল-টাইম ডাইরেক্ট চ্যাট' },
        desc: { en: 'One-on-one encrypted chat rooms with typing indicators and online status dots.', bn: 'ব্যবহারকারীদের মধ্যে তাৎক্ষণিক চ্যাট ও ফাইল শেয়ারিং ব্যবস্থা।' }
      },
      {
        title: { en: 'Profiles & Follower Graph', bn: 'প্রোফাইল ও ফলোয়ার সিস্টেম' },
        desc: { en: 'Custom avatars, cover photos, bio details, and follower/following counts.', bn: 'কাস্টম প্রোফাইল ছবি, কভার ফটো ও ফলোয়ার লিস্ট প্রদর্শন।' }
      },
      {
        title: { en: 'Live Push Notifications', bn: 'লাইভ নোটিফিকেশন অ্যালার্ট' },
        desc: { en: 'Instant notification bell alerts whenever someone interacts with your profile or posts.', bn: 'কেউ পোস্টে লাইক বা মেসেজ দিলে সাথে সাথে নোটিফিকেশন পাওয়ার সুবিধা।' }
      }
    ],
    technologies: ['React / Vanilla JS', 'Tailwind CSS', 'Firebase Realtime DB', 'Cloudinary CDN'],
    deliveryTime: { en: '8 – 14 Days', bn: '৮ – ১৪ দিন' },
    faqs: [
      {
        q: { en: 'How secure is user chat and personal data?', bn: 'ব্যবহারকারীদের তথ্য ও চ্যাট কতটা নিরাপদ থাকবে?' },
        a: { en: 'We enforce strict Firestore security rules ensuring private conversations are accessible only by the two participating accounts.', bn: 'কঠোর ফায়ারবেস সিকিউরিটি রুলসের মাধ্যমে চ্যাট ও ব্যক্তিগত তথ্য পুরোপুরি সুরক্ষিত রাখা হয়।' }
      },
      {
        q: { en: 'Can members report abusive content?', bn: 'কোনো আপত্তিকর পোস্ট রিপোর্ট করা যাবে?' },
        a: { en: 'Yes, automated moderation flags and admin review queues keep your platform safe and clean.', bn: 'হ্যাঁ, অ্যাডমিন যাতে যেকোনো অনাকাঙ্ক্ষিত পোস্ট মুছে দিতে পারে সেই কন্ট্রোল থাকে।' }
      },
      {
        q: { en: 'Does it support photo and video uploads?', bn: 'ছবি ও ভিডিও আপলোড সাপোর্ট করে?' },
        a: { en: 'Yes, integrated Cloudinary storage provides automatic media optimization and fast CDN delivery.', bn: 'হ্যাঁ, সিডিএন সার্ভারের মাধ্যমে দ্রুত ও সুন্দরভাবে মিডিয়া ফাইল আপলোড হয়।' }
      }
    ],
    relatedServices: ['forum', 'webapp-saas', 'entertainment']
  },
  {
    id: 'webapp-saas',
    icon: 'fa-solid fa-layer-group',
    badge: { en: 'TOP CHOICE', bn: 'সেরা পছন্দ' },
    isTopChoice: true,
    title: { en: 'Web App / SaaS', bn: 'ওয়েব অ্যাপ / SaaS' },
    category: { en: 'Software as a Service', bn: 'সফটওয়্যার অ্যান এ সার্ভিস' },
    shortDescription: {
      en: 'Custom web software, SaaS applications, automation tools, and powerful dashboard interfaces.',
      bn: 'কাস্টম ওয়েব সফটওয়্যার, SaaS অ্যাপ্লিকেশন, ব্যবসায়িক অটোমেশন ও ড্যাশবোর্ড ইন্টারফেস।'
    },
    detailedDescription: {
      en: 'Transform complex business logic into smooth, secure web applications. Subscription tier billing, role-based controls, data analytics, and cloud API integrations crafted for scale.',
      bn: 'জটিল ব্যবসায়িক প্রক্রিয়াকে সহজে পরিচালনার উপযোগী ওয়েব সফটওয়্যারে রূপান্তর। রোল-বেসড ইউজার এক্সেস, সাবস্ক্রিপশন সিস্টেম, ডাটা অ্যানালিটিক্স ও ক্লাউড প্রযুক্তির সমন্বয়।'
    },
    whoItIsFor: {
      en: 'Built for SaaS startups, fintech innovators, corporate management teams, and digital service providers.',
      bn: 'SaaS স্টার্টআপ, কর্পোরেট টিম ও আধুনিক অটোমেশন প্রত্যাশী উদ্যোক্তাদের জন্য।'
    },
    features: [
      {
        title: { en: 'Role-Based Access (RBAC)', bn: 'ভূমিকাভিত্তিক এক্সেস কন্ট্রোল' },
        desc: { en: 'Granular permissions for Super Admins, Managers, and Standard Users.', bn: 'সুপার অ্যাডমিন, ম্যানেজার ও সাধারণ ব্যবহারকারীদের জন্য আলাদা সিকিউর পারমিশন।' }
      },
      {
        title: { en: 'Subscription & Tiered Billing', bn: 'সাবস্ক্রিপশন ও বিলিং ইঞ্জিন' },
        desc: { en: 'Recurring monthly/annual member subscriptions with automated invoice generation.', bn: 'মাসিক বা বাৎসরিক মেম্বারশিপ প্ল্যান ও ইনভয়েস ম্যানেজমেন্ট।' }
      },
      {
        title: { en: 'Real-Time Analytics Dashboard', bn: 'রিয়েল-টাইম চার্ট ও অ্যানালিটিক্স' },
        desc: { en: 'Interactive data charts, KPI metrics, and instant CSV/PDF export tools.', bn: 'ব্যবসায়িক অগ্রগতি পর্যবেক্ষণে ভিজ্যুয়াল গ্রাফ ও ডাটা এক্সপোর্ট সুবিধা।' }
      },
      {
        title: { en: 'RESTful API & Webhooks', bn: 'ক্লাউড এপিআই ও ওয়েবহুকস' },
        desc: { en: 'Clean integrations with third-party tools, SMS gateways, and cloud backends.', bn: 'এসএমএস গেটওয়ে ও অন্যান্য থার্ড-পার্টি প্ল্যাটফর্মের সাথে সহজ সংযোগ।' }
      }
    ],
    technologies: ['React / JS ES6+', 'Tailwind CSS', 'Node.js / Express', 'Firebase / PostgreSQL'],
    deliveryTime: { en: '10 – 20 Days', bn: '১০ – ২০ দিন' },
    faqs: [
      {
        q: { en: 'Can the SaaS scale to thousands of daily active users?', bn: 'প্রতিদিন হাজার হাজার ইউজার ব্যবহার করলেও কি গতি ঠিক থাকবে?' },
        a: { en: 'Yes, our serverless and decoupled architecture effortlessly handles high concurrent traffic with fast database queries.', bn: 'হ্যাঁ, স্কেলেবল ক্লাউড ডাটাবেস আর্কিটেকচার যেকোনো বড় ইউজার বেস স্বাচ্ছন্দ্যে সামলাতে পারে।' }
      },
      {
        q: { en: 'Can we connect local SMS gateways like Greenweb or BulkSMS BD?', bn: 'বাংলাদেশের লোকাল এসএমএস গেটওয়ে ইন্টিগ্রেশন করা যাবে?' },
        a: { en: 'Yes, OTP verification and notification SMS can be routed through any BD or global SMS provider.', bn: 'হ্যাঁ, ওটিপি এবং অ্যালার্ট মেসেজ পাঠানোর জন্য যেকোনো দেশি-বিদেশি এসএমএস গেটওয়ে যুক্ত করা যায়।' }
      },
      {
        q: { en: 'Do you hand over clean, documented source code?', bn: 'আপনারা কি সম্পূর্ণ সোর্স কোড ও ডকুমেন্টেশন হস্তান্তর করেন?' },
        a: { en: 'Yes, complete well-commented source code with full deployment instructions is provided upon project completion.', bn: 'হ্যাঁ, সম্পূর্ণ সুসজ্জিত সোর্স কোড এবং ডেপ্লয়মেন্ট গাইড ক্লায়েন্টকে বুঝিয়ে দেওয়া হয়।' }
      }
    ],
    relatedServices: ['business', 'ecommerce', 'ai-tools']
  },
  {
    id: 'booking',
    icon: 'fa-solid fa-calendar-days',
    badge: null,
    isTopChoice: false,
    title: { en: 'Booking Website', bn: 'বুকিং ওয়েবসাইট' },
    category: { en: 'Services & Appointments', bn: 'সার্ভিস ও অ্যাপয়েন্টমেন্ট' },
    shortDescription: {
      en: 'Automated appointment scheduling for doctors, salons, consultants, and rental services.',
      bn: 'ডাক্তার, সেলুন, কনসালট্যান্ট ও রেন্টাল সেবার জন্য অন-টাইম বুকিং ও শিডিউলিং প্ল্যাটফর্ম।'
    },
    detailedDescription: {
      en: 'Streamline client bookings with automated calendar slot availability, booking fee collection, automated SMS/email reminders, and effortless reschedule options.',
      bn: 'গ্রাহকদের অনলাইনে বুকিং দেওয়া, খালি স্লট নির্বাচন, অগ্রিম ফি গ্রহণ এবং কনফার্মেশন নোটিফিকেশন পাঠানোর সম্পূর্ণ অটোমেটেড বুকিং প্ল্যাটফর্ম।'
    },
    whoItIsFor: {
      en: 'Best for diagnostic centers, dental clinics, beauty parlors, legal consultants, and vehicle rentals.',
      bn: 'ডাক্তার, ক্লিনিক, বিউটি পার্লার, অ্যাডভোকেট ও রেন্ট-এ-কার সার্ভিসের জন্য।'
    },
    features: [
      {
        title: { en: 'Live Calendar Time Slots', bn: 'লাইভ ক্যালেন্ডার ও টাইম স্লট' },
        desc: { en: 'Smart calendar preventing double bookings by locking reserved hours automatically.', bn: 'একই সময়ে একাধিক বুকিং রোধে স্বয়ংক্রিয় টাইম স্লট লকিং।' }
      },
      {
        title: { en: 'Advance Deposit Payments', bn: 'অগ্রিম বুকিং ফি গ্রহণ' },
        desc: { en: 'Collect partial or full booking fees via bKash, Nagad, or cards to minimize no-shows.', bn: 'বুকিং নিশ্চিত করতে বিকাশ বা নগদে অগ্রিম টাকা সংগ্রহের অপশন।' }
      },
      {
        title: { en: 'SMS & Email Appointment Alerts', bn: 'অটো রিমাইন্ডার নোটিফিকেশন' },
        desc: { en: 'Automated reminders sent to both service provider and client before the appointment.', bn: 'অ্যাপয়েন্টমেন্টের নির্দিষ্ট সময় পূর্বে এসএমএস ও ইমেইলে নোটিফিকেশন অ্যালার্ট।' }
      },
      {
        title: { en: 'Provider Schedule Manager', bn: 'শিডিউল ও ছুটি ম্যানেজমেন্ট' },
        desc: { en: 'Easily set available working hours, break periods, and custom holiday dates.', bn: 'অ্যাডমিন প্যানেল থেকে সাপ্তাহিক ছুটি ও কর্মঘণ্টা নির্ধারণের পূর্ণ নিয়ন্ত্রণ।' }
      }
    ],
    technologies: ['HTML5 / CSS3', 'Tailwind CSS', 'JavaScript (ES6+)', 'Firebase Realtime DB'],
    deliveryTime: { en: '4 – 7 Days', bn: '৪ – ৭ দিন' },
    faqs: [
      {
        q: { en: 'Can customers pick specific staff members or doctors?', bn: 'গ্রাহক কি নির্দিষ্ট ডাক্তার বা সার্ভিস কর্মী পছন্দ করতে পারবে?' },
        a: { en: 'Yes, multi-provider scheduling lets customers select their preferred expert and their exact open calendar.', bn: 'হ্যাঁ, আলাদা বিশেষজ্ঞ নির্বাচন করে তাদের ব্যক্তিগত শিডিউল দেখে বুকিং করা যায়।' }
      },
      {
        q: { en: 'Can the client cancel or reschedule their booking?', bn: 'গ্রাহক কি নিজে বুকিং বাতিল বা পরিবর্তন করতে পারবে?' },
        a: { en: 'Yes, clients can reschedule according to your custom cancellation and reschedule policy.', bn: 'হ্যাঁ, আপনার নির্ধারিত নিয়মানুযায়ী গ্রাহক নির্দিষ্ট সময় পূর্বে রিশিডিউল করতে পারবে।' }
      },
      {
        q: { en: 'Will the admin receive instant WhatsApp or email alerts?', bn: 'বুকিং হওয়ার সাথে সাথে কি অ্যাডমিন অ্যালার্ট পাবেন?' },
        a: { en: 'Yes, instant booking confirmations are routed straight to your phone and email.', bn: 'হ্যাঁ, প্রতিটি নতুন বুকিংয়ের সাথে সাথে বিস্তারিত মেসেজ অ্যাডমিনের কাছে পৌঁছে যায়।' }
      }
    ],
    relatedServices: ['business', 'webapp-saas', 'landing']
  },
  {
    id: 'marketplace',
    icon: 'fa-solid fa-store',
    badge: null,
    isTopChoice: false,
    title: { en: 'Marketplace Website', bn: 'মার্কেটপ্লেস ওয়েবসাইট' },
    category: { en: 'Multi-Vendor Ecosystem', bn: 'মাল্টি-ভেন্ডর ইকোসিস্টেম' },
    shortDescription: {
      en: 'Multi-vendor marketplace platform enabling sellers to list products and earn commission.',
      bn: 'একাধিক বিক্রেতা (Vendor) যুক্ত হয়ে পণ্য বিক্রি এবং কমিশন অর্জনের পূর্ণাঙ্গ মার্কেটপ্লেস।'
    },
    detailedDescription: {
      en: 'Build your own multi-seller store like Daraz or Amazon. Independent vendors manage their own shops and stock, while the site owner automatically collects commissions on every completed order.',
      bn: 'দারাজ বা অ্যামাজনের মতো বিশাল মাল্টি-ভেন্ডর প্ল্যাটফর্ম, যেখানে বিক্রেতারা নিজস্ব প্যানেল থেকে প্রোডাক্ট বিক্রি করবেন এবং আপনি প্রতিটি সেলস থেকে নির্দিষ্ট কমিশন লাভ করবেন।'
    },
    whoItIsFor: {
      en: 'Designed for retail syndicates, regional shopping hubs, niche craft marketplaces, and B2B portals.',
      bn: 'আঞ্চলিক শপিং হাব, পাইকারি বাজার ও মাল্টি-ভেন্ডর স্টার্টআপের জন্য।'
    },
    features: [
      {
        title: { en: 'Dedicated Vendor Portals', bn: 'পৃথক সেলার ড্যাশবোর্ড' },
        desc: { en: 'Each shop gets a clean portal to upload items, track inventory, and review payouts.', bn: 'প্রতিটি বিক্রেতার জন্য আলাদা প্রোডাক্ট আপলোড ও সেলস ট্র্যাক করার প্যানেল।' }
      },
      {
        title: { en: 'Automated Commission Engine', bn: 'স্বয়ংক্রিয় কমিশন হিসাব' },
        desc: { en: 'Define marketplace cut percentages and automate vendor disbursement reports.', bn: 'প্রতিটি অর্ডারে প্ল্যাটফর্ম মালিকের মুনাফা ও সেলারের প্রাপ্য অটো ক্যালকুলেশন।' }
      },
      {
        title: { en: 'Verified Reviews & Ratings', bn: 'রিভিউ ও সেলার রেটিং' },
        desc: { en: 'Transparent customer feedback system boosting buyer confidence.', bn: 'আসল ক্রেতাদের রেটিং ও ছবিসহ রিভিউ দেওয়ার বিশ্বস্ত মাধ্যম।' }
      },
      {
        title: { en: 'Centralized Admin Oversight', bn: 'মাস্টার অ্যাডমিন কন্ট্রোল' },
        desc: { en: 'Approve vendor applications, moderate product listings, and resolve disputes.', bn: 'সেলারদের অনুমোদন, প্রোডাক্ট যাচাই ও সার্বিক লেনদেন তদারকির সুপার প্যানেল।' }
      }
    ],
    technologies: ['React / JS ES6+', 'Tailwind CSS', 'Node.js / Express', 'MongoDB / Firebase'],
    deliveryTime: { en: '10 – 18 Days', bn: '১০ – ১৮ দিন' },
    faqs: [
      {
        q: { en: 'Can each seller request payouts to their bank or bKash?', bn: 'সেলাররা কি তাদের বিক্রির টাকা সরাসরি ব্যাংক বা বিকাশে তুলতে পারবে?' },
        a: { en: 'Yes, vendors submit withdrawal requests which admins can verify and disburse with clear transaction logs.', bn: 'হ্যাঁ, বিক্রেতারা উইথড্র রিকোয়েস্ট পাঠাতে পারে এবং অ্যাডমিন অনুমোদন দিয়ে তা সম্পন্ন করতে পারেন।' }
      },
      {
        q: { en: 'Can administrators review products before they go live?', bn: 'সেলার কোনো প্রোডাক্ট দিলে অ্যাডমিন যাচাই করতে পারবে?' },
        a: { en: 'Yes, an optional moderation workflow prevents unauthorized or counterfeit items from publishing without review.', bn: 'হ্যাঁ, অ্যাডমিনের অনুমোদন ছাড়া কোনো পণ্য লাইভ না হওয়ার সুরক্ষা ব্যবস্থা থাকে।' }
      },
      {
        q: { en: 'Does it support multi-item checkout from different vendors?', bn: 'একসাথে বিভিন্ন সেলারের পণ্য একই কার্টে কেনা যাবে?' },
        a: { en: 'Yes, split shipping calculation and individual vendor order fulfillment are fully supported.', bn: 'হ্যাঁ, কার্টে বিভিন্ন সেলারের পণ্য থাকলেও নির্ভুলভাবে ডেলিভারি ও অর্ডার ভাগ হয়ে যায়।' }
      }
    ],
    relatedServices: ['ecommerce', 'webapp-saas', 'business']
  },
  {
    id: 'forum',
    icon: 'fa-solid fa-comments',
    badge: null,
    isTopChoice: false,
    title: { en: 'Forum / Community Website', bn: 'ফোরাম / কমিউনিটি ওয়েবসাইট' },
    category: { en: 'Discussions & Knowledge Hub', bn: 'আলোচনা ও নলেজ হাব' },
    shortDescription: {
      en: 'Discussion board and question-answer forum with badges, voting, and topic moderation.',
      bn: 'প্রশ্নোত্তর, সমস্যা সমাধান, ভোটিং এবং আলোচনা সভার জন্য আধুনিক ডিসকাশন ফোরাম।'
    },
    detailedDescription: {
      en: 'Engage your audience with a feature-packed forum where users ask questions, share answers, upvote helpful responses, earn rank badges, and search discussions instantly.',
      bn: 'ব্যবহারকারীদের প্রযুক্তি, শিক্ষা বা নির্দিষ্ট বিষয়ে আলোচনা, আপভোট/ডাউনভোট, ব্যাজ অর্জন ও পারস্পরিক সমস্যা সমাধানের প্রাণবন্ত অনলাইন ফোরাম।'
    },
    whoItIsFor: {
      en: 'Ideal for tech communities, developer groups, gaming hubs, support centers, and student circles.',
      bn: 'প্রযুক্তিবিদ, শিক্ষার্থী, গেমিং গ্রুপ ও কমিউনিটি সাপোর্ট হাবের জন্য।'
    },
    features: [
      {
        title: { en: 'Categorized Thread Discussions', bn: 'থ্রেড ও ক্যাটাগরি ভিত্তিক আলোচনা' },
        desc: { en: 'Organize posts into structured channels, tags, and searchable topics.', bn: 'সুনির্দিষ্ট টপিক ও ট্যাগের অধীনে সুবিন্যস্ত প্রশ্নোত্তর আয়োজন।' }
      },
      {
        title: { en: 'Upvoting & Best Answer Marker', bn: 'আপভোট ও সেরা সমাধান নির্বাচন' },
        desc: { en: 'Highlight verified solutions at the top of threads based on community upvotes.', bn: 'উপকারী উত্তরের জন্য আপভোট দেওয়া ও সেরা উত্তর পিন করে রাখার সুবিধা।' }
      },
      {
        title: { en: 'Gamified Badges & Reputation', bn: 'মেম্বার র‍্যাংক ও ব্যাজ সিস্টেম' },
        desc: { en: 'Reward active contributors with custom trust badges and leaderboards.', bn: 'সক্রিয় সদস্যদের পয়েন্ট, বিশেষ ব্যাজ ও লিডারবোর্ডে এগিয়ে থাকার সুযোগ।' }
      },
      {
        title: { en: 'Community Moderation Tools', bn: 'মডারেশন ও স্প্যাম প্রতিরোধ' },
        desc: { en: 'Flagging mechanisms, spam filters, and moderator roles to maintain polite discourse.', bn: 'স্প্যাম প্রতিরোধ এবং নিয়মনীতি রক্ষায় বিশেষ মডারেটর এক্সেস।' }
      }
    ],
    technologies: ['HTML5 / CSS3', 'Tailwind CSS', 'JavaScript (ES6+)', 'Firebase Firestore'],
    deliveryTime: { en: '5 – 9 Days', bn: '৫ – ৯ দিন' },
    faqs: [
      {
        q: { en: 'Can we stop spam bots and fake registrations?', bn: 'স্প্যাম বা ভুয়া একাউন্ট তৈরি বন্ধ করার উপায় আছে?' },
        a: { en: 'Yes, email verification, reCAPTCHA, and rate limiting protect registration and posting workflows.', bn: 'হ্যাঁ, ইমেইল ভেরিফিকেশন ও স্প্যাম গার্ডের মাধ্যমে ভুয়া ইউজার প্রতিরোধ করা হয়।' }
      },
      {
        q: { en: 'Does the forum support code syntax highlighting?', bn: 'কোড লেখার জন্য কি সিনট্যাক্স হাইলাইটিং রয়েছে?' },
        a: { en: 'Yes, code formatting for all popular programming languages is included for tech communities.', bn: 'হ্যাঁ, প্রোগ্রামিং কোড সুন্দরভাবে দেখানোর জন্য কোড ব্লকের সুবিধা রয়েছে।' }
      },
      {
        q: { en: 'Can users receive notifications when replied to?', bn: 'পোস্টে কেউ রিপ্লাই দিলে ইউজার কি জানতে পারবে?' },
        a: { en: 'Yes, real-time alert bells and email notifications inform users of new replies.', bn: 'হ্যাঁ, কমেন্ট বা মেনশন করার সাথে সাথে তাৎক্ষণিক নোটিফিকেশন পৌঁছে যায়।' }
      }
    ],
    relatedServices: ['social', 'blog', 'webapp-saas']
  },
  {
    id: 'entertainment',
    icon: 'fa-solid fa-film',
    badge: null,
    isTopChoice: false,
    title: { en: 'Entertainment Website', bn: 'এন্টারটেইনমেন্ট ওয়েবসাইট' },
    category: { en: 'Media Streaming & Galleries', bn: 'মিডিয়া স্ট্রিমিং ও গ্যালারি' },
    shortDescription: {
      en: 'Video, audio streaming, or gallery website with fast media playback and modern dark UI.',
      bn: 'ভিডিও প্রিমিয়ার, অডিও প্লেলিস্ট, ফটো গ্যালারি ও বিনোদনের জন্য হাই-স্পিড ওয়েবসাইট।'
    },
    detailedDescription: {
      en: 'Visually rich entertainment website featuring a modern cinematic dark theme, video playlist embeds, audio players, media categorizations, and user bookmarking.',
      bn: 'ভিডিও স্ট্রিমিং ক্যাটালগ, অডিও মিডিয়া প্লেয়ার, ফটো গ্যালারি ও সিনেমাটিক ডার্ক লুক সমৃদ্ধ প্রিমিয়াম বিনোদন প্ল্যাটফর্ম।'
    },
    whoItIsFor: {
      en: 'Built for content creators, musicians, indie filmmakers, podcast hosts, and photography studios.',
      bn: 'ভিডিও ক্রিয়েটর, মিউজিশিয়ান, পডকাস্টার ও মিডিয়া এজেন্সির জন্য।'
    },
    features: [
      {
        title: { en: 'Custom Responsive Players', bn: 'কাস্টম মিডিয়া প্লেয়ার' },
        desc: { en: 'Smooth playback supporting YouTube, Vimeo, direct MP4 videos, and MP3 audio streams.', bn: 'বাফারিং ছাড়া দ্রুতগতির অডিও ও ভিডিও প্লেব্যাকের সুব্যবস্থা।' }
      },
      {
        title: { en: 'Cinematic Dark Mode Design', bn: 'সিনেমাটিক ডার্ক থিম' },
        desc: { en: 'Luxury high-contrast layout built specifically for immersive entertainment viewing.', bn: 'চোখের প্রশান্তির জন্য আধুনিক ও লাক্সারি ডার্ক মোড ডিজাইন।' }
      },
      {
        title: { en: 'Watchlist & Bookmarks', bn: 'ওয়াচলিস্ট ও বুকমার্ক' },
        desc: { en: 'Allow users to save videos, tracks, or photo albums into personal collections.', bn: 'পছন্দের ভিডিও বা গান পরবর্তীতে দেখার জন্য সেভ করার সুবিধা।' }
      },
      {
        title: { en: 'Rich Genre & Series Categories', bn: 'জনরা ও সিরিজ ক্যাটাগরি' },
        desc: { en: 'Sort media effortlessly across genres, release years, artists, and playlists.', bn: 'নাটক, গান বা ভিডিওগুলো পর্ব ও ক্যাটাগরি অনুযায়ী সাজানোর সিস্টেম।' }
      }
    ],
    technologies: ['HTML5 / CSS3', 'Tailwind CSS', 'JavaScript (ES6+)', 'Cloudinary / Firebase'],
    deliveryTime: { en: '4 – 8 Days', bn: '৪ – ৮ দিন' },
    faqs: [
      {
        q: { en: 'Will video streaming load fast on slow mobile connections?', bn: 'কমগতির মোবাইলেও কি ভিডিও সহজে চলবে?' },
        a: { en: 'Yes, dynamic adaptive bitrate delivery and CDN optimization ensure instant buffer-free playback.', bn: 'হ্যাঁ, আধুনিক সিডিএন ক্যাশিং ব্যবহারের ফলে যেকোনো নেটওয়ার্কে দ্রুত বাফার হয়।' }
      },
      {
        q: { en: 'Can I monetize with video advertisements?', bn: 'ভিডিওর মাঝে বা সাইটে কি বিজ্ঞাপন বসানো যাবে?' },
        a: { en: 'Yes, ad containers and sponsored banner zones are engineered for high viewability.', bn: 'হ্যাঁ, স্পনসর ব্যানার ও ভিডিও অ্যাড বসানোর জন্য রেডি স্লট রাখা হয়।' }
      },
      {
        q: { en: 'Can I embed playlists from YouTube or Spotify?', bn: 'ইউটিউব বা স্পটিফাইয়ের প্লেলিস্ট সরাসরি শো করা যাবে?' },
        a: { en: 'Yes, official embeds from major platforms integrate cleanly without slow down.', bn: 'হ্যাঁ, ইউটিউব, সাউন্ডক্লাউড বা স্পটিফাইয়ের ট্র্যাক সরাসরি যুক্ত করা যায়।' }
      }
    ],
    relatedServices: ['news', 'blog', 'social']
  },
  {
    id: 'landing',
    icon: 'fa-solid fa-grip',
    badge: null,
    isTopChoice: false,
    title: { en: 'Landing Page', bn: 'ল্যান্ডিং পেজ' },
    category: { en: 'Sales & High-Converting Campaigns', bn: 'সেলস ও হাই-কনভার্সন ক্যাম্পেইন' },
    shortDescription: {
      en: 'Single-page high-converting product sales page or promotional marketing campaign.',
      bn: 'পণ্য বিক্রি, সার্ভিস অফার বা স্পেশাল ক্যাম্পেইনের জন্য সিঙ্গল পেজ আকর্ষণীয় ল্যান্ডিং পেজ।'
    },
    detailedDescription: {
      en: 'Designed with a single clear target: MAXIMIZING CONVERSIONS. Perfect for single-product sales, mobile app download promotions, webinar signups, and high-ROI advertising campaigns.',
      bn: 'ফেসবুক বা গুগল অ্যাডসের মাধ্যমে পণ্য ও সেবা দ্রুত বিক্রির জন্য আকর্ষণীয় হেডলাইন, অফার টাইমার, প্রোডাক্ট শোকেস ও এক-ক্লিকে অর্ডার ফর্ম সহ ল্যান্ডিং পেজ।'
    },
    whoItIsFor: {
      en: 'Ideal for e-commerce entrepreneurs running Facebook Ads, product launches, and digital marketers.',
      bn: 'ফেসবুক বুস্টিং করা অনলাইন শপ, কোর্স বিক্রেতা ও ডিজিটাল মার্কেটারদের জন্য।'
    },
    features: [
      {
        title: { en: 'Urgency & Countdown Timers', bn: 'লাইভ অফার কাউন্টডাউন' },
        desc: { en: 'Drive immediate action with animated limited-time discount clocks.', bn: 'সীমিত সময়ের স্পেশাল অফার বোঝাতে আকর্ষণীয় কাউন্টডাউন টাইমার।' }
      },
      {
        title: { en: 'One-Click Fast Checkout Form', bn: 'সহজ এক-ক্লিকে অর্ডার ফর্ম' },
        desc: { en: 'Frictionless order submission connected directly to WhatsApp, email, or database.', bn: 'গ্রাহকের ঝামেলাহীন সরাসরি নাম ও ঠিকানা দিয়ে অর্ডারের সুযোগ।' }
      },
      {
        title: { en: 'Persuasive Social Proof', bn: 'রিভিউ ও কাস্টমার গ্যালারি' },
        desc: { en: 'Highlight customer satisfaction screenshots, ratings, and video reviews.', bn: 'ক্রেতাদের আসল ছবি, রিভিউ ও ভিডিও প্রমাণ উপস্থাপনের সেকশন।' }
      },
      {
        title: { en: 'Meta Pixel & Tracking Ready', bn: 'মেটা পিক্সেল ও ট্র্যাকিং রেডি' },
        desc: { en: 'Pre-configured Facebook Pixel, Google Tag, and conversion event triggers.', bn: 'ফেসবুক পিক্সেল ও কনভার্সন এপিআই এর সাথে সরাসরি কানেক্টেড।' }
      }
    ],
    technologies: ['HTML5 / CSS3', 'Tailwind CSS', 'JavaScript (ES6+)', 'Firebase / REST API'],
    deliveryTime: { en: '1 – 3 Days', bn: '১ – ৩ দিন' },
    faqs: [
      {
        q: { en: 'Can orders be received directly on WhatsApp?', bn: 'অর্ডারগুলো কি সরাসরি হোয়াটসঅ্যাপে পাওয়া যাবে?' },
        a: { en: 'Yes, when a customer submits the form, their complete name, phone, address, and quantity are forwarded directly to your WhatsApp.', bn: 'হ্যাঁ, কাস্টমার অর্ডার সাবমিট করলেই সম্পূর্ণ ঠিকানা সহ আপনার হোয়াটসঅ্যাপে অটো মেসেজ চলে যাবে।' }
      },
      {
        q: { en: 'How fast does the landing page load?', bn: 'ল্যান্ডিং পেজটি কত দ্রুত লোড হবে?' },
        a: { en: 'Built with pure static code, the page opens in less than a second on 4G phones, preventing ad spend bounce rate.', bn: 'এক সেকেন্ডেরও কম সময়ে লোড হয়, যাতে বিজ্ঞাপনের ভিজিটর ফিরে না যায়।' }
      },
      {
        q: { en: 'Can I track Facebook Pixel Purchase events?', bn: 'ফেসবুক পিক্সেলের Purchase ইভেন্ট ট্র্যাক হবে?' },
        a: { en: 'Yes, we fire accurate ViewContent, InitiateCheckout, and Purchase events on order submission.', bn: 'হ্যাঁ, নির্ভুল কনভার্সন ট্র্যাকিংয়ের জন্য সকল পিক্সেল ইভেন্ট সেট করে দেওয়া হয়।' }
      }
    ],
    relatedServices: ['ecommerce', 'business', 'portfolio']
  },
  {
    id: 'government-ngo',
    icon: 'fa-solid fa-landmark',
    badge: null,
    isTopChoice: false,
    title: { en: 'Government / NGO Website', bn: 'সরকারী / এনজিও ওয়েবসাইট' },
    category: { en: 'Public & Social Welfare', bn: 'জনকল্যাণ ও সামাজিক সংস্থা' },
    shortDescription: {
      en: 'Secure, accessible, and compliant official portal for non-profits, foundations, and public orgs.',
      bn: 'এনজিও, ফাউন্ডেশন, ক্লাব ও সামাজিক সংস্থার প্রাতিষ্ঠানিক তথ্য ও অনুদান সংগ্রহের নিরাপদ প্ল্যাটফর্ম।'
    },
    detailedDescription: {
      en: 'Accessible, clean, and highly secure web portal for non-profit organizations, charities, voluntary clubs, and civic institutions with project showcases, impact statistics, and donation channels.',
      bn: 'এনজিও, সমাজসেবামূলক প্রতিষ্ঠান বা ট্রাস্টের চলমান কার্যক্রম, বাৎসরিক অডিট রিপোর্ট, মেম্বার ডিরেক্টরি এবং স্বচ্ছ অনুদান (Donation) সংগ্রহের অফিসিয়াল ওয়েবসাইট।'
    },
    whoItIsFor: {
      en: 'Crafted for charitable trusts, voluntary foundations, welfare societies, and community organizations.',
      bn: 'চ্যারিটি সংস্থা, সেবামূলক ফাউন্ডেশন, যুব ক্লাব ও জনকল্যাণমূলক প্রতিষ্ঠানের জন্য।'
    },
    features: [
      {
        title: { en: 'Transparent Donation Channels', bn: 'স্বচ্ছ অনলাইন অনুদান গ্রহণ' },
        desc: { en: 'Facilitate humanitarian donations with local bKash, Nagad, and bank details.', bn: 'বিকাশ, নগদ বা ব্যাংক একাউন্টে স্বচ্ছভাবে অনুদান সংগ্রহের ব্যবস্থা।' }
      },
      {
        title: { en: 'Impact & Project Showcase', bn: 'কার্যক্রম ও সফলতার চিত্র' },
        desc: { en: 'Showcase humanitarian drives, health campaigns, and beneficiary counters.', bn: 'কার্যক্রমের ছবি, ভিডিও এবং উপকৃত মানুষের সংখ্যা সুন্দরভাবে তুলে ধরা।' }
      },
      {
        title: { en: 'Audited PDF Archive', bn: 'প্রকাশনা ও অডিট রিপোর্ট' },
        desc: { en: 'Public repository for downloadable annual audits, newsletters, and constitution files.', bn: 'বাৎসরিক আর্থিক বিবরণী ও অডিট রিপোর্ট ডাউনলোডের আর্কাইভ।' }
      },
      {
        title: { en: 'Executive Member Directory', bn: 'পরিচালনা পর্ষদ ও মেম্বার তালিকা' },
        desc: { en: 'Structured directory of governing bodies, trustees, and active volunteers.', bn: 'প্রতিষ্ঠানের ট্রাস্টি বোর্ড ও স্বেচ্ছাসেবকদের পূর্ণ পরিচিতি।' }
      }
    ],
    technologies: ['HTML5 / CSS3', 'Tailwind CSS', 'JavaScript (ES6+)', 'Firebase / Node.js'],
    deliveryTime: { en: '4 – 7 Days', bn: '৪ – ৭ দিন' },
    faqs: [
      {
        q: { en: 'Is the portal accessible on all screen sizes and speeds?', bn: 'সাইটটি কি প্রত্যন্ত এলাকা থেকেও সহজে দেখা যাবে?' },
        a: { en: 'Yes, the lightweight architecture ensures instant access across basic smartphones and slower rural network speeds.', bn: 'হ্যাঁ, কম ব্যান্ডউইথেও অত্যন্ত দ্রুত ও পরিষ্কারভাবে লোড হওয়ার নিশ্চয়তা থাকে।' }
      },
      {
        q: { en: 'Can donors download payment receipts or certificates?', bn: 'দাতারা কি অনুদানের রসিদ সংগ্রহ করতে পারবেন?' },
        a: { en: 'Yes, customized acknowledgement screens and receipts can be provided upon donation submission.', bn: 'হ্যাঁ, অনুদান সম্পন্ন হওয়ার পর প্রত্যয়নপত্র বা কনফার্মেশন স্লিপ দেওয়ার সুবিধা রাখা যায়।' }
      },
      {
        q: { en: 'Does it meet official institutional security standards?', bn: 'এটি কি প্রাতিষ্ঠানিক তথ্যের সম্পূর্ণ নিরাপত্তা প্রদান করে?' },
        a: { en: 'Yes, HTTPS encryption, zero SQL vulnerabilities, and protected asset hosting keep institutional data safe.', bn: 'হ্যাঁ, আধুনিক এনক্রিপশন ও সাইবার সিকিউরিটি মেনে এটি অত্যন্ত সুরক্ষিত রাখা হয়।' }
      }
    ],
    relatedServices: ['business', 'educational', 'landing']
  },
  {
    id: 'ai-tools',
    icon: 'fa-solid fa-robot',
    badge: null,
    isTopChoice: false,
    title: { en: 'AI Website / Tools', bn: 'এআই ওয়েবসাইট ও টুলস' },
    category: { en: 'Artificial Intelligence & Smart Automation', bn: 'কৃত্রিম বুদ্ধিমত্তা ও স্মার্ট অটোমেশন' },
    shortDescription: {
      en: 'Web platform integrated with OpenAI ChatGPT, Gemini, or custom AI prompt generators.',
      bn: 'ওপেনএআই (ChatGPT), জেমিনি বা কাস্টম এআই প্রম্পট চালিত আধুনিক ওয়েব অ্যাপ্লিকেশন।'
    },
    detailedDescription: {
      en: 'Bring cutting-edge Artificial Intelligence capabilities into your web app. Automated text generation, smart customer chatbots, AI image tools, and automated content translation powered by modern LLMs.',
      bn: 'আপনার ওয়েবসাইটে স্মার্ট এআই চ্যাটবট, কন্টেন্ট রাইটিং এআই টুল, ছবি তৈরি কিংবা স্বয়ংক্রিয় বাংলা-ইংরেজি অনুবাদ সলিউশন সংযুক্তকরণের আধুনিক প্ল্যাটফর্ম।'
    },
    whoItIsFor: {
      en: 'Built for forward-thinking startups, content agencies, productivity platforms, and customer service teams.',
      bn: 'এআই উদ্যোক্তা, ডিজিটাল এজেন্সি ও অটোমেশন প্রিয় উদ্ভাবকদের জন্য।'
    },
    features: [
      {
        title: { en: 'OpenAI & Gemini API Integration', bn: 'ওপেনএআই ও জেমিনি এপিআই' },
        desc: { en: 'Direct integration with GPT-4o, Gemini 1.5, and Claude models for intelligent generation.', bn: 'সর্বাধুনিক এআই মডেলগুলোর সাথে সরাসরি নিরাপদ এপিআই কানেকশন।' }
      },
      {
        title: { en: 'Custom Task Prompt Workflows', bn: 'কাস্টম এআই প্রম্পট টেমপ্লেট' },
        desc: { en: 'Pre-engineered prompt pipelines for academic writing, code generation, and business analysis.', bn: 'আর্টিকেল লেখা, কোডিং বা ব্যবসায়িক তথ্যের জন্য রেডিমেড ওয়ার্কফ্লো।' }
      },
      {
        title: { en: 'Usage Credits & Token Management', bn: 'টোকেন ও ক্রেডিট কন্ট্রোল' },
        desc: { en: 'Track user queries, manage daily free limits, and handle subscription access.', bn: 'ইউজারদের দৈনিক ব্যবহার সীমা বা পেইড সাবস্ক্রিপশন টোকেন পরিচালনা।' }
      },
      {
        title: { en: 'Streaming Chat Interface', bn: 'মসৃণ স্ট্রিমিং চ্যাট ইউআই' },
        desc: { en: 'Real-time typewriter streaming responses identical to ChatGPT for exceptional UX.', bn: 'ChatGPT-এর মতো টাইপরাইটার স্টাইলে রিয়েল-টাইম উত্তর প্রদর্শনের ব্যবস্থা।' }
      }
    ],
    technologies: ['React / JS ES6+', 'Tailwind CSS', 'OpenAI API / Gemini SDK', 'Node.js / Firebase'],
    deliveryTime: { en: '5 – 10 Days', bn: '৫ – ১০ দিন' },
    faqs: [
      {
        q: { en: 'Are our API keys kept completely secure from public exposure?', bn: 'আমাদের এপিআই কি (API Key) কি সুরক্ষিত থাকবে?' },
        a: { en: 'Yes, all AI requests are proxied via secure backend cloud functions; private keys are never exposed on client browsers.', bn: 'হ্যাঁ, সিকিউর ব্যাকএন্ড ক্লাউড ফাংশনের মাধ্যমে এপিআই কি নিরাপদে সংরক্ষণ করা হয়।' }
      },
      {
        q: { en: 'Can the AI understand and respond in natural Bengali?', bn: 'এআই কি শুদ্ধ বাংলায় কথা বলতে ও উত্তর দিতে পারে?' },
        a: { en: 'Yes, modern GPT-4o and Gemini models have excellent bilingual proficiency in both natural Bengali and English.', bn: 'হ্যাঁ, বাংলা ও ইংরেজি উভয় ভাষায় এটি চমৎকার ও সাবলীলভাবে উত্তর দিতে সক্ষম।' }
      },
      {
        q: { en: 'Can we monetize access through user subscriptions?', bn: 'ইউজারদের সাবস্ক্রিপশনের মাধ্যমে কি আয় করা যাবে?' },
        a: { en: 'Yes, users can purchase monthly credits or unlock premium models via integrated payment gateways.', bn: 'হ্যাঁ, নির্দিষ্ট ক্রেডিট বা মাসিক মেম্বারশিপের মাধ্যমে সার্ভিস মনিটাইজ করা যায়।' }
      }
    ],
    relatedServices: ['webapp-saas', 'business', 'educational']
  },
  {
    id: 'custom',
    icon: 'fa-solid fa-circle-question',
    badge: null,
    isTopChoice: false,
    title: { en: 'Others (Custom Project)', bn: 'অন্যান্য (কাস্টম প্রজেক্ট)' },
    category: { en: 'Tailored Software Architecture', bn: 'কাস্টম সফটওয়্যার ইঞ্জিনিয়ারিং' },
    shortDescription: {
      en: 'Bespoke web applications, custom API integrations, or unique digital idea implementation.',
      bn: 'আপনার যেকোনো স্বতন্ত্র আইডিয়া, অনন্য কাস্টম ওয়েব অ্যাপ বা এপিআই তৈরির বিশেষ সেবা।'
    },
    detailedDescription: {
      en: 'Have an innovative startup concept, non-standard digital workflow, or unique project idea? Any legal, positive, and productive custom idea can be architected and built from scratch with clean handcrafted code. Describe your vision to us!',
      bn: 'আপনার কাছে কি কোনো আনকমন বা ব্যতিক্রমী বিজনেস আইডিয়া আছে? যেকোনো বৈধ, ইতিবাচক ও সৃজনশীল প্রজেক্টকে বাস্তবে রূপ দিতে আমরা প্রস্তুত। আপনার আইডিয়া আমাদের কাছে বিস্তারিত বর্ণনা করুন!'
    },
    whoItIsFor: {
      en: 'Perfect for innovators, niche business owners, researchers, and creators with unique specifications.',
      bn: 'ব্যতিক্রমী আইডিয়ার অধিকারী উদ্যোক্তা, উদ্ভাবক ও গবেষকদের জন্য।'
    },
    features: [
      {
        title: { en: '100% Handcrafted Code', bn: '১০০% কাস্টম কোডিং' },
        desc: { en: 'No rigid pre-made templates; every module is coded specifically around your requirements.', bn: 'কোনো ধরাবাঁধা সীমাবদ্ধতা নেই; আপনার নির্দিষ্ট চাহিদা অনুযায়ী সম্পূর্ণ কোড করা হয়।' }
      },
      {
        title: { en: 'Scalable Modular Stack', bn: 'ভবিষ্যত-বান্ধব স্কেলেবল আর্কিটেকচার' },
        desc: { en: 'Built cleanly so features can be expanded as your user base and business grows.', bn: 'ব্যবসা বাড়ার সাথে সাথে পরবর্তীতে নতুন ফিচার যোগ করার চমৎকার সুযোগ।' }
      },
      {
        title: { en: 'Free Architecture Consultation', bn: 'ফ্রি টেকনিক্যাল পরামর্শ' },
        desc: { en: 'Expert guidance on technical stack feasibility, milestones, and deployment strategy.', bn: 'সঠিক প্রযুক্তি নির্বাচন ও প্রজেক্ট প্ল্যানিংয়ের জন্য সম্পূর্ণ বিনামূল্যের পরামর্শ।' }
      },
      {
        title: { en: 'Strict Ethical Commitment', bn: 'কঠোর নৈতিক অঙ্গীকার' },
        desc: { en: 'We only build productive, positive, and strictly legal platforms with full data privacy.', bn: 'আমরা শুধুমাত্র সৎ, আইনি ও সমাজের জন্য কল্যাণকর প্ল্যাটফর্ম তৈরিতে প্রতিশ্রুতিবদ্ধ।' }
      }
    ],
    technologies: ['Custom Web Stack', 'Tailwind / Modern CSS', 'JavaScript / Node.js', 'Firebase / SQL'],
    deliveryTime: { en: 'Custom Schedule', bn: 'আলোচনা সাপেক্ষে' },
    faqs: [
      {
        q: { en: 'How do I start a custom project discussion?', bn: 'আমি কীভাবে আমার কাস্টম আইডিয়া নিয়ে আলোচনা শুরু করব?' },
        a: { en: 'Click "Order This Service" or "Chat With Us" to describe your features; our developer will review your scope and provide a tailored plan.', bn: '"Order This Service" বা "Chat With Us" বাটনে ক্লিক করে আপনার ভাবনা জানান; আমরা বিস্তারিত আলোচনা করে প্ল্যান তৈরি করে দেব।' }
      },
      {
        q: { en: 'Do you sign Non-Disclosure Agreements (NDAs)?', bn: 'আপনারা কি আইডিয়ার গোপনীয়তা বজায় রাখেন?' },
        a: { en: 'Yes, your proprietary project concept, architecture, and business logic remain strictly confidential.', bn: 'হ্যাঁ, আপনার প্রজেক্টের প্রতিটি তথ্য ও আইডিয়ার সর্বোচ্চ গোপনীয়তা রক্ষা করা হয়।' }
      },
      {
        q: { en: 'What types of projects are not accepted?', bn: 'কোন ধরনের প্রজেক্ট আপনারা গ্রহণ করেন না?' },
        a: { en: 'Under our Strict Ethical Commitment Policy, we never accept gambling, betting, adult, or illegal projects.', bn: 'আমাদের নৈতিক নীতিমালা অনুযায়ী কোনো প্রকার জুয়া, বেটিং, অ্যাডাল্ট বা বেআইনি সাইটের কাজ গ্রহণ করা হয় না।' }
      }
    ],
    relatedServices: ['webapp-saas', 'business', 'ecommerce']
  }
];

export const VALID_SERVICE_SLUGS = [
  'business', 'ecommerce', 'portfolio', 'blog', 'news', 'educational',
  'social', 'webapp-saas', 'booking', 'marketplace', 'forum',
  'entertainment', 'landing', 'government-ngo', 'ai-tools', 'custom'
];

export function getServiceBySlug(slug) {
  if (!slug) return null;
  const cleanSlug = String(slug).trim().toLowerCase();
  return servicesData.find(s => s.id === cleanSlug) || null;
}

// Admin-edited service names and descriptions (waits at most 2.5s)
try {
  const snap = await Promise.race([getDoc(doc(db, 'siteConfig', 'main')), new Promise((r) => setTimeout(r, 2500))]);
  for (const [id, o] of Object.entries(snap?.data()?.serviceOverrides || {})) {
    const s = servicesData.find((x) => x.id === id);
    if (!s) continue;
    for (const field of ['title', 'shortDescription', 'detailedDescription', 'deliveryTime']) {
      if (typeof s[field] !== 'object') continue;
      for (const lang of ['en', 'bn']) if (o[field]?.[lang]) s[field][lang] = o[field][lang].replace(/[<>]/g, '');
    }
  }
} catch (e) { console.warn('Service overrides not loaded', e); }
