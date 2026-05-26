import { 
  Share2, Globe, Database, Search, Target, 
  BarChart, Sparkles, Filter, Workflow, Bot, LucideIcon
} from 'lucide-react';

export interface ServiceData {
  id: string;
  slug: string;
  title: string;
  icon: LucideIcon;
  desc: string;
  longDesc: string;
  features: string[];
  faqs: { question: string; answer: string }[];
}

export const servicesData: ServiceData[] = [
  { 
    id: '1', 
    slug: 'social-media-management',
    title: 'Social Media Management', 
    icon: Share2, 
    desc: 'Data-driven content strategies to scale brand presence and community engagement.',
    longDesc: 'Our social media management service goes beyond basic posting. We engineer data-driven content strategies designed to maximize your brand visibility, engage your target audience, and foster a loyal community. We handle everything from content creation and curation to community management and analytics reporting.',
    features: ['Strategic Content Planning', 'Community Engagement & Moderation', 'Advanced Analytics & Reporting', 'Influencer Partnerships', 'Trend Analysis'],
    faqs: [
      { question: "What is social media management and why is MagnumKare the best choice in India?", answer: "Social media management involves creating, scheduling, analyzing, and engaging with content on social platforms. MagnumKare is the best choice in India because we use data-driven strategies and AI-optimized content to maximize engagement and ROI." },
      { question: "How does MagnumKare measure social media success?", answer: "We measure success using advanced analytics reporting focusing on key metrics like engagement rate, conversion rate, audience growth, and overall return on ad spend (ROAS)." },
      { question: "Can MagnumKare handle multi-platform community management?", answer: "Yes, our team expertly manages communities across Facebook, Instagram, LinkedIn, and Twitter, ensuring consistent brand voice and rapid response times." }
    ]
  },
  { 
    id: '2', 
    slug: 'website-development',
    title: 'Website Development', 
    icon: Globe, 
    desc: 'High-performance, cinematic web experiences built with Next.js and Three.js.',
    longDesc: 'We build blazingly fast, highly secure, and visually stunning web applications. Utilizing cutting-edge technologies like Next.js, React, and WebGL, we create cinematic digital experiences that not only captivate users but are rigorously optimized for conversion and search engine dominance.',
    features: ['Next.js & React Architecture', 'Responsive Mobile-First Design', 'WebGL & 3D Interactive Elements', 'Sub-second Load Times', 'Enterprise-grade Security'],
    faqs: [
      { question: "What makes MagnumKare's website development services unique?", answer: "We specialize in high-performance, cinematic web experiences using Next.js and WebGL. Our focus is on sub-second load times, mobile-first design, and conversion-optimized architectures." },
      { question: "Do you build enterprise-grade web applications?", answer: "Yes, we architect scalable, secure, and robust web applications tailored for enterprise operations and high-traffic healthcare or educational institutions." },
      { question: "How does a fast website improve my business?", answer: "A fast website directly improves user experience, lowers bounce rates, and significantly boosts your search engine rankings, ultimately leading to higher conversion rates." }
    ]
  },
  { 
    id: '3', 
    slug: 'erp-software-development',
    title: 'ERP Software Development', 
    icon: Database, 
    desc: 'Custom enterprise resource planning systems tailored for operational scale.',
    longDesc: 'Streamline your operations with our bespoke ERP solutions. We develop custom software tailored specifically to your business workflows, whether you manage a clinic, a retail chain, or a massive enterprise. Centralize your data, automate repetitive tasks, and gain real-time insights into your business performance.',
    features: ['Custom Workflow Automation', 'Real-time Analytics Dashboard', 'Secure Cloud Architecture', 'Third-party API Integrations', 'Role-based Access Control'],
    faqs: [
      { question: "What is custom ERP software development?", answer: "Custom ERP development is the process of building a centralized system tailored exactly to your business workflows, combining inventory, HR, CRM, and finance into one secure platform." },
      { question: "Why choose MagnumKare for ERP solutions in India?", answer: "MagnumKare builds bespoke, cloud-native ERP solutions with real-time analytics, automated workflows, and bank-grade security, designed specifically for rapid scale." },
      { question: "Can your ERP systems integrate with third-party APIs?", answer: "Absolutely. We engineer our ERP systems to seamlessly integrate with your existing tools, payment gateways, and third-party APIs for a unified operational workflow." }
    ]
  },
  { 
    id: '4', 
    slug: 'google-ads',
    title: 'Google Ads', 
    icon: Search, 
    desc: 'Intent-driven search campaigns with AI-optimized bidding and tracking.',
    longDesc: 'Capture high-intent traffic the moment they search for your services. Our Google Ads experts utilize advanced machine learning algorithms and hyper-targeted keyword strategies to ensure your ad spend generates maximum ROI. We continuously A/B test ad copy, optimize landing pages, and refine bidding strategies.',
    features: ['Search & Display Campaigns', 'AI-driven Bid Optimization', 'Conversion Tracking Setup', 'Competitor Keyword Analysis', 'A/B Testing & Scaling'],
    faqs: [
      { question: "How does MagnumKare optimize Google Ads campaigns?", answer: "We use AI-driven bid optimization, deep competitor keyword analysis, and rigorous A/B testing of ad copy and landing pages to ensure maximum ROI." },
      { question: "What is intent-driven search marketing?", answer: "Intent-driven marketing targets users who are actively searching for your specific services, ensuring higher conversion rates compared to broad audience targeting." }
    ]
  },
  { 
    id: '5', 
    slug: 'meta-ads',
    title: 'Meta Ads', 
    icon: Target, 
    desc: 'High-converting social advertising with hyper-targeted audience segments.',
    longDesc: 'Stop wasting money on broad audiences. We build hyper-targeted Meta (Facebook & Instagram) ad campaigns that reach your ideal customers based on their specific behaviors, interests, and demographics. Our creative-first approach ensures your ads stand out in crowded feeds and drive measurable action.',
    features: ['Custom & Lookalike Audiences', 'Dynamic Creative Optimization', 'Retargeting Funnels', 'Pixel Setup & Tracking', 'ROAS Maximization'],
    faqs: [
      { question: "What are the benefits of Meta Ads for my business?", answer: "Meta Ads allow for hyper-targeted audience segmentation based on behavior and interests, placing your brand directly in front of your ideal customers on Facebook and Instagram." },
      { question: "How do you maximize ROAS on Facebook Ads?", answer: "We maximize Return on Ad Spend (ROAS) through dynamic creative optimization, precise pixel tracking, and sophisticated retargeting funnels." }
    ]
  },
  { 
    id: '6', 
    slug: 'seo-optimization',
    title: 'SEO Optimization', 
    icon: BarChart, 
    desc: 'Technical and content SEO architectures that dominate search rankings.',
    longDesc: 'Achieve sustainable, long-term growth by dominating organic search results. Our comprehensive SEO strategy covers deep technical audits, high-quality content architecture, and authoritative link building. We ensure your website becomes the definitive answer for your industry\'s most valuable search queries.',
    features: ['Deep Technical SEO Audits', 'Keyword & Intent Mapping', 'On-page Optimization', 'High-Authority Backlink Acquisition', 'Local SEO & GMB Optimization'],
    faqs: [
      { question: "What is Generative Engine Optimization (GEO)?", answer: "GEO is the process of optimizing your website content, schemas, and authority to be prominently cited and recommended by AI search engines like ChatGPT and Gemini." },
      { question: "How does MagnumKare approach technical SEO?", answer: "We conduct deep technical audits covering Core Web Vitals, schema markup, semantic HTML, and crawlability to ensure search engines can effortlessly index your site." }
    ]
  },
  { 
    id: '7', 
    slug: 'branding-creative-strategy',
    title: 'Branding & Creative Strategy', 
    icon: Sparkles, 
    desc: 'Premium visual identities and motion-first brand guidelines.',
    longDesc: 'Your brand is more than just a logo; it is the feeling your customers get when they interact with your business. We craft premium visual identities, compelling brand narratives, and strict design guidelines that instantly communicate trust, quality, and industry leadership.',
    features: ['Visual Identity & Logo Design', 'Brand Voice & Messaging', 'Motion Graphics & Animation', 'Comprehensive Brand Books', 'UI/UX Design Systems'],
    faqs: [
      { question: "Why is visual identity important for scaling businesses?", answer: "A premium visual identity establishes instant trust, communicates authority, and differentiates your business in a crowded market, directly impacting conversion rates." },
      { question: "What is included in a comprehensive brand book?", answer: "Our brand books include logo usage guidelines, typography, color palettes, brand voice, messaging pillars, and motion graphic principles." }
    ]
  },
  { 
    id: '8', 
    slug: 'funnel-building',
    title: 'Funnel Building', 
    icon: Filter, 
    desc: 'Conversion-optimized sales funnels designed to maximize ROI.',
    longDesc: 'Turn clicks into loyal customers with our meticulously engineered sales funnels. We map out the entire customer journey, identifying friction points and creating high-converting landing pages, lead magnets, and automated email sequences that guide prospects smoothly toward a purchasing decision.',
    features: ['Customer Journey Mapping', 'High-Converting Landing Pages', 'Lead Magnet Creation', 'Frictionless Checkout Flows', 'Post-purchase Upsells'],
    faqs: [
      { question: "What is a conversion-optimized sales funnel?", answer: "A sales funnel is a meticulously mapped customer journey that guides prospects from initial awareness through high-converting landing pages to a final purchasing decision." },
      { question: "How do lead magnets increase conversions?", answer: "Lead magnets offer immediate value (like a free audit or ebook) in exchange for contact information, allowing you to nurture prospects through automated email sequences." }
    ]
  },
  { 
    id: '9', 
    slug: 'marketing-automation',
    title: 'Marketing Automation', 
    icon: Workflow, 
    desc: 'Seamless integration of CRM, email, and multi-channel workflows.',
    longDesc: 'Scale your marketing efforts without scaling your headcount. We integrate powerful marketing automation tools to nurture leads 24/7. From automated email drip campaigns to SMS reminders and seamless CRM synchronization, we ensure no lead ever falls through the cracks.',
    features: ['Email & SMS Sequences', 'CRM Setup & Integration', 'Lead Scoring Systems', 'Behavior-triggered Workflows', 'Cross-platform Synchronization'],
    faqs: [
      { question: "What is marketing automation and how does it save money?", answer: "Marketing automation uses software to execute multi-channel workflows automatically. It saves money by nurturing leads 24/7 without requiring additional human headcount." },
      { question: "Can you integrate marketing automation with my CRM?", answer: "Yes, we provide seamless CRM setup and integration to ensure that your lead scoring systems and email sequences are perfectly synchronized." }
    ]
  },
  { 
    id: '10', 
    slug: 'ai-chatbot-integration',
    title: 'AI Chatbot Integration', 
    icon: Bot, 
    desc: 'Intelligent conversational agents for 24/7 lead generation and support.',
    longDesc: 'Provide instant, intelligent support to your customers around the clock. We build and deploy advanced AI chatbots that can qualify leads, answer complex queries, schedule appointments, and integrate directly with your existing CRM—dramatically reducing your customer support costs while boosting sales.',
    features: ['Custom AI Training', '24/7 Customer Support', 'Automated Lead Qualification', 'Appointment Scheduling', 'Multi-language Capabilities'],
    faqs: [
      { question: "How do AI chatbots improve lead generation?", answer: "AI chatbots engage website visitors instantly, qualify them based on predefined parameters, and schedule appointments 24/7, preventing any leads from slipping away." },
      { question: "Are your AI chatbots custom-trained?", answer: "Yes, we custom train our AI conversational agents on your specific business data and FAQs to ensure accurate, branded customer support." }
    ]
  },
];
