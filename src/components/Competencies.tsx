import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Shield, Target, GraduationCap, Video, Server, Users, Workflow, BookOpen } from "lucide-react";

export default function Competencies() {
  const competencies = [
    {
      title: "企业AI通识与安全",
      desc: "结合法律背景，确立版权与数据风控红线，保障企业AI应用合规。",
      icon: <Shield className="w-6 h-6 text-primary" />,
      colSpan: "md:col-span-1",
    },
    {
      title: "岗位场景化训练营",
      desc: "针对设计/营销岗定制AI提效实战路径，拒绝通用理论，直击业务痛点。",
      icon: <Target className="w-6 h-6 text-secondary" />,
      colSpan: "md:col-span-1",
    },
    {
      title: "课程体系设计",
      desc: "搭建从入门到高阶工作流的标准化培训体系，实现人才梯队培养。",
      icon: <BookOpen className="w-6 h-6 text-accent" />,
      colSpan: "md:col-span-2",
    },
    {
      title: "工作流深度定制",
      desc: "专精ComfyUI节点开发，解决特定生产痛点，实现自动化交付。",
      icon: <Workflow className="w-6 h-6 text-purple-400" />,
      colSpan: "md:col-span-2",
    },
    {
      title: "影视级内容品控",
      desc: "精准控制AI人物一致性、姿势与场景，达到商业交付标准。",
      icon: <Video className="w-6 h-6 text-pink-400" />,
      colSpan: "md:col-span-1",
    },
    {
      title: "全栈技术落地",
      desc: "具备服务器部署能力，实现环境私有化，保障数据安全。",
      icon: <Server className="w-6 h-6 text-green-400" />,
      colSpan: "md:col-span-1",
    },
    {
      title: "讲师培养与认证",
      desc: "建立内部讲师SOP，赋能企业人才，打造可持续学习生态。",
      icon: <GraduationCap className="w-6 h-6 text-orange-400" />,
      colSpan: "md:col-span-1",
    },
    {
      title: "合规意识嵌入",
      desc: "在工具教学中同步植入法律合规思维，降低企业法律风险。",
      icon: <Users className="w-6 h-6 text-blue-400" />,
      colSpan: "md:col-span-1",
    },
  ];

  return (
    <section id="competencies" className="py-24 bg-card/20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-primary font-display text-sm tracking-[0.2em] uppercase mb-4">核心能力 / Core Competencies</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            技术与艺术的 <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">完美平衡</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {competencies.map((item, index) => (
            <Card 
              key={index} 
              className={`${item.colSpan} bg-background/50 border-white/5 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group`}
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <CardTitle className="text-xl font-display">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
