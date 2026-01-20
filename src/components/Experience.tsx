import { Badge } from "@/components/ui/badge";
import logoFoton from "@/assets/logo-foton.png";
import logoSunac from "@/assets/logo-sunac.png";
import logoZhihu from "@/assets/logo-zhihu.png";
import logoQust from "@/assets/logo-qust.png";

export default function Experience() {
  const experiences = [
    {
      company: "杭州青苒科技集团",
      role: "产品与运营负责人",
      period: "2020 - 至今",
      desc: "主导“喵晓法”APP（普法类）及内容生态构建。",
      highlights: [
        "从0到1策划APP，上线半年注册用户突破50万+",
        "打造《民法典》、《法治动漫》等核心栏目，建立内容壁垒",
        "联手知乎、内蒙古团委、公安厅反诈中心举办省级推广活动",
        "推动上海澜亭律所入驻，与杭师大法学院合作推出法治音频剧"
      ]
    },
    {
      company: "青岛全诚影视 / 杭州尘玊传媒",
      role: "广告导演",
      period: "2015 - 2020",
      desc: "负责商业TVC、品牌宣传片与纪录片的拍摄制作。",
      highlights: [
        "执导融创EFC海归宣传片、福田汽车广告片、海洋局招商片",
        "涵盖少儿综艺、纪录片、电商广告等多元类型",
        "具备极强的视觉叙事能力与现场调度经验"
      ]
    }
  ];

  const logos = [
    { src: logoZhihu, alt: "知乎" },
    { src: logoSunac, alt: "融创中国" },
    { src: logoFoton, alt: "福田汽车" },
    { src: logoQust, alt: "青岛科技大学" },
  ];

  return (
    <section id="experience" className="py-24 bg-card/20 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-primary font-display text-sm tracking-[0.2em] uppercase mb-4">项目经历 / Experience</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              实战成果 <br/>
              <span className="text-muted-foreground">数据与作品见证实力</span>
            </h3>
          </div>
          
          {/* Logo Wall */}
          <div className="flex items-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {logos.map((logo, idx) => (
              <img key={idx} src={logo.src} alt={logo.alt} className="h-8 md:h-10 object-contain" />
            ))}
          </div>
        </div>

        <div className="relative border-l border-white/10 ml-3 md:ml-8 space-y-16">
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-8 md:pl-16">
              {/* Timeline Dot */}
              <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-background"></div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                  <h4 className="text-2xl font-display font-bold text-foreground mb-1">{exp.company}</h4>
                  <div className="text-primary font-medium mb-2">{exp.role}</div>
                  <div className="text-sm text-muted-foreground font-mono">{exp.period}</div>
                </div>
                
                <div className="lg:col-span-2">
                  <p className="text-lg text-foreground mb-4 font-medium">{exp.desc}</p>
                  <ul className="space-y-3">
                    {exp.highlights.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-muted-foreground text-base">
                         <span className="w-1.5 h-1.5 rounded-full bg-white/20 mt-2.5 shrink-0"></span>
                         <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex gap-2">
                    {index === 0 && (
                      <>
                        <Badge variant="outline" className="border-white/10 text-muted-foreground">Product Growth</Badge>
                        <Badge variant="outline" className="border-white/10 text-muted-foreground">Operations</Badge>
                      </>
                    )}
                    {index === 1 && (
                      <>
                        <Badge variant="outline" className="border-white/10 text-muted-foreground">Direction</Badge>
                        <Badge variant="outline" className="border-white/10 text-muted-foreground">Commercial</Badge>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
