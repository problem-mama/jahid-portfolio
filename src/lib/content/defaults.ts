import type { SiteContent } from "./schema";

/** Shown until the admin saves for the first time, or if the database is unreachable. */
export const defaultContent: SiteContent = {
  hero: {
    highlight: "GROW YOUR AUDIENCE WITH",
    title: "PREMIUM AMBIENCE VIDEOS",
    subtitle: "We help creators and wellness brands with Done-For-You ambience and meditation videos that grow your audience and keep viewers coming back",
    video: "/hero_video.mp4"
  },
  about: {
    heading: {
      before: "HI, I'M",
      highlight: "Jahid",
      after: ""
    },
    bio: "I'm Jahid, the creator behind Jahid Visuals. I specialize in ambience and relaxation content, crafting long-form visuals featuring rain, fire, snow, autumn forests, Christmas and Halloween moods, natural scenes like rivers and beaches, and cozy fireplace settings. I help YouTube creators and businesses grow their audience through high-quality, premium, and exclusive videos.",
    photo: "/jahid_hasan.png",
    stats: [
      {
        id: "stat-1",
        title: "Happy clients",
        count: "1200+"
      },
      {
        id: "stat-2",
        title: "Rating",
        count: "4.9/5"
      },
      {
        id: "stat-3",
        title: "YouTube Channels Managed",
        count: "200+"
      },
      {
        id: "stat-4",
        title: "Experience in Video Editing",
        count: "6+ Years"
      }
    ]
  },
  portfolio: {
    heading: {
      before: "My",
      highlight: "Portfolio",
      after: ""
    },
    categories: [
      {
        id: "featured",
        name: "Featured",
        videos: [
          {
            id: "featured-1",
            title: "Evening Calm",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1762603405/Feature-1_i84zql.mp4"
          },
          {
            id: "featured-2",
            title: "Morning Peace",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1762603710/Feature-2_fvymbu.mp4"
          },
          {
            id: "featured-3",
            title: "Morning Peace",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1762603706/Feature-3_sj3uyr.mp4"
          },
          {
            id: "featured-4",
            title: "Morning Peace",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1762603748/Feature-4_k4uhvo.mp4"
          }
        ]
      },
      {
        id: "rain",
        name: "Rain",
        videos: [
          {
            id: "rain-1",
            title: "Deep Focus",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1765642897/jahid-portfolio/Rain-1_xds3b3.mp4"
          },
          {
            id: "rain-2",
            title: "Stress Relief",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1765642962/jahid-portfolio/Rain-2_zgywb2.mp4"
          },
          {
            id: "rain-3",
            title: "Stress Relief",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1765643070/jahid-portfolio/Rain-3_tygwav.mp4"
          },
          {
            id: "rain-4",
            title: "Stress Relief",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1765643112/jahid-portfolio/Rain-4_jiydt7.mp4"
          }
        ]
      },
      {
        id: "seasonal",
        name: "Seasonal",
        videos: [
          {
            id: "seasonal-1",
            title: "Sleep Meditation",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1762604347/jahid-portfolio/Seasonal-1_bcu43p.mp4"
          },
          {
            id: "seasonal-2",
            title: "Night Calm",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1762604387/jahid-portfolio/Seasonal-2_ykgkzs.mp4"
          },
          {
            id: "seasonal-3",
            title: "Night Calm",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1762604449/jahid-portfolio/Seasonal-3_eauj4z.mp4"
          },
          {
            id: "seasonal-4",
            title: "Night Calm",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1762604496/jahid-portfolio/Seasonal-4_qu21dh.mp4"
          }
        ]
      },
      {
        id: "nature",
        name: "Nature",
        videos: [
          {
            id: "nature-1",
            title: "Mindfulness",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1762604651/jahid-portfolio/Nature-1_r7cmot.mp4"
          },
          {
            id: "nature-2",
            title: "Mindfulness",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1762604718/jahid-portfolio/Nature-2_n7thd3.mp4"
          },
          {
            id: "nature-3",
            title: "Mindfulness",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1762604783/jahid-portfolio/Nature-3_bnzoh1.mp4"
          },
          {
            id: "nature-4",
            title: "Mindfulness",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1762604825/jahid-portfolio/Nature-4_envro4.mp4"
          }
        ]
      },
      {
        id: "fantasy",
        name: "Fantasy",
        videos: [
          {
            id: "fantasy-1",
            title: "Body Scan",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1762605013/jahid-portfolio/Fantasy-1_zjocjv.mp4"
          },
          {
            id: "fantasy-2",
            title: "Body Scan",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1762605199/jahid-portfolio/Fantasy-2_zkjy4u.mp4"
          },
          {
            id: "fantasy-3",
            title: "Body Scan",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1762605158/jahid-portfolio/Fantasy-3_wdcp9c.mp4"
          },
          {
            id: "fantasy-4",
            title: "Body Scan",
            src: "https://res.cloudinary.com/deido9945/video/upload/v1762605231/jahid-portfolio/Fantasy-4_wfs5x5.mp4"
          }
        ]
      }
    ]
  },
  services: {
    heading: {
      before: "My",
      highlight: "Services",
      after: ""
    },
    items: [
      {
        id: "ambience",
        icon: "home",
        title: "Ambience",
        description: "High-quality cozy scenes including cabins, rooms, cafés, luxury apartments, rustic cabins, and medieval settings — all designed with fireplaces for a calming vibe. Videos can be 1–12 hours long."
      },
      {
        id: "sleep",
        icon: "moon",
        title: "Sleep",
        description: "Extended visuals designed to help viewers unwind, relax, and drift into restful sleep for hours at a time — perfect for deep, uninterrupted rest."
      },
      {
        id: "seasonal",
        icon: "snowflake",
        title: "Seasonal",
        description: "Ambience videos for every season: autumn, winter, snow, Halloween, Christmas, Thanksgiving, or any seasonal idea you have in mind. Videos can be 1–12 hours long."
      },
      {
        id: "custom",
        icon: "sparkles",
        title: "Custom",
        description: "Unique, themed ambience videos created exactly as you imagine. Whatever concept you have in mind, I can bring it to life in any length you need."
      },
      {
        id: "audienceGrowth",
        icon: "chart",
        title: "Audience Growth",
        description: "Guidance on growing your channel effectively — learn strategies for scheduling uploads, optimizing video length, perfect timing, SEO, and all YouTube best practices to maximize growth."
      },
      {
        id: "monetization",
        icon: "cart",
        title: "Monetization",
        description: "Build a passive income source with a faceless YouTube channel. I’ll help new creators set up and grow their channels to earn money while you sleep, travel, or relax — no experience required."
      }
    ]
  },
  testimonials: {
    heading: {
      before: "What",
      highlight: "Clients Say",
      after: ""
    },
    intro: "Don't just take our word for it. Here's what our satisfied clients have to say about their experience working with us.",
    items: [
      {
        id: "testimonial-1",
        name: "Sarah Johnson",
        role: "Wellness Coach",
        company: "Mindful Living Co.",
        content: "Jahid's meditation videos have transformed my content strategy. My audience engagement has increased by 300% since using his ambience videos. The quality is exceptional and the results speak for themselves.",
        rating: 5
      },
      {
        id: "testimonial-2",
        name: "Michael Chen",
        role: "Content Creator",
        company: "Zen Channel",
        content: "Working with Jahid has been a game-changer for my meditation channel. His videos are not just beautiful but strategically designed to keep viewers engaged. My subscriber count doubled in just 3 months.",
        rating: 5
      },
      {
        id: "testimonial-3",
        name: "Emily Rodriguez",
        role: "Brand Manager",
        company: "CalmSpace Wellness",
        content: "The ambience videos Jahid created for our brand perfectly capture our vision. They've become the backbone of our content marketing strategy. Professional, creative, and incredibly effective.",
        rating: 5
      },
      {
        id: "testimonial-4",
        name: "David Thompson",
        role: "YouTube Creator",
        company: "Peaceful Moments",
        content: "I've tried many video creators, but Jahid's work stands out. His understanding of meditation content and audience psychology is unmatched. My channel went from 10K to 100K subscribers with his videos.",
        rating: 5
      },
      {
        id: "testimonial-5",
        name: "Lisa Park",
        role: "Wellness Entrepreneur",
        company: "Inner Balance",
        content: "Jahid doesn't just create videos, he creates experiences. Each video is crafted with such attention to detail that it resonates deeply with viewers. My meditation app's user retention improved dramatically.",
        rating: 5
      },
      {
        id: "testimonial-6",
        name: "James Wilson",
        role: "Content Strategist",
        company: "Mindful Media",
        content: "The ROI on Jahid's videos is incredible. What used to take us weeks to create, he delivers in days with superior quality. Our meditation content now consistently ranks in the top search results.",
        rating: 5
      }
    ]
  },
  contact: {
    heading: {
      before: "",
      highlight: "Get In",
      after: "Touch"
    },
    intro: "Ready to elevate your brand with premium ambience and meditation visuals? Let's connect to discuss your goals and create exceptional content that resonates with your audience.",
    email: "dreamyjahidul@gmail.com",
    phone: "+8801777333714",
    instagram: "https://www.instagram.com/jahidvisuals",
    x: "https://x.com/jahidvisualss",
    linkedin: "https://www.linkedin.com/in/jah1dhasan"
  },
  faq: {
    heading: {
      before: "",
      highlight: "Frequently Asked",
      after: "Questions"
    },
    intro: "Got questions? We've got answers. Here are the most common questions about our meditation video services.",
    items: [
      {
        id: "faq-1",
        question: "How do we get started?",
        answer: "Simply reach out using any of our contact options to share your vision with us. Once we understand your goals and ideas, we’ll align on the details and begin working on your project. I personally recommend a quick 30-minute call, it’s the best way for both of us to connect, discuss everything clearly, and ensure we’re perfectly on the same page before starting."
      },
      {
        id: "faq-2",
        question: "Can you create videos based on my idea?",
        answer: "Yes, absolutely! You can share any concept or idea you have in mind, no matter how complex. With strong expertise in editing software like After Effects, we can bring your vision to life with precision and creativity."
      },
      {
        id: "faq-3",
        question: "How Are the Videos Made?",
        answer: "I start by creating an image using Midjourney, then refine and adjust it in Photoshop. Once the image is ready, I animate it using After Effects to bring the visuals to life."
      },
      {
        id: "faq-4",
        question: "Do you provide commercial usage rights?",
        answer: "Yes, all our videos include full commercial usage rights, meaning you can use them for monetization, branding, marketing, or any other commercial purpose without extra licensing fees. They are fully monetizable on YouTube and suitable for all social media platforms."
      },
      {
        id: "faq-5",
        question: "How long does it take to create a custom video?",
        answer: "Custom videos are usually completed within 1–2 business days, depending on their complexity and specific requirements. For bulk orders, the overall turnaround time is often shorter as multiple videos can be processed efficiently."
      },
      {
        id: "faq-6",
        question: "What if I'm not satisfied with the final video?",
        answer: "We provide several revisions to ensure you are completely satisfied with the result. Your satisfaction is our top priority, and we work closely with you throughout the process to make sure the final video meets and exceeds your expectations."
      },
      {
        id: "faq-7",
        question: "Do you offer discounts for multiple videos?",
        answer: "Yes, we offer special bulk pricing for orders with multiple videos. The more videos you order, the higher the discount. Contact us for a personalized quote tailored to your specific needs and order volume."
      },
      {
        id: "faq-8",
        question: "How long can you make the videos?",
        answer: "Our videos can range from 30 seconds to 1 hour, 2 hours, 5 hours, 8 hours, or even 12 hours, depending on your needs. For 24-hour live streams, we can create a seamless loop file that allows you to stream continuously for years without interruption."
      }
    ]
  }
};
