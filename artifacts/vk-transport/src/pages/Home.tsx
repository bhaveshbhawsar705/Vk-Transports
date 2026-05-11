import React, { useEffect, useRef, useState } from "react";
import truckHeroImage from "../assets/hero-truck.png";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  Truck, 
  Package, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  Users, 
  Globe, 
  Menu,
  X,
  ChevronRight,
  Quote
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

// --- ANIMATION HELPER ---
const AnimatedSection = ({ 
  children, 
  className = "", 
  delay = 0 
}: { 
  children: React.ReactNode; 
  className?: string;
  delay?: number;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// --- COUNTER COMPONENT ---
const AnimatedCounter = ({ end, label, duration = 2000 }: { end: number; label: string; duration?: number }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    
    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <div ref={ref} className="text-center p-6 bg-card rounded-lg border border-border">
      <div className="text-4xl md:text-5xl font-sans font-bold text-primary mb-2">
        {count.toLocaleString()}+
      </div>
      <div className="text-sm md:text-base text-muted-foreground uppercase tracking-wider font-semibold">
        {label}
      </div>
    </div>
  );
};

// --- FORM SCHEMA ---
const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Valid phone number required"),
  fromCity: z.string().min(2, "Origin city is required"),
  toCity: z.string().min(2, "Destination city is required"),
  cargoType: z.string().min(1, "Please select a cargo type"),
});

