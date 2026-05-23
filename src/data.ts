import { Service, Benefit, MembershipPlan, Transformation, Testimonial, GalleryItem, FAQItem } from './types';

export const BUSINESS_INFO = {
  name: "Fitjiyo Fitness",
  sub: "Female Exclusive Gym",
  tagline: "Stronger Every Day. Confident Every Step.",
  address: "Fitjiyo Fitness, Sardar Chatralay, Patel Marg, Opp. Krishna Beauty Clinic, Karelibagh, Vadodara, Gujarat 390018",
  phone: "+91 99988 81204",
  whatsapp: "+91 99988 81204",
  whatsappUrl: "https://wa.me/919998881204?text=Hi%20Fitjiyo%20Fitness%2C%20I%20am%20interested%20in%20joining%20your%20women-only%20gym.%20Please%20share%20membership%20details.",
  callUrl: "tel:+919998881204",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3691.0116812822704!2d73.1979313!3d22.3153926!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc9db9dfffffd%3A0xc0fb61ee67bfa3d8!2sKarelibagh%2C%20Vadodara%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1716465600000!5m2!1sen!2sin",
  hours: [
    { days: "Monday - Saturday", time: "6:00 AM - 12:00 PM , 4:00 PM - 8:30 PM" },
    { days: "Sunday", time: "Closed (Rest Day)" }
  ]
};

export const SERVICES: Service[] = [
  {
    id: "wt-loss",
    title: "Weight Loss Programs",
    description: "Customized workout blueprints and cardio routines engineered for healthy, high-efficiency fat reduction while keeping your energy vibrant.",
    iconName: "Flame"
  },
  {
    id: "personal-tr",
    title: "Personal Training",
    description: "One-on-one focused coaching with certified female fitness coaches who map out every rep, set, and recovery cycle tailored to your physical needs.",
    iconName: "UserCheck"
  },
  {
    id: "func-tr",
    title: "Functional Training",
    description: "Dynamic movement flows incorporating core stability, mobility drills, and high-energy metabolic training to optimize everyday stamina.",
    iconName: "Activity"
  },
  {
    id: "str-tr",
    title: "Strength Training",
    description: "Empowering weightlifting and resistance training structures designed to build solid muscle tone, bone density, and unmatched physical confidence.",
    iconName: "Dumbbell"
  },
  {
    id: "zumba",
    title: "Zumba Classes",
    description: "High-octane, rhythm-based dance fitness experiences that burn massive calories in a highly festive, body-positive atmosphere.",
    iconName: "Music"
  },
  {
    id: "yoga",
    title: "Yoga Sessions",
    description: "Vinyasa, Hatha, and meditative deep breathing routines to cultivate mental resilience, postural flexibility, and absolute inner peace.",
    iconName: "Sparkles"
  },
  {
    id: "online-coaching",
    title: "Online Fitness Coaching",
    description: "Remote training blueprints, meal prep synchronicity, and video consultations so you can experience Vadodara's best training from anywhere.",
    iconName: "Tv"
  },
  {
    id: "nutrition",
    title: "Nutrition Guidance",
    description: "Practical dietary planning focusing on macro balancing, delicious localized recipes, and portion management without restrictive starvation diets.",
    iconName: "Apple"
  }
];

export const BENEFITS: Benefit[] = [
  {
    id: "female-friendly",
    title: "Female Friendly Environment",
    description: "100% comfortable, highly supportive, and absolutely secure atmosphere tailored specifically for modern women.",
    iconName: "ShieldCheck"
  },
  {
    id: "certified-trainers",
    title: "Certified Trainers",
    description: "Professional coaching by experienced coaches who understand female physiology, postural safety, and goal-directed progression.",
    iconName: "Award"
  },
  {
    id: "personalized-plans",
    title: "Personalized Workout Plans",
    description: "We don't do cookie-cutter workouts. Every module is tailored to your body type, fitness level, and medical history.",
    iconName: "Sliders"
  },
  {
    id: "flexible",
    title: "Flexible Timings",
    description: "Conveniently split morning and evening batches that fit the dynamic schedules of corporate professionals, students, and active homemakers.",
    iconName: "Clock"
  },
  {
    id: "nutrition-support",
    title: "Nutrition Support",
    description: "Actionable calorie tracking advice, whole food lists, and ongoing lifestyle audits that make clean eating second-nature.",
    iconName: "Heart"
  },
  {
    id: "proven-results",
    title: "Proven Transformations",
    description: "Structured progressive programs that ensure tangible, scale-monitored, and confidence-certified physical outcomes.",
    iconName: "TrendingUp"
  }
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "basic",
    name: "Basic Flex",
    price: "999",
    period: "month",
    features: [
      "Access to Premium Gym Area",
      "Standard Cardio Equipment",
      "Complimentary Fitness Assessment",
      "Locker & Shower Access",
      "Flexible Morning/Evening Entry"
    ],
    isPopular: false,
    accentColor: "border-neutral-800 hover:border-pink-500/50"
  },
  {
    id: "premium",
    name: "Premium Transformation",
    price: "3499",
    period: "month",
    features: [
      "Dedicated Personal Trainer Assignment",
      "1-on-1 Personalized Workout Blueprints",
      "Exclusive Diet & Meal Consultations",
      "Full Gym & Cardio Floor Access",
      "All Group Workouts & Zumba Classes",
      "Bi-weekly Body Composition Analysis",
      "Direct 24/7 Trainer Chat Support"
    ],
    isPopular: true,
    accentColor: "border-pink-500 bg-neutral-900/90 shadow-2xl shadow-pink-500/10"
  },
  {
    id: "standard",
    name: "Standard Active",
    price: "1999",
    period: "month",
    features: [
      "Full General Gym Access",
      "Cardio & Functional Floors",
      "Access to Group Classes & Yoga",
      "Monthly Fitness Tracker Audits",
      "Standard Nutrition Plan Templates",
      "Flexible Batches Access"
    ],
    isPopular: false,
    accentColor: "border-neutral-800 hover:border-pink-500/50"
  }
];

