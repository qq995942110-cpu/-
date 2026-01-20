import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full bg-primary/5 blur-3xl pointer-events-none rounded-full"></div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <h2 className="text-primary font-display text-sm tracking-[0.2em] uppercase mb-4">联系我 / Contact</h2>
        <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-8">
          准备好升级您的 <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">AI生产力了吗？</span>
        </h3>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
          我目前开放接受企业内训、顾问咨询及试讲邀约。欢迎通过以下方式与我联系，获取详细培训方案。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
          <Card className="bg-card/50 border-white/5 backdrop-blur-sm hover:border-primary/30 transition-all group">
            <CardContent className="p-8 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Phone size={20} />
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Mobile</div>
              <div className="text-lg font-bold font-display">156 9815 6902</div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-white/5 backdrop-blur-sm hover:border-primary/30 transition-all group">
            <CardContent className="p-8 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Mail size={20} />
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Email</div>
              <div className="text-lg font-bold font-display">995942110@qq.com</div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-white/5 backdrop-blur-sm hover:border-primary/30 transition-all group">
            <CardContent className="p-8 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <MapPin size={20} />
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Location</div>
              <div className="text-lg font-bold font-display">可全国远程 / 出差</div>
            </CardContent>
          </Card>
        </div>

        <Button 
          size="lg" 
          className="rounded-full px-8 text-lg h-14 bg-foreground text-background hover:bg-white/90"
          onClick={() => window.open("/home/user/workspace/upload/李道畅简历.doc")}
        >
          <Download className="mr-2 h-5 w-5" />
          下载完整简历
        </Button>
      </div>

      <footer className="mt-24 pt-8 border-t border-white/5 text-center text-sm text-muted-foreground">
        <p>© 2026 Li Daochang. All rights reserved.</p>
        <p className="mt-2 text-xs opacity-50">Designed with AI Training expertise.</p>
      </footer>
    </section>
  );
}
