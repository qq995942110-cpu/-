import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Award, Briefcase, Zap } from "lucide-react";

export default function About() {
  const stats = [
    { label: "影视导演经验", value: "5年+", icon: <Briefcase className="h-5 w-5 text-primary" /> },
    { label: "APP注册用户", value: "50万+", icon: <Users className="h-5 w-5 text-secondary" /> },
    { label: "法律职业资格", value: "A类", icon: <Award className="h-5 w-5 text-accent" /> },
    { label: "AI落地项目", value: "10+", icon: <Zap className="h-5 w-5 text-yellow-400" /> },
  ];

  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-primary font-display text-sm tracking-[0.2em] uppercase mb-4">职业概述 / About Me</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-8">
              跨界融合 <br />
              <span className="text-muted-foreground">从创意到技术的全栈进化</span>
            </h3>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                我是李道畅，一名拥有 <strong className="text-foreground">5年影视广告导演经验</strong>，
                同时精通 <strong className="text-foreground">Python编程</strong> 与拥有 
                <strong className="text-foreground">法律合规（司考A类）</strong> 背景的复合型AI技术专家。
              </p>
              <p>
                在AIGC浪潮中，我不仅仅是工具的使用者，更是工作流的开发者。我深耕 
                <strong className="text-foreground">ComfyUI工作流搭建</strong> 与 
                <strong className="text-foreground">AI影视一致性控制</strong>，
                将复杂的创意需求转化为可执行的代码逻辑。
              </p>
              <p>
                我曾主导“喵晓法”APP从0到1的策划与运营，创造了半年50万+用户的增长奇迹。
                现在，我致力于将这些实战经验转化为企业可落地的标准化课程，
                帮助团队构建既高效又合规的AI内容生产体系。
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Badge variant="secondary" className="px-4 py-2 text-sm bg-primary/10 text-primary border-primary/20">AI Workflow</Badge>
              <Badge variant="secondary" className="px-4 py-2 text-sm bg-secondary/10 text-secondary border-secondary/20">Legal Compliance</Badge>
              <Badge variant="secondary" className="px-4 py-2 text-sm bg-accent/10 text-accent border-accent/20">Film Production</Badge>
              <Badge variant="secondary" className="px-4 py-2 text-sm bg-purple-500/10 text-purple-400 border-purple-500/20">Python Dev</Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="bg-card/50 border-white/5 backdrop-blur-sm hover:bg-card/80 transition-colors group">
                <CardContent className="p-8 flex flex-col justify-center h-full">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
                    {stat.icon}
                  </div>
                  <div className="text-4xl font-bold font-display text-foreground mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
