import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X, Cpu } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "关于我", href: "/about" },
    { name: "核心能力", href: "/competencies" },
    { name: "课程产品", href: "/products" },
    { name: "项目经历", href: "/experience" },
    { name: "联系我", href: "/contact" },
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    setLocation(href);
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        scrolled ? "bg-background/80 backdrop-blur-xl border-white/10 py-3" : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 font-display font-bold text-xl tracking-wider cursor-pointer"
          onClick={() => setLocation("/")}
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-background">
            <Cpu size={20} />
          </div>
          <span>李道畅<span className="text-primary">.AI</span></span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => handleNavClick(item.href)}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest"
            >
              {item.name}
            </button>
          ))}
          <Button 
            variant="outline" 
            className="border-primary/50 text-primary hover:bg-primary/10 ml-4 rounded-full px-6"
            onClick={() => window.open("/home/user/workspace/upload/李道畅简历.doc")}
          >
            下载简历
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-white/10 p-6 md:hidden flex flex-col gap-4 animate-in slide-in-from-top-5">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => handleNavClick(item.href)}
              className="text-lg font-medium text-foreground py-2 border-b border-white/5 text-left"
            >
              {item.name}
            </button>
          ))}
          <Button 
            className="w-full mt-4 bg-primary text-primary-foreground"
            onClick={() => window.open("/home/user/workspace/upload/李道畅简历.doc")}
          >
            下载简历
          </Button>
        </div>
      )}
    </nav>
  );
}
