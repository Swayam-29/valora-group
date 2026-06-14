import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const prosegurData = {
  isoc: {
    title: "Intelligence Operations Center (iSOC)",
    subtitle: "The brain of Hybrid Security",
    desc: "All the information of people, technology, and intelligence is collected, making it possible to exploit the data obtained from these three elements to prevent and mitigate critical risks.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
    features: [
      "Real-time Data Aggregation",
      "Predictive AI Modeling",
      "Uninterrupted Global Monitoring",
      "Immediate Threat Neutralization"
    ]
  },
  pops: {
    title: "Security Platform (POPS)",
    subtitle: "Transforming security into business value",
    desc: "Our security service platform is designed to digitize, secure, and optimize security operations, boosting productivity across all physical and logical perimeters.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop",
    features: [
      "Process Digitization",
      "End-to-End Encryption",
      "Automated Incident Workflows",
      "Interactive Dashboards"
    ]
  },
  technology: {
    title: "Technology Solutions",
    subtitle: "Integrating advanced capabilities",
    desc: "We integrate the most advanced technology that best suits your processes and needs, maintaining constant contact with our team and connected to the iSOC ecosystem.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop",
    features: [
      "Thermal Imaging Networks",
      "Access Control Automation",
      "Biometric Authorization",
      "Drone overwatch pairing"
    ]
  },
  guarding: {
    title: "Guarding & Physical Security",
    subtitle: "Empowered professional protection",
    desc: "We have a team of professionals with the most extensive experience in security, whose skills are empowered thanks to the use of new technologies and continuous contact with our iSOC.",
    image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?q=80&w=2670&auto=format&fit=crop",
    features: [
      "Executive Protection",
      "Vetted Asset Transfer",
      "Event Risk Management",
      "Armed Escort Availability"
    ]
  },
  "global-risk": {
    title: "Global Risk Services",
    subtitle: "Protection across borders",
    desc: "We protect our customers' people, physical assets, and profits in the most challenging security environments around the world. Total reliability, anywhere.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2672&auto=format&fit=crop",
    features: [
      "International Operations",
      "Crisis Evacuation Extraction",
      "Geopolitical Threat Assessment",
      "Asset Securitization"
    ]
  }
};

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = prosegurData[params.slug as keyof typeof prosegurData];

  if (!service) {
    redirect("/"); // if invalid route, redirect to home
  }

  return (
    <main className="min-h-screen bg-background pt-24 pb-32 px-6 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation / Back Button */}
        <Link href="/#services" className="inline-flex items-center gap-2 group text-secondary hover:text-foreground transition-colors mb-12">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-semibold uppercase tracking-widest text-sm">Back to Portfolio</span>
        </Link>
        
        {/* Hero Content */}
        <div className="flex flex-col md:flex-row gap-16 mb-24">
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            <span className="text-accent-gold uppercase tracking-[0.2em] font-semibold text-sm mb-4 block">
              {service.subtitle}
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-foreground uppercase tracking-tight leading-none mb-8">
              {service.title}
            </h1>
            <div className="w-24 h-1 bg-accent-gold mb-8" />
            <p className="text-secondary text-2xl font-light leading-relaxed">
              {service.desc}
            </p>
          </div>

          <div className="w-full md:w-1/2 relative min-h-[400px] md:min-h-[600px] bg-alternate">
            <Image 
              src={service.image} 
              alt={service.title}
              fill
              className="object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-700" 
            />
            {/* Design accents */}
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-alternate z-[-1]" />
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-accent-gold" />
          </div>
        </div>

        {/* Features Interactive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {service.features.map((feature, i) => (
            <div key={i} className="bg-alternate p-10 hover:-translate-y-2 transition-transform duration-500 border-t-4 border-transparent hover:border-accent-gold cursor-pointer group">
              <span className="text-4xl font-black text-accent-base/50 group-hover:text-accent-gold/50 transition-colors mb-4 block">
                0{i + 1}
              </span>
              <h3 className="text-xl font-bold text-foreground">
                {feature}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
