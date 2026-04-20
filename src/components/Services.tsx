// import { motion } from "motion/react";
// import { Sparkles, Camera, Utensils, Flower2 } from "lucide-react";
// import { frontendConfig } from "../frontendConfig";

// const iconMap = {
//   Sparkles: <Sparkles className="h-8 w-8 stroke-[1]" />,
//   Flower2: <Flower2 className="h-8 w-8 stroke-[1]" />,
//   Utensils: <Utensils className="h-8 w-8 stroke-[1]" />,
//   Camera: <Camera className="h-8 w-8 stroke-[1]" />
// };

// export default function Services() {
//   const { services } = frontendConfig;

//   return (
//     <section id="services" className="py-32 bg-brand-bg relative overflow-hidden">
//       {/* Decorative Background Image with low opacity */}
//       <div className="absolute inset-0 z-0 opacity-10">
//         <img 
//           src={services.backgroundImage} 
//           alt="Services Background" 
//           className="w-full h-full object-cover grayscale"
//           referrerPolicy="no-referrer"
//         />
//       </div>
      
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         <div className="text-center mb-24">
//           <span className="text-brand-rose uppercase tracking-[0.5em] text-[10px] font-black mb-4 block">{services.subtitle}</span>
//           <h2 className="text-5xl md:text-7xl font-serif text-brand-primary">{services.title}</h2>
//           <div className="mt-8 w-32 h-1 bg-brand-accent mx-auto rounded-full" />
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//           {services.list.map((service, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ y: -20 }}
//               className="relative p-10 bg-white rounded-[2rem] shadow-2xl shadow-black/5 overflow-hidden group"
//             >
//               <div className={`absolute top-0 right-0 w-32 h-32 ${service.color} opacity-5 group-hover:opacity-20 transition-opacity duration-700 rounded-bl-full`} />
              
//               <div className={`text-white p-4 rounded-2xl ${service.color} inline-block mb-8 shadow-lg`}>
//                 {iconMap[service.icon as keyof typeof iconMap]}
//               </div>
//               <h3 className="text-2xl font-serif mb-4 text-brand-primary group-hover:text-brand-rose transition-colors">{service.title}</h3>
//               <p className="text-gray-500 text-sm leading-relaxed mb-6">
//                 {service.description}
//               </p>
//               <button className="text-[9px] uppercase tracking-widest font-black text-brand-primary group-hover:translate-x-2 transition-transform">
//                 Learn More →
//               </button>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
// import { motion } from "motion/react";
// import {
//   Sparkles,
//   Camera,
//   Utensils,
//   Flower2,
//   Heart,
//   Building2
// } from "lucide-react";

// const servicesList = [
//   { name: "Wedding Planning", icon: Heart },
//   { name: "Corporate Events", icon: Building2 },
//   { name: "Haldi Ceremony", icon: Sparkles },
//   { name: "Mehendi Ceremony", icon: Flower2 },
//   { name: "Photography", icon: Camera },
//   { name: "Catering", icon: Utensils }
// ];

// const serviceCards = [
//   {
//     title: "Wedding Planning",
//     image: "https://images.unsplash.com/photo-1519741497674-611481863552",
//     description:
//       "Complete wedding planning from concept to execution with luxury detailing.",
//     includes: ["Venue", "Decoration", "Photography", "Catering", "Coordination"]
//   },
//   {
//     title: "Corporate Events",
//     image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678",
//     description:
//       "Professional corporate event management for meetings, launches & parties.",
//     includes: ["Stage Setup", "Audio/Video", "Branding", "Food", "Hosting"]
//   },
//   {
//     title: "Haldi & Mehendi",
//     image: "https://images.unsplash.com/photo-1606800052052-a08af7148866",
//     description:
//       "Traditional pre-wedding ceremonies with vibrant décor and rituals.",
//     includes: ["Theme Decor", "Flowers", "Music", "Photography"]
//   }
// ];

// export default function Services() {
//   return (
//     <section className="py-24 bg-brand-bg">

//       {/* ================= TOP TITLE ================= */}
//       <div className="text-center mb-16">
//         <h2 className="text-5xl md:text-6xl font-serif text-brand-primary">
//           Our Services
//         </h2>
//         <p className="text-sm uppercase tracking-widest text-gray-500 mt-3">
//           Everything you need for your perfect event
//         </p>
//       </div>

//       <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-10">

//         {/* ================= LEFT SIDEBAR ================= */}
//         <div className="space-y-4">
//           {servicesList.map((service, index) => {
//             const Icon = service.icon;
//             return (
//               <div
//                 key={index}
//                 className="flex items-center gap-3 p-4 bg-white rounded-xl shadow hover:shadow-lg transition"
//               >
//                 <Icon className="h-6 w-6 text-brand-rose" />
//                 <span className="text-brand-primary font-medium">
//                   {service.name}
//                 </span>
//               </div>
//             );
//           })}
//         </div>

//         {/* ================= RIGHT CARDS ================= */}
//         <div className="lg:col-span-2 space-y-10">

