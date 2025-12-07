import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Star,
  Instagram,
  Facebook,
  Linkedin,
  Twitter,
  Upload,
  Trash2,
  Plus,
  DollarSign,
  Calculator,
  User,
  LogOut,
  Check,
} from "lucide-react";

/* --- MOCK DATA & ASSETS --- */

const INITIAL_PROJECTS = [
  {
    id: 1,
    title: "Obsidian Penthouse",
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1000",
    videoId: "dQw4w9WgXcQ",
  },
  {
    id: 2,
    title: "Azure Villa",
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 3,
    title: "Tech Corp Lobby",
    category: "Commercial",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 4,
    title: "Minimalist Kitchen",
    category: "Kitchen",
    image:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 5,
    title: "Modern Office Space",
    category: "Commercial",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 6,
    title: "Luxury Bathroom",
    category: "Bathroom",
    image:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=1000",
  },
];

const INITIAL_SERVICES = [
  {
    id: 1,
    title: "Interior Design",
    desc: "Full-service luxury planning and execution for residential and commercial spaces.",
    icon: "✨",
  },
  {
    id: 2,
    title: "Smart Kitchens",
    desc: "Automated culinary spaces with cutting-edge technology and elegant design.",
    icon: "🍳",
  },
  {
    id: 3,
    title: "Commercial Spaces",
    desc: "Offices and retail spaces that inspire productivity and creativity.",
    icon: "🏢",
  },
  {
    id: 4,
    title: "Lighting Design",
    desc: "Ambiance engineering with custom lighting solutions.",
    icon: "💡",
  },
  {
    id: 5,
    title: "3D Visualization",
    desc: "Photorealistic renders before construction begins.",
    icon: "🎨",
  },
  {
    id: 6,
    title: "Furniture Selection",
    desc: "Curated pieces from world-renowned designers.",
    icon: "🛋️",
  },
];

const INITIAL_BEFORE_AFTER = [
  {
    id: 1,
    title: "Living Room Transformation",
    before:
      "https://images.unsplash.com/photo-1503595679914-bc557c6b939c?auto=format&fit=crop&q=80&w=800",
    after:
      "https://images.unsplash.com/photo-1600566752355-35792bedcfe1?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Kitchen Makeover",
    before:
      "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?auto=format&fit=crop&q=80&w=800",
    after:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800",
  },
];

const INITIAL_TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Homeowner",
    type: "text",
    content:
      "Absolutely transformed our living space. The attention to detail is unmatched and every corner feels like a masterpiece.",
    rating: 5,
  },
  {
    id: 2,
    name: "Video Review - Michael Chen",
    role: "Business Owner",
    type: "video",
    content: "LXb3EKWsInQ",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Interior Enthusiast",
    type: "text",
    content:
      "Professional, creative, and incredibly efficient. Our dream home became a reality!",
    rating: 5,
  },
];

const CALCULATOR_DATA = {
  materials: [
    { id: 1, name: "Standard Wood Flooring", price: 50, unit: "sqft" },
    { id: 2, name: "Italian Marble", price: 120, unit: "sqft" },
    { id: 3, name: "Engineered Hardwood", price: 75, unit: "sqft" },
    { id: 4, name: "Luxury Vinyl Tile", price: 40, unit: "sqft" },
    { id: 5, name: "Gold Leaf Accents", price: 300, unit: "item" },
    { id: 6, name: "Custom Cabinetry", price: 500, unit: "unit" },
  ],
  laborRate: 40, // per sqft
  taxRate: 0.18, // 18%
};

/* --- REUSABLE COMPONENTS --- */

