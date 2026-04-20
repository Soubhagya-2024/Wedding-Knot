export const frontendConfig = {
  brand: {
    name: "Wedding Knot",
    slogan: "Knot of Love & Elegance",
    logoColor: "#db2777", // brand-rose
  },
  hero: {
    title: {
      first: "Where",
      highlight: "Vibrant",
      second: "Tradition Meets",
      subHighlight: "Modern Elegance"
    },
    subtitle: "Boutique Event Designers",
    images: {
      main: "https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=2000"
    },
    cta: {
      explore: "Explore Gallery",
      plan: "Plan Your Wedding"
    }
  },
  about: {
    philosophy: "Our Philosophy",
    title: "Beyond Planning: We Design Emotion",
    founder: "Suvankar Dash, Founder",
    experienceYears: "15+",
    paragraphs: [
      "At Wedding Knot, we believe that a wedding isn't just an event; it's a curated experience of love, a symphony of elegance that tells the unique story of two souls becoming one.",
      "Our approach is deeply personal. We don't just follow trends; we set them. By blending timeless traditions with contemporary sophistication, we craft celebrations that are as enduring as your commitment."
    ],
    image: "src/Image/finalize_logo.png"
  },
  services: {
    title: "Premier Services",
    subtitle: "What We Do",
    list: [
      {
        id: "full-planning",
        title: "Full Planning",
        description: "From invitation to the final dance, we manage every exquisite detail.",
        color: "bg-brand-primary",
        icon: "Sparkles"
      },
      {
        id: "floral-design",
        title: "Floral Design",
        description: "Bespoke floral arrangements that breathe life and scent into your day.",
        color: "bg-brand-rose",
        icon: "Flower2"
      },
      {
        id: "catering",
        title: "Catering",
        description: "Gourmet culinary experiences tailored to your personal palate.",
        color: "bg-brand-teal",
        icon: "Utensils"
      },
      {
        id: "photography",
        title: "Photography",
        description: "Capturing the raw emotion and elegance through timeless imagery.",
        color: "bg-brand-accent",
        icon: "Camera"
      }
    ],
    backgroundImage: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=2000"
  },
  gallery: {
    title: "Our Vibrant Gallery",
    subtitle: "Capturing Magic",
    categories: ["All", "Haldi", "Mehendi", "Sangeet", "Wedding"],
    items: [
      { id: 1, category: "Haldi", url: "https://images.unsplash.com/photo-1630526715151-50798a729e8c?auto=format&fit=crop&q=80&w=1000", title: "Yellow Radiance" },
      { id: 2, category: "Mehendi", url: "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&q=80&w=1000", title: "Henna Artistry" },
      { id: 3, category: "Sangeet", url: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1000", title: "Night of Music" },
      { id: 4, category: "Wedding", url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1000", title: "Sacred Vows" },
      { id: 5, category: "Haldi", url: "https://images.unsplash.com/photo-1621643194090-e374d6c6e7a2?auto=format&fit=crop&q=80&w=1000", title: "Turmeric Glow" },
      { id: 6, category: "Mehendi", url: "https://images.unsplash.com/photo-1594464503713-356bc0a86629?auto=format&fit=crop&q=80&w=1000", title: "Floral Henna" },
      { id: 7, category: "Sangeet", url: "https://images.unsplash.com/photo-1502633013571-f7ed5140446a?auto=format&fit=crop&q=80&w=1000", title: "Vibrant Celebration" },
      { id: 8, category: "Wedding", url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000", title: "Royal Union" },
    ]
  },
  testimonials: {
    title: "Client Love Stories",
    subtitle: "Testimonials",
    list: [
      {
        name: "Priya & Rohan",
        event: "Big Fat Indian Wedding",
        text: "Wedding Knot turned our dreams into a reality. The attention to detail during our Sangeet and Haldi was simply unparalleled.",
        image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Anjali & Vikram",
        event: "Traditional Ceremony",
        text: "They managed the traditional aspects with such grace while keeping the aesthetics modern and dashing.",
        image: "https://images.unsplash.com/photo-1623860841285-2421b9da7667?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Meera & Arjun",
        event: "Royal Destination Wedding",
        text: "The best decision we made for our wedding. Every single flower, every light, everything was perfect.",
        image: "https://images.unsplash.com/photo-1522673607200-1648832cee48?auto=format&fit=crop&q=80&w=400"
      }
    ]
  },
  contact: {
    title: "Begin Your Journey",
    subtitle: "Get In Touch",
    phone: "+91 7077123511",
    email: "weddingknots@gmail.com",
    address: "Bhubaneswar, hansapal",
    form: {
      title: "Tell us your vision",
      submit: "Send Inquiry"
    }
  },
  footer: {
    newsletterTitle: "Newsletter",
    newsletterSubtitle: "Get wedding inspiration delivered to your inbox.",
    copyright: "© 2026 Wedding Knot. All Rights Reserved."
  }
};
