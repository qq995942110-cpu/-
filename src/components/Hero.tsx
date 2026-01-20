import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Mail, ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpeg";
import { useLocation } from "wouter";

export default function Hero() {
  const [_, setLocation] = useLocation();

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="AI Tech Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
      </div>

      <div className="container relative z-10 px-6 pt-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for Hiring & Training
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground leading-tight mb-6 animate-fade-in-up delay-100">
            LI DAOCHANG <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              AI TRAINING EXPERT
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl leading-relaxed animate-fade-in-up delay-200">
            影视导演 / 编程开发 / 法律合规跨界专家。
            <br className="hidden md:block" />
            致力于帮助企业构建“合规、高效、可控”的AI内容生产工作流。
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
            <Button 
              size="lg" 
              className="rounded-full px-8 text-lg h-14 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
              onClick={() => setLocation("/contact")}
            >
              <Mail className="mr-2 h-5 w-5" />
              联系我
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="rounded-full px-8 text-lg h-14 border-white/20 hover:bg-white/5 backdrop-blur-sm"
              onClick={() => window.open("/home/user/workspace/upload/李道畅简历.doc")}
            >
              <Download className="mr-2 h-5 w-5" />
              下载简历
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground/50">
        <ChevronDown size={32} />
      </div>
    </div>
  );
}
