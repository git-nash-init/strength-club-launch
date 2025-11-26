import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, ChevronRight } from "lucide-react";
import gymLogo from "@/assets/gym-logo.png";
import heroFitness from "@/assets/hero-fitness.png";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";
import boxingAction from "@/assets/boxing-action.jpg";
import membershipBg from "@/assets/membership-bg.jpg";
import workoutBg from "@/assets/workout-bg.jpg";
import nutritionBg from "@/assets/nutrition-bg.jpg";
import cardioBg from "@/assets/cardio-program.jpg";
import strengthBg from "@/assets/pure-strength.jpg";
import yogaBg from "@/assets/power-yoga.jpg";
import termsLicence from "@/assets/terms-licence.jpg";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";
import gymImage2 from "@/assets/gym-image-2.png";
import gymImage3 from "@/assets/gym-image-3.png";
import gymImage4 from "@/assets/gym-image-4.png";
import gymImage1 from "@/assets/gym-image-1.png";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar navigate={navigate} />
      <HeroSection navigate={navigate} />
      <GymCarouselSection />
      <TeamSection />
      <ReviewsSection />
      <BoxingSection />
      <BMISection />
      <ProgramCardsSection />
      <ScheduleSection />
      <BlogSection />
      <AdditionalProgramsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

// Navbar Component
const Navbar = ({ navigate }: { navigate: any }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="ml-12">
            <img src={gymLogo} alt="The Strength Club" className="h-28 md:h-32" />
          </div>
          <div className="flex items-center gap-4 mr-12">
            <a href="tel:8369948566" className="hidden md:flex items-center gap-2 text-foreground hover:text-primary transition-colors bg-background/80 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-lg">
              <Phone className="h-5 w-5" />
              <span className="font-semibold">8369948566</span>
            </a>
            <Button 
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-full shadow-lg"
              onClick={() => navigate("/join")}
            >
              JOIN NOW
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// Hero Section
const HeroSection = ({ navigate }: { navigate: any }) => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroFitness} alt="Fitness Training" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/70" />
      </div>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-4"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-6 uppercase">
          The Biggest Premium<br />
          <span className="text-primary">Fitness Destination</span><br />
          at Sakinaka
        </h1>
        <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-12 py-6 font-bold rounded-full" onClick={() => navigate("/join")}>
          START YOUR JOURNEY
        </Button>
      </motion.div>
    </section>
  );
};