export const STATS = [
  { value: "500+", label: "Happy Active Members" },
  { value: "1000+", label: "KG Combined Weight Lost" },
  { value: "4.9★", label: "Google Business Rating" },
  { value: "5+", label: "Years Fitness Excellence" }
];

export const TRANSFORMATIONS: Transformation[] = [
  {
    id: "t1",
    name: "Anjali Mehta",
    type: "Weight Loss",
    beforeText: "78 KG",
    afterText: "61 KG",
    stat: "Lost 17 KG",
    duration: "6 Months",
    story: "Fitjiyo changed my mindset about active lifestyle. Working out alongside incredible, non-judgmental sisters and trainers made me stay consistent. The customizable macro-based meal guide was super easy to follow!",
    imageUrl: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "t2",
    name: "Riddhi Patel",
    type: "Strength",
    beforeText: "Low stamina",
    afterText: "25kg Deadlift",
    stat: "Stamina Boosted",
    duration: "4 Months",
    story: "I joined to treat deep chronic back aches and build postural posture. Not only is my skeletal pain entirely gone, I can lift heavy, travel with energy, and step out daily with incredible pride.",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "t3",
    name: "Sneha Vyas",
    type: "Confidence",
    beforeText: "Shy & Hesitant",
    afterText: "Zumba Lead",
    stat: "High Confident",
    duration: "3 Months",
    story: "I had massive social anxiety about public gym floors. Fitjiyo's woman-only community instantly felt like home. Now, I love attending Zumba and group cardio sessions. I feel more radiant each day!",
    imageUrl: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600&auto=format&fit=crop"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test1",
    name: "Pooja Shah",
    role: "Karelibagh Resident & Corporate Professional",
    stars: 5,
    text: "The trainers at Fitjiyo are extremely supportive and motivating. They taught me correct forms and tracked my metrics daily. I achieved my weight loss and core strengthening targets much faster than expected!",
    date: "1 month ago"
  },
  {
    id: "test2",
    name: "Komal Trivedi",
    role: "Homemaker",
    stars: 5,
    text: "Having a females-only sanctuary feels incredibly relaxing. I can exercise with complete comfort. The afternoon batch is a life-saver for homemakers. Highly recommend this gym in Vadodara!",
    date: "2 weeks ago"
  },
  {
    id: "test3",
    name: "Meera Amin",
    role: "MSU Student",
    stars: 5,
    text: "Easily the best female fitness center in Karelibagh. Super clean equipment, awesome upbeat music, and top-tier coaches who genuinely care about your goals rather than just pushing membership upsells.",
    date: "3 weeks ago"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal1",
    category: "Gym Interior",
    title: "High-End Cardio Studio",
    imageUrl: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "gal2",
    category: "Workout Sessions",
    title: "1-on-1 Fitness Progression",
    imageUrl: "https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "gal3",
    category: "Group Classes",
    title: "Metabolic Circuit Training",
    imageUrl: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "gal4",
    category: "Zumba",
    title: "Fun Weekly Cardio Workout",
    imageUrl: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "gal5",
    category: "Training Area",
    title: "Dumbbell & Free Weights Zone",
    imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "gal6",
    category: "Member Transformations",
    title: "Post-Workout Community Energy",
    imageUrl: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600&auto=format&fit=crop"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq1",
    question: "Is the gym exclusively for women?",
    answer: "Yes, Fitjiyo Fitness is 100% female-exclusive. All members, trainers, and staff are women, offering an absolutely secure, empowering, and comfortable workout environment for women of all age groups."
  },
  {
    id: "faq2",
    question: "Do you offer personal training (PT)?",
    answer: "Absolutely! We specialize in tailored 1-on-1 coaching. Our certified coaches draft unique physical programs, supervise exercise forms to avoid injury, and perform biometric tracking to keep you moving forward."
  },
  {
    id: "faq3",
    question: "Are live online training consultations available?",
    answer: "Yes! If you are traveling or busy, you can access our certified online coaches. We provide live workout streams, customized nutrition logs, weekly biometric syncs, and virtual support groups anywhere."
  },
  {
    id: "faq4",
    question: "Do you provide customized diet templates?",
    answer: "Yes, all membership plans include structured metabolic tracking, and our Premium/Standard levels contain highly detailed, customized nutritional guidelines that focus on sustainable, localized Indian meals—never extreme starvation."
  },
  {
    id: "faq5",
    question: "What are the membership charges at Fitjiyo?",
    answer: "Our entry-level Basic Access starts at just ₹999/month. Our Standard Active Plan is ₹1999/month, and our elite 1-on-1 Personal Training & Transformation Plan is ₹3499/month. We offer attractive quarterly/yearly discounts too."
  },
  {
    id: "faq6",
    question: "Can beginners with absolute zero gym history join?",
    answer: "Yes! More than 75% of our sisters start with no prior barbell or physical gym history. We specialize in beginner-friendly progressive adaptations. Our supportive coaches guide you through basic breathing, core activation, and light dumbbells step-by-step."
  }
];