//           {serviceCards.map((card, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ scale: 1.02 }}
//               className="flex flex-col md:flex-row bg-white rounded-2xl overflow-hidden shadow-xl"
//             >

//               {/* Image */}
//               <div className="md:w-1/2 h-64 md:h-auto">
//                 <img
//                   src={card.image}
//                   alt={card.title}
//                   className="w-full h-full object-cover"
//                 />
//               </div>

//               {/* Content */}
//               <div className="md:w-1/2 p-6 flex flex-col justify-between">
                
//                 <div>
//                   <h3 className="text-2xl font-serif text-brand-primary mb-2">
//                     {card.title}
//                   </h3>

//                   <p className="text-gray-600 text-sm mb-4">
//                     {card.description}
//                   </p>

//                   <div>
//                     <p className="text-xs uppercase tracking-widest font-bold text-gray-500 mb-2">
//                       Services Included
//                     </p>
//                     <ul className="text-sm text-gray-600 space-y-1">
//                       {card.includes.map((item, i) => (
//                         <li key={i}>• {item}</li>
//                       ))}
//                     </ul>
//                   </div>
//                 </div>

//                 <button className="mt-6 bg-brand-rose text-white py-2 px-5 rounded-full text-xs uppercase tracking-widest hover:bg-rose-600 transition">
//                   Book Now
//                 </button>

//               </div>

//             </motion.div>
//           ))}

//         </div>
//       </div>
//     </section>
//   );
// }
import { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, Camera, Utensils, Flower2, Heart, Building2 } from "lucide-react";

/* LEFT SIDEBAR DATA */
const servicesList = [
  { name: "Wedding Planning", icon: Heart },
  { name: "Corporate Events", icon: Building2 },
  { name: "Haldi Ceremony", icon: Sparkles },
  { name: "Mehendi Ceremony", icon: Flower2 },
  { name: "Photography", icon: Camera },
  { name: "Catering", icon: Utensils }
];

/* RIGHT CARDS DATA */
const serviceCards = [
  {
    title: "Wedding Planning",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552",
    description: "Complete wedding planning from concept to execution.",
    includes: ["Venue", "Decoration", "Photography", "Catering"]
  },
  {
    title: "Corporate Events",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678",
    description: "Professional corporate event management services.",
    includes: ["Stage Setup", "Audio/Video", "Branding"]
  },
  {
    title: "Haldi Ceremony",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866",
    description: "Colorful haldi celebrations with premium decor.",
    includes: ["Floral Decor", "Music", "Photography"]
  },
  {
    title: "Mehendi Ceremony",
    image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf",
    description: "Traditional mehendi setups with themed styling.",
    includes: ["Stage Setup", "Artists", "Decor"]
  }
];

export default function Services() {
  const [page, setPage] = useState(1);

  const itemsPerPage = 2;
  const totalPages = Math.ceil(serviceCards.length / itemsPerPage);

  const start = (page - 1) * itemsPerPage;
  const visibleCards = serviceCards.slice(start, start + itemsPerPage);

  return (
    <>
    
    <section id="services" className="py-24 bg-brand-bg">
      {/* ================= HEADING ================= */}
    <div className="text-center mb-16">
      <h2 className="text-5xl md:text-6xl font-serif text-brand-primary">
        Our Services
      </h2>

      <div className="mt-4 flex items-center justify-center gap-3">
        <div className="h-[2px] w-12 bg-brand-accent" />
        <span className="text-xs uppercase tracking-[0.4em] text-gray-500">
          What We Offer
        </span>
        <div className="h-[2px] w-12 bg-brand-accent" />
      </div>
    </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* ================= LEFT SIDEBAR (ALWAYS VISIBLE) ================= */}
        <div className="space-y-4">
          {servicesList.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-3 p-4 bg-white rounded-xl shadow hover:shadow-lg transition"
              >
                <Icon className="h-6 w-6 text-brand-rose" />
                <span className="text-brand-primary font-medium">
                  {service.name}
                </span>
              </div>
            );
          })}
        </div>

        {/* ================= RIGHT SIDE (PAGINATION CARDS) ================= */}
        <div className="lg:col-span-2 space-y-10">

          {visibleCards.map((card, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="flex flex-col md:flex-row bg-white rounded-2xl overflow-hidden shadow-xl"
            >
              {/* IMAGE */}
              <div className="md:w-1/2 h-64">
                <img
                  src={card.image}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* CONTENT */}
              <div className="md:w-1/2 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-serif text-brand-primary">
                    {card.title}
                  </h3>

                  <p className="text-gray-600 text-sm mt-2">
                    {card.description}
                  </p>

                  <ul className="mt-4 text-sm text-gray-600">
                    {card.includes.map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <button className="mt-6 bg-brand-rose text-white py-2 px-5 rounded-full text-xs uppercase tracking-widest">
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}

          {/* ================= PAGINATION ================= */}
          <div className="flex justify-center gap-2 pt-6">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-4 py-2 rounded-full text-sm border transition ${
                  page === i + 1
                    ? "bg-brand-rose text-white"
                    : "bg-white text-black"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
    </>
  );
}