// --- MAIN PAGE COMPONENT ---
export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      fromCity: "",
      toCity: "",
      cargoType: "",
    },
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log(values);
    toast({
      title: "Quote Request Sent",
      description: "Our team will contact you shortly with your free quote.",
      variant: "default",
    });
    form.reset();
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-white">
      
      {/* --- NAVBAR --- */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/90 backdrop-blur-md border-b border-border py-3 shadow-lg" : "bg-transparent py-5"
      }`}>
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo("hero")}>
            <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-sm transform -skew-x-12">
              <Truck className="text-white w-6 h-6 transform skew-x-12" />
            </div>
            <span className="font-sans text-2xl font-bold tracking-tight">VK TRANSPORT</span>
          </div>

          <div className="hidden md:flex items-center gap-8 font-sans font-medium uppercase tracking-wide text-sm">
            <button onClick={() => scrollTo("services")} className="hover:text-primary transition-colors">Services</button>
            <button onClick={() => scrollTo("about")} className="hover:text-primary transition-colors">About</button>
            <button onClick={() => scrollTo("why-us")} className="hover:text-primary transition-colors">Why Us</button>
            
            <div className="flex items-center gap-2 text-primary font-bold ml-4">
              <Phone className="w-4 h-4" />
              <span>+91 98765 43210</span>
            </div>
            
            <Button onClick={() => scrollTo("quote")} className="font-sans uppercase tracking-wider rounded-none font-bold">
              Get Quote
            </Button>
          </div>

          <button className="md:hidden text-foreground" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-card border-b border-border shadow-xl p-4 flex flex-col gap-4 font-sans font-medium uppercase text-center">
            <button onClick={() => scrollTo("services")} className="py-2 hover:text-primary">Services</button>
            <button onClick={() => scrollTo("about")} className="py-2 hover:text-primary">About</button>
            <button onClick={() => scrollTo("why-us")} className="py-2 hover:text-primary">Why Us</button>
            <div className="py-2 text-primary font-bold flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" /> +91 98765 43210
            </div>
            <Button onClick={() => scrollTo("quote")} className="w-full font-sans uppercase rounded-none">Get Quote</Button>
          </div>
        )}
      </nav>

      {/* --- HERO BANNER --- */}
      <section id="hero" className="relative min-h-[90vh] flex items-center pt-20">
        {/* Truck background image */}
        <div className="absolute inset-0 z-0">
          <img
            src={truckHeroImage}
            alt="VK Transport freight truck"
            className="w-full h-full object-cover object-center"
          />
          {/* Dark gradient overlay — heavier on left for text legibility, lighter on right */}
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
          {/* Bottom fade into the next section */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <AnimatedSection>
              <div className="inline-block px-3 py-1 bg-primary/10 text-primary border border-primary/20 text-sm font-sans uppercase tracking-wider font-bold mb-6">
                Ahmedabad's Trusted Freight Partner
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={100}>
              <h1 className="font-sans text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1] uppercase mb-6 tracking-tight">
                Moving India's <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-red-400">Cargo</span>
              </h1>
            </AnimatedSection>
            
            <AnimatedSection delay={200}>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
                Reliable, on-time delivery across the nation. Experience the firm handshake of decades of logistics expertise.
              </p>
            </AnimatedSection>
            
            <AnimatedSection delay={300} className="flex flex-wrap gap-4">
              <Button size="lg" onClick={() => scrollTo("quote")} className="rounded-none font-sans uppercase tracking-widest font-bold text-md px-8 h-14 group">
                Get a Free Quote
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => scrollTo("services")} className="rounded-none font-sans uppercase tracking-widest font-bold text-md px-8 h-14 border-border hover:bg-secondary">
                Our Services
              </Button>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* --- SERVICES --- */}
      <section id="services" className="py-24 bg-card relative">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-sans text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">Core <span className="text-primary">Services</span></h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            <AnimatedSection delay={100}>
              <Card className="bg-background border-border hover:border-primary/50 transition-colors rounded-none h-full group">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                    <Truck className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-sans text-2xl font-bold uppercase mb-3">Road Trucking</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Full truck loads (FTL) and partial loads (PTL) across major national routes. Safe, secure, and monitored transit for all cargo types.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <Card className="bg-background border-border hover:border-primary/50 transition-colors rounded-none h-full group">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                    <Package className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-sans text-2xl font-bold uppercase mb-3">Warehousing</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Secure storage and distribution facilities in strategic locations. Flexible short-term and long-term warehousing solutions.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={300}>
              <Card className="bg-background border-border hover:border-primary/50 transition-colors rounded-none h-full group">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                    <Globe className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-sans text-2xl font-bold uppercase mb-3">Supply Chain</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    End-to-end logistics planning, last-mile delivery, and supply chain optimization tailored to your business needs.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* --- ABOUT US --- */}
      <section id="about" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <div className="relative">
                <div className="aspect-square bg-card border border-border p-8 relative z-10">
                  <div className="absolute inset-0 bg-primary/10 bg-[radial-gradient(#cc0000_1px,transparent_1px)] [background-size:16px_16px] opacity-20"></div>
                  <div className="h-full flex flex-col justify-center">
                    <h3 className="font-sans text-3xl font-bold uppercase mb-4 border-l-4 border-primary pl-4">Our Legacy</h3>
                    <p className="text-lg text-muted-foreground mb-4">
                      Founded in Sarkhej, Ahmedabad, VK Transport began with a single truck and a commitment to keeping promises.
                    </p>
                    <p className="text-lg text-muted-foreground">
                      Today, we operate a nationwide network, moving thousands of tons of cargo daily. We believe in the old-school values of business: a firm handshake, a word kept, and absolute punctuality.
                    </p>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-full h-full bg-primary/20 border border-primary/30 z-0"></div>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={200}>
              <h2 className="font-sans text-4xl md:text-5xl font-bold uppercase tracking-tight mb-8">
                Built on <span className="text-primary">Trust</span> & Experience
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="mt-1 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-sans text-xl font-bold uppercase mb-1">Ahmedabad Hub</h4>
                    <p className="text-muted-foreground">Strategic base in Sarkhej connecting Gujarat to the rest of India seamlessly.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <ShieldCheck className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-sans text-xl font-bold uppercase mb-1">Guaranteed Safety</h4>
                    <p className="text-muted-foreground">Comprehensive cargo insurance and stringent safety protocols for every shipment.</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* --- STATS COUNTER --- */}
      <section className="py-20 border-y border-border relative">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            <AnimatedCounter end={50000} label="Packages Delivered" />
            <AnimatedCounter end={2000} label="Satisfied Clients" />
            <AnimatedCounter end={15} label="Years Experience" />
            <AnimatedCounter end={200} label="Employees" />
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section id="why-us" className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-sans text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">Why <span className="text-primary">VK Transport</span></h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-x-8 gap-y-12">
            {[
              { icon: Clock, title: "On-Time Delivery", desc: "We understand that time is money. Our routing ensures strict adherence to schedules." },
              { icon: MapPin, title: "GPS Tracking", desc: "Real-time visibility into your cargo's journey for complete peace of mind." },
              { icon: Users, title: "Experienced Team", desc: "Veteran drivers and logistics planners who know Indian roads inside out." },
              { icon: Globe, title: "All-India Network", desc: "Extensive reach connecting tier 1 cities and remote corners alike." },
              { icon: ShieldCheck, title: "Competitive Rates", desc: "Transparent pricing with no hidden costs or surprise surcharges." },
              { icon: Phone, title: "24/7 Support", desc: "Round-the-clock dedicated customer service team ready to assist." },
            ].map((feature, idx) => (
              <AnimatedSection key={idx} delay={idx * 100} className="flex gap-4">
                <div className="shrink-0">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h4 className="font-sans text-xl font-bold uppercase mb-2">{feature.title}</h4>
                  <p className="text-muted-foreground">{feature.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-sans text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">Client <span className="text-primary">Word</span></h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Rajesh Patel", location: "Ahmedabad", quote: "VK Transport has been handling our textile shipments for 5 years. Absolute professionals. They deliver when they say they will." },
              { name: "Suresh Shah", location: "Surat", quote: "In the machinery business, delays cost lakhs. VK's FTL service is the most reliable we've found in Gujarat. A true partner." },
              { name: "Meena Desai", location: "Baroda", quote: "Their team is responsive, and their tracking gives us peace of mind. We don't have to chase them; they update us proactively." }
            ].map((testimonial, idx) => (
              <AnimatedSection key={idx} delay={idx * 100}>
                <Card className="bg-background border-border rounded-none h-full relative">
                  <Quote className="absolute top-4 right-4 w-12 h-12 text-primary/10" />
                  <CardContent className="p-8 flex flex-col justify-between h-full pt-12">
                    <p className="text-lg italic text-muted-foreground mb-8">"{testimonial.quote}"</p>
                    <div>
                      <div className="font-sans font-bold uppercase text-lg">{testimonial.name}</div>
                      <div className="text-sm text-primary">{testimonial.location}</div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* --- GET QUOTE FORM --- */}
      <section id="quote" className="py-24 relative">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-card"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <AnimatedSection className="max-w-4xl mx-auto bg-background border border-border p-8 md:p-12 shadow-2xl">
            <div className="text-center mb-10">
              <h2 className="font-sans text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">Request a <span className="text-primary">Quote</span></h2>
              <p className="text-muted-foreground">Fill out the details below and we'll get back to you within 2 hours.</p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans uppercase tracking-wider text-xs">Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Company / Contact Name" className="rounded-none bg-secondary border-border h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans uppercase tracking-wider text-xs">Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+91" className="rounded-none bg-secondary border-border h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="fromCity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans uppercase tracking-wider text-xs">Origin City</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. Ahmedabad" className="rounded-none bg-secondary border-border h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="toCity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans uppercase tracking-wider text-xs">Destination City</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. Mumbai" className="rounded-none bg-secondary border-border h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="cargoType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-sans uppercase tracking-wider text-xs">Cargo Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="rounded-none bg-secondary border-border h-12">
                            <SelectValue placeholder="Select cargo category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="rounded-none border-border bg-card">
                          <SelectItem value="electronics">Electronics</SelectItem>
                          <SelectItem value="textiles">Textiles & Garments</SelectItem>
                          <SelectItem value="fmcg">FMCG</SelectItem>
                          <SelectItem value="machinery">Industrial Machinery</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" size="lg" className="w-full rounded-none font-sans uppercase tracking-widest font-bold h-14 text-lg mt-8">
                  Get Estimate Now
                </Button>
              </form>
            </Form>
          </AnimatedSection>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-card border-t-4 border-primary pt-16 pb-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-sm transform -skew-x-12">
                  <Truck className="text-white w-5 h-5 transform skew-x-12" />
                </div>
                <span className="font-sans text-2xl font-bold tracking-tight text-white">VK TRANSPORT</span>
              </div>
              <p className="text-muted-foreground mb-6 max-w-sm">
                Established road freight company delivering reliability, transparency, and peace of mind across India.
              </p>
            </div>

            <div>
              <h4 className="font-sans font-bold uppercase text-white mb-6">Quick Links</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><button onClick={() => scrollTo("hero")} className="hover:text-primary transition-colors">Home</button></li>
                <li><button onClick={() => scrollTo("services")} className="hover:text-primary transition-colors">Services</button></li>
                <li><button onClick={() => scrollTo("about")} className="hover:text-primary transition-colors">About Us</button></li>
                <li><button onClick={() => scrollTo("quote")} className="hover:text-primary transition-colors">Get Quote</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-sans font-bold uppercase text-white mb-6">Contact</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0" />
                  <span>Sarkhej-Bavla Highway,<br/>Ahmedabad, Gujarat 382210</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <span>+91 98765 43210</span>
                </li>
                <li className="flex gap-3">
                  <Mail className="w-5 h-5 text-primary shrink-0" />
                  <span>inquiries@vktransport.in</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} VK Transport. All rights reserved.</p>
            <p>Moving India Forward</p>
          </div>
        </div>
      </footer>
    </div>
  );
}