// Carousel Component
const Carousel = ({ items, renderItem, autoSlide = true, interval = 4000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!autoSlide || isPaused || items.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, interval);
    return () => clearInterval(timer);
  }, [currentIndex, isPaused, autoSlide, items.length, interval]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  if (!items.length)
    return (
      <div className="text-gray-500 italic text-center py-8">
        No items available.
      </div>
    );

  return (
    <div
      className="relative group w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="overflow-hidden rounded-xl">
        <motion.div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {items.map((item, index) => (
            <div key={item.id || index} className="w-full flex-shrink-0 px-2">
              {renderItem(item)}
            </div>
          ))}
        </motion.div>
      </div>

      {items.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-2 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-2 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
            aria-label="Next slide"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {items.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex ? "bg-white w-8" : "bg-white/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// Before/After Slider Component
const BeforeAfterSlider = ({ before, after, title }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-96 overflow-hidden rounded-xl cursor-col-resize select-none"
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseUp={() => setIsDragging(false)}
      onTouchEnd={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
    >
      {/* After Image */}
      <img
        src={after}
        alt={`${title} - After`}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Before Image with Clip */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img
          src={before}
          alt={`${title} - Before`}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Slider Control */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
        style={{ left: `${sliderPosition}%` }}
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center cursor-grab active:cursor-grabbing"
          onMouseDown={() => setIsDragging(true)}
          onTouchStart={() => setIsDragging(true)}
        >
          <ChevronLeft size={16} className="text-gray-700 -mr-1" />
          <ChevronRight size={16} className="text-gray-700 -ml-1" />
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-semibold">
        Before
      </div>
      <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-semibold">
        After
      </div>
    </div>
  );
};

/* --- MAIN APP --- */

export default function App() {
  const [view, setView] = useState("home"); // home, admin-login, admin-dashboard
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [beforeAfter, setBeforeAfter] = useState(INITIAL_BEFORE_AFTER);
  const [testimonials, setTestimonials] = useState(INITIAL_TESTIMONIALS);
  const [adminPassword, setAdminPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Calculator State
  const [calcArea, setCalcArea] = useState("");
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [calcTotal, setCalcTotal] = useState(0);

  const categories = ["All", ...new Set(projects.map((p) => p.category))];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  // Admin Login
  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminPassword === "admin123") {
      setIsAuthenticated(true);
      setView("admin-dashboard");
    } else {
      alert("Incorrect password!");
    }
  };

  // Calculator Logic
  const calculateTotal = () => {
    if (!calcArea || selectedMaterials.length === 0) {
      alert("Please enter area and select materials");
      return;
    }

    const area = parseFloat(calcArea);
    let materialCost = 0;

    selectedMaterials.forEach((matId) => {
      const material = CALCULATOR_DATA.materials.find((m) => m.id === matId);
      if (material.unit === "sqft") {
        materialCost += material.price * area;
      } else {
        materialCost += material.price;
      }
    });

    const laborCost = CALCULATOR_DATA.laborRate * area;
    const subtotal = materialCost + laborCost;
    const tax = subtotal * CALCULATOR_DATA.taxRate;
    const total = subtotal + tax;

    setCalcTotal(total);
  };

  const toggleMaterial = (matId) => {
    setSelectedMaterials((prev) =>
      prev.includes(matId)
        ? prev.filter((id) => id !== matId)
        : [...prev, matId],
    );
  };

  // Render Functions
  const renderNavbar = () => (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-md z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          <div
            className="text-2xl font-bold gradient-text cursor-pointer"
            onClick={() => setView("home")}
          >
            LuxeInteriors
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#portfolio"
              className="hover:text-purple-600 transition-colors font-medium"
            >
              Portfolio
            </a>
            <a
              href="#services"
              className="hover:text-purple-600 transition-colors font-medium"
            >
              Services
            </a>
            <a
              href="#testimonials"
              className="hover:text-purple-600 transition-colors font-medium"
            >
              Testimonials
            </a>
            <a
              href="#calculator"
              className="hover:text-purple-600 transition-colors font-medium"
            >
              Calculator
            </a>
            <a
              href="#contact"
              className="hover:text-purple-600 transition-colors font-medium"
            >
              Contact
            </a>
            {!isAuthenticated && (
              <button
                onClick={() => setView("admin-login")}
                className="flex items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors"
              >
                <User size={18} />
                Admin
              </button>
            )}
            {isAuthenticated && (
              <button
                onClick={() => setView("admin-dashboard")}
                className="btn-primary py-2"
              >
                Dashboard
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden bg-white border-t"
            >
              <div className="py-4 space-y-3">
                <a
                  href="#portfolio"
                  className="block hover:text-purple-600 transition-colors py-2"
                >
                  Portfolio
                </a>
                <a
                  href="#services"
                  className="block hover:text-purple-600 transition-colors py-2"
                >
                  Services
                </a>
                <a
                  href="#testimonials"
                  className="block hover:text-purple-600 transition-colors py-2"
                >
                  Testimonials
                </a>
                <a
                  href="#calculator"
                  className="block hover:text-purple-600 transition-colors py-2"
                >
                  Calculator
                </a>
                <a
                  href="#contact"
                  className="block hover:text-purple-600 transition-colors py-2"
                >
                  Contact
                </a>
                {!isAuthenticated && (
                  <button
                    onClick={() => {
                      setView("admin-login");
                      setIsMenuOpen(false);
                    }}
                    className="block w-full text-left hover:text-purple-600 transition-colors py-2"
                  >
                    Admin Login
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );

  const renderHero = () => (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000)",
          filter: "brightness(0.6)",
        }}
      />
      <div className="relative z-10 text-center text-white px-4">
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          Transform Your Space
        </motion.h1>
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto"
        >
          Where luxury meets functionality. Experience interior design that
          tells your story.
        </motion.p>
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#portfolio" className="btn-primary">
            View Portfolio
          </a>
          <a
            href="#contact"
            className="btn-secondary text-white border-white hover:bg-white hover:text-gray-900"
          >
            Get Consultation
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronRight className="text-white rotate-90" size={32} />
      </div>
    </section>
  );

  const renderPortfolio = () => (
    <section id="portfolio" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Portfolio</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore our curated collection of transformative interior design
            projects
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="card overflow-hidden group cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {project.videoId && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play size={48} className="text-white" />
                    </div>
                  )}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-purple-600">
                    {project.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-600">Click to view details</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );

  const renderServices = () => (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Comprehensive interior design solutions tailored to your vision
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card p-8 text-center hover:scale-105 transition-transform"
            >
              <div className="text-6xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );

  const renderBeforeAfter = () => (
    <section className="section-padding bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="container-custom">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Transformations
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Witness the power of design through our before & after showcases
          </p>
        </motion.div>

        <Carousel
          items={beforeAfter}
          autoSlide={false}
          renderItem={(item) => (
            <div className="px-4">
              <h3 className="text-2xl font-bold text-center mb-4">
                {item.title}
              </h3>
              <BeforeAfterSlider
                before={item.before}
                after={item.after}
                title={item.title}
              />
            </div>
          )}
        />
      </div>
    </section>
  );

  const renderTestimonials = () => (
    <section id="testimonials" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Client Stories
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Hear from our satisfied clients about their experience
          </p>
        </motion.div>

        <Carousel
          items={testimonials}
          renderItem={(testimonial) => (
            <div className="card p-8 max-w-3xl mx-auto">
              {testimonial.type === "text" ? (
                <>
                  <div className="flex items-center justify-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={24}
                        className="text-yellow-400 fill-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-lg text-gray-700 italic mb-6 text-center">
                    "{testimonial.content}"
                  </p>
                  <div className="text-center">
                    <p className="font-bold text-xl">{testimonial.name}</p>
                    <p className="text-gray-600">{testimonial.role}</p>
                  </div>
                </>
              ) : (
                <div className="aspect-video rounded-lg overflow-hidden">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${testimonial.content}`}
                    title={testimonial.name}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}
            </div>
          )}
        />
      </div>
    </section>
  );

  const renderCalculator = () => (
    <section id="calculator" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Cost Calculator
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Get an instant estimate for your interior design project
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto card p-8">
          <div className="mb-6">
            <label className="block text-lg font-semibold mb-2">
              <Calculator className="inline mr-2" size={20} />
              Area (Square Feet)
            </label>
            <input
              type="number"
              value={calcArea}
              onChange={(e) => setCalcArea(e.target.value)}
              placeholder="Enter area in sqft"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none"
            />
          </div>

          <div className="mb-6">
            <label className="block text-lg font-semibold mb-3">
              Select Materials
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {CALCULATOR_DATA.materials.map((material) => (
                <div
                  key={material.id}
                  onClick={() => toggleMaterial(material.id)}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedMaterials.includes(material.id)
                      ? "border-purple-600 bg-purple-50"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{material.name}</p>
                      <p className="text-sm text-gray-600">
                        ${material.price} per {material.unit}
                      </p>
                    </div>
                    {selectedMaterials.includes(material.id) && (
                      <Check className="text-purple-600" size={24} />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button onClick={calculateTotal} className="btn-primary w-full mb-6">
            <DollarSign className="inline mr-2" size={20} />
            Calculate Total
          </button>

          {calcTotal > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 rounded-lg text-center"
            >
              <p className="text-lg mb-2">Estimated Total Cost</p>
              <p className="text-4xl font-bold">${calcTotal.toFixed(2)}</p>
              <p className="text-sm mt-2 opacity-90">
                *Includes labor, materials, and 18% tax
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );

  const renderContact = () => (
    <section
      id="contact"
      className="section-padding bg-gradient-to-br from-purple-900 to-pink-900 text-white"
    >
      <div className="container-custom">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h2>
          <p className="text-gray-200 text-lg max-w-2xl mx-auto">
            Ready to transform your space? Let's create something extraordinary
            together
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Your Name"
                className="px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border-2 border-white/20 focus:border-white focus:outline-none text-white placeholder-white/60"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border-2 border-white/20 focus:border-white focus:outline-none text-white placeholder-white/60"
              />
            </div>
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border-2 border-white/20 focus:border-white focus:outline-none text-white placeholder-white/60"
            />
            <textarea
              rows="5"
              placeholder="Tell us about your project..."
              className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border-2 border-white/20 focus:border-white focus:outline-none text-white placeholder-white/60"
            />
            <button
              type="submit"
              className="btn-primary w-full bg-white text-purple-900 hover:bg-gray-100"
            >
              Send Message
            </button>
          </form>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mt-12">
            <a
              href="#"
              className="bg-white/10 backdrop-blur-sm p-3 rounded-full hover:bg-white/20 transition-all"
            >
              <Instagram size={24} />
            </a>
            <a
              href="#"
              className="bg-white/10 backdrop-blur-sm p-3 rounded-full hover:bg-white/20 transition-all"
            >
              <Facebook size={24} />
            </a>
            <a
              href="#"
              className="bg-white/10 backdrop-blur-sm p-3 rounded-full hover:bg-white/20 transition-all"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="#"
              className="bg-white/10 backdrop-blur-sm p-3 rounded-full hover:bg-white/20 transition-all"
            >
              <Twitter size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );

  const renderFooter = () => (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              LuxeInteriors
            </h3>
            <p className="text-gray-400">
              Transforming spaces into extraordinary experiences since 2015.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#portfolio"
                  className="hover:text-white transition-colors"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-white transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  className="hover:text-white transition-colors"
                >
                  Testimonials
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Contact Info
            </h4>
            <p className="mb-2">📧 info@luxeinteriors.com</p>
            <p className="mb-2">📞 +1 (555) 123-4567</p>
            <p>📍 123 Design Street, NY 10001</p>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
          <p>&copy; 2024 LuxeInteriors. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );

  const renderAdminLogin = () => (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-600 px-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full"
      >
        <div className="text-center mb-8">
          <User size={48} className="mx-auto text-purple-600 mb-4" />
          <h2 className="text-3xl font-bold">Admin Login</h2>
          <p className="text-gray-600 mt-2">
            Access dashboard to manage content
          </p>
        </div>
        <form onSubmit={handleAdminLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-2">Password</label>
            <input
              type="password"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none"
              required
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            Login
          </button>
          <button
            type="button"
            onClick={() => setView("home")}
            className="btn-secondary w-full"
          >
            Back to Home
          </button>
        </form>
        <p className="text-xs text-gray-500 text-center mt-6">
          Demo password: admin123
        </p>
      </motion.div>
    </div>
  );

  const renderAdminDashboard = () => (
    <div className="min-h-screen bg-gray-100 pt-20">
      <div className="container-custom py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Admin Dashboard</h1>
          <div className="flex gap-4">
            <button onClick={() => setView("home")} className="btn-secondary">
              View Site
            </button>
            <button
              onClick={() => {
                setIsAuthenticated(false);
                setView("home");
              }}
              className="btn-primary flex items-center gap-2"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-600 mb-2">
              Total Projects
            </h3>
            <p className="text-4xl font-bold text-purple-600">
              {projects.length}
            </p>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-600 mb-2">
              Services
            </h3>
            <p className="text-4xl font-bold text-pink-600">
              {services.length}
            </p>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-600 mb-2">
              Testimonials
            </h3>
            <p className="text-4xl font-bold text-blue-600">
              {testimonials.length}
            </p>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-600 mb-2">
              B/A Sliders
            </h3>
            <p className="text-4xl font-bold text-green-600">
              {beforeAfter.length}
            </p>
          </div>
        </div>

        {/* Manage Projects */}
        <div className="card p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Manage Projects</h2>
          <button className="btn-primary mb-4 flex items-center gap-2">
            <Plus size={18} />
            Add New Project
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className="border rounded-lg p-4 bg-gray-50"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-32 object-cover rounded mb-2"
                />
                <h3 className="font-semibold mb-1">{project.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{project.category}</p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">
                    Edit
                  </button>
                  <button
                    onClick={() =>
                      setProjects(projects.filter((p) => p.id !== project.id))
                    }
                    className="flex-1 bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 flex items-center justify-center gap-1"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Manage Services */}
        <div className="card p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Manage Services</h2>
          <button className="btn-primary mb-4 flex items-center gap-2">
            <Plus size={18} />
            Add New Service
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((service) => (
              <div
                key={service.id}
                className="border rounded-lg p-4 bg-gray-50"
              >
                <div className="text-3xl mb-2">{service.icon}</div>
                <h3 className="font-semibold mb-1">{service.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{service.desc}</p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">
                    Edit
                  </button>
                  <button
                    onClick={() =>
                      setServices(services.filter((s) => s.id !== service.id))
                    }
                    className="flex-1 bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 flex items-center justify-center gap-1"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="card p-6">
          <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            <button className="btn-primary">
              <Upload className="inline mr-2" size={18} />
              Bulk Upload Images
            </button>
            <button className="btn-secondary">Export Data</button>
            <button className="btn-secondary">View Analytics</button>
          </div>
        </div>
      </div>
    </div>
  );

  // Main Render
  if (view === "admin-login") {
    return renderAdminLogin();
  }

  if (view === "admin-dashboard") {
    return renderAdminDashboard();
  }

  return (
    <div className="min-h-screen">
      {renderNavbar()}
      {renderHero()}
      {renderPortfolio()}
      {renderServices()}
      {renderBeforeAfter()}
      {renderTestimonials()}
      {renderCalculator()}
      {renderContact()}
      {renderFooter()}
    </div>
  );
}