// Gym Carousel Section (replacing Functional Fitness Section)
const GymCarouselSection = () => {
  const images = [gymImage1, gymImage2, gymImage3, gymImage4];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase">
            Our <span className="text-primary">Facilities</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
            Explore our state-of-the-art gym facilities designed to help you achieve your fitness goals.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer"
            >
              <img 
                src={img} 
                alt={`Gym facility ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Team Section
const TeamSection = () => {
  const coaches = [
    { name: "JOHN ANDERSON", title: "HEAD COACH", image: coach1 },
    { name: "SARAH MARTINEZ", title: "SENIOR TRAINER", image: coach2 },
    { name: "MIKE JOHNSON", title: "FITNESS EXPERT", image: coach3 }
  ];

  return (
    <section className="py-20 bg-[#1a1a1a]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase text-white">
            Team Of Expert
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-primary uppercase">
            Coaches
          </h3>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coaches.map((coach, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img 
                  src={coach.image} 
                  alt={coach.name}
                  className="w-full aspect-[3/4] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <h4 className="text-xl font-bold text-white text-center">{coach.name}</h4>
              <p className="text-primary font-semibold text-center">{coach.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Reviews Section
const ReviewsSection = () => {
  const reviews = [
    { name: "Raj Patel", rating: 5, text: "Best gym in Sakinaka! The trainers are professional and the facility is top-notch. I've achieved incredible results in just 3 months." },
    { name: "Priya Sharma", rating: 5, text: "Amazing atmosphere and excellent equipment. The coaches really care about your progress and push you to reach your goals." }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 uppercase"
        >
          Reviews From <span className="text-primary">You</span>
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="p-6 hover:shadow-xl transition-all duration-300 border-border bg-card group hover:-translate-y-2">
                <CardContent className="pt-4">
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <span key={i} className="text-primary text-xl">★</span>
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">{review.text}</p>
                  <p className="font-bold text-foreground">{review.name}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Boxing Action Section
const BoxingSection = () => {
  return (
    <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
      <img src={boxingAction} alt="Boxing Training" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-background/50" />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative z-10 text-center"
      >
        <h2 className="text-5xl md:text-6xl font-bold text-white uppercase mb-6">
          Push Your <span className="text-primary">Limits</span>
        </h2>
      </motion.div>
    </section>
  );
};

// BMI Calculator Section
const BMISection = () => {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);

  const calculateBMI = () => {
    if (weight && height) {
      const heightInMeters = parseFloat(height) / 100;
      const bmiValue = parseFloat(weight) / (heightInMeters * heightInMeters);
      setBmi(parseFloat(bmiValue.toFixed(1)));
    }
  };

  const bmiCategories = [
    { range: "Below 18.5", category: "Underweight" },
    { range: "18.5 - 24.9", category: "Normal weight" },
    { range: "25.0 - 29.9", category: "Overweight" },
    { range: "30.0 and Above", category: "Obese" }
  ];

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase">
            What Is <span className="text-primary">BMI</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Body Mass Index (BMI) is a measure of body fat based on height and weight that applies to adult men and women.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card className="p-8 border-border">
            <CardContent className="space-y-4 pt-4">
              <div>
                <label className="block mb-2 font-semibold text-foreground">Weight (kg)</label>
                <Input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="Enter your weight"
                  className="bg-background"
                />
              </div>
              <div>
                <label className="block mb-2 font-semibold text-foreground">Height (cm)</label>
                <Input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="Enter your height"
                  className="bg-background"
                />
              </div>
              <Button onClick={calculateBMI} className="w-full bg-primary hover:bg-primary/90 font-bold rounded-full">
                CALCULATE BMI
              </Button>
              {bmi && (
                <div className="text-center p-6 bg-primary/10 rounded-lg border-2 border-primary">
                  <p className="text-3xl font-bold text-primary mb-2">{bmi}</p>
                  <p className="text-foreground font-semibold">
                    {bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal weight" : bmi < 30 ? "Overweight" : "Obese"}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
          <div className="space-y-4">
            {bmiCategories.map((cat, index) => (
              <Card key={index} className="p-4 border-border hover:border-primary transition-colors">
                <CardContent className="flex justify-between items-center pt-2">
                  <span className="font-bold text-foreground">{cat.range}</span>
                  <span className="text-muted-foreground">{cat.category}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Program Cards Section
const ProgramCardsSection = () => {
  const programs = [
    { title: "MEMBERSHIP", description: "Flexible membership plans for every fitness goal", image: membershipBg },
    { title: "WORKOUT", description: "Customized training programs designed by experts", image: workoutBg },
    { title: "NUTRITION", description: "Professional diet plans and meal guidance", image: nutritionBg }
  ];

  const handleRedirect = () => {
    window.open("https://crm.thestrengthclub.in/public-enquiry", "_blank");
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-lg cursor-pointer h-[400px]"
              onClick={handleRedirect}
            >
              <img 
                src={program.image} 
                alt={program.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
              <div className="relative h-full flex flex-col justify-end p-8 text-white">
                <h3 className="text-3xl font-bold mb-3 uppercase">{program.title}</h3>
                <p className="text-gray-200 mb-4">{program.description}</p>
                <Button 
                  variant="outline" 
                  className="w-fit border-white text-white hover:bg-white hover:text-background transition-all rounded-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRedirect();
                  }}
                >
                  LEARN MORE <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Schedule Section
const ScheduleSection = () => {
  const schedule = [
    { day: "MONDAY", classes: ["6:00 AM - Strength Training", "9:00 AM - HIIT", "6:00 PM - CrossFit"] },
    { day: "TUESDAY", classes: ["6:00 AM - Cardio Blast", "9:00 AM - Yoga Flow", "6:00 PM - Strength"] },
    { day: "WEDNESDAY", classes: ["6:00 AM - Functional Training", "9:00 AM - HIIT", "6:00 PM - Boxing"] },
    { day: "THURSDAY", classes: ["6:00 AM - Cardio", "9:00 AM - Pilates", "6:00 PM - Strength"] },
    { day: "FRIDAY", classes: ["6:00 AM - Power Training", "9:00 AM - HIIT", "6:00 PM - CrossFit"] },
    { day: "SATURDAY", classes: ["8:00 AM - Group Training", "10:00 AM - Yoga"] },
    { day: "SUNDAY", classes: ["8:00 AM - Strength", "10:00 AM - Recovery Session"] }
  ];

  return (
    <section className="py-20 bg-[#1a1a1a]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase text-white">
            Working Hours And
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-primary uppercase">
            Classes
          </h3>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {schedule.map((day, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-background/10 p-6 rounded-lg border border-border hover:border-primary transition-colors"
            >
              <h4 className="text-xl font-bold text-primary mb-4">{day.day}</h4>
              <div className="space-y-2">
                {day.classes.map((cls, i) => (
                  <p key={i} className="text-gray-300 text-sm">{cls}</p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Blog Section
const BlogSection = () => {
  const blogs = [
    { title: "10 TIPS TO GET YOUR DREAM BODY", image: blog1, date: "March 15, 2025" },
    { title: "WHY STRENGTH TRAINING IS IMPORTANT", image: blog2, date: "March 10, 2025" },
    { title: "HEALTHY MEAL PREP IDEAS FOR FITNESS", image: blog3, date: "March 5, 2025" }
  ];

  const handleRedirect = () => {
    window.open("https://crm.thestrengthclub.in/public-enquiry", "_blank");
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold uppercase">
            Latest Blog <span className="text-primary">Posts</span>
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group cursor-pointer"
              onClick={handleRedirect}
            >
              <div className="relative overflow-hidden rounded-lg mb-4 aspect-video">
                <img 
                  src={blog.image} 
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <p className="text-primary text-sm mb-2">{blog.date}</p>
              <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{blog.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Additional Programs Section
const AdditionalProgramsSection = () => {
  const programs = [
    { title: "CARDIO PROGRAM", description: "High-intensity cardio workouts", image: cardioBg },
    { title: "PURE STRENGTH", description: "Build muscle and power", image: strengthBg },
    { title: "TERMS & LICENCE", description: "Membership information", image: termsLicence },
    { title: "POWER YOGA", description: "Flexibility and balance", image: yogaBg }
  ];

  const handleRedirect = () => {
    window.open("https://crm.thestrengthclub.in/public-enquiry", "_blank");
  };

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-lg cursor-pointer h-[350px]"
              onClick={handleRedirect}
            >
              <img 
                src={program.image} 
                alt={program.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
              <div className="relative h-full flex flex-col justify-end p-8 text-white">
                <h3 className="text-3xl font-bold mb-2 uppercase">{program.title}</h3>
                <p className="text-gray-200 mb-4">{program.description}</p>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="w-fit border-white text-white hover:bg-white hover:text-background rounded-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRedirect();
                  }}
                >
                  VIEW DETAILS
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase">
            Feel Free To
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-primary uppercase">
            Ask Anything
          </h3>
        </motion.div>
        <Card className="max-w-2xl mx-auto p-8 border-border">
          <CardContent className="space-y-6 pt-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2 font-semibold text-foreground">Name</label>
                <Input placeholder="Your name" className="bg-background" />
              </div>
              <div>
                <label className="block mb-2 font-semibold text-foreground">Email</label>
                <Input type="email" placeholder="Your email" className="bg-background" />
              </div>
            </div>
            <div>
              <label className="block mb-2 font-semibold text-foreground">Phone</label>
              <Input type="tel" placeholder="Your phone number" className="bg-background" />
            </div>
            <div>
              <label className="block mb-2 font-semibold text-foreground">Message</label>
              <Textarea placeholder="Your message" rows={5} className="bg-background" />
            </div>
            <Button className="w-full bg-primary hover:bg-primary/90 font-bold text-lg rounded-full">
              SEND MESSAGE
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-[#1a1a1a] text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <img src={gymLogo} alt="The Strength Club" className="h-32 mb-4" />
            <p className="text-gray-400 text-sm">
              The biggest premium fitness destination at Sakinaka. Transform your body and mind with us.
            </p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-4 text-primary">QUICK LINKS</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Programs</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Trainers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-4 text-primary">LOCATION</h4>
            <div className="space-y-3 text-gray-400 text-sm">
              <div className="flex gap-2">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                <span>5th Floor, Dilkap Center, Sakinaka, Andheri East, Mumbai 400072</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-4 text-primary">CONTACT</h4>
            <div className="space-y-3 text-gray-400 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                <a href="tel:8369948566" className="hover:text-primary transition-colors">8369948566</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary" />
                <a href="mailto:info@thestrengthclub.com" className="hover:text-primary transition-colors">
                  info@thestrengthclub.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <span>Mon-Sat: 6AM - 11PM<br />Sunday: 8AM - 8PM</span>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} The Strength Club. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Index;
