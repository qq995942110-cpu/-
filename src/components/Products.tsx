import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

export default function Products() {
  const products = [
    {
      id: "item-1",
      title: "AI通识与安全规范",
      badge: "基础必修",
      content: "AIGC基础认知、大模型原理普及、法律风险规避（版权/肖像/数据）、企业数据安全实务操作。适合全员普及。",
    },
    {
      id: "item-2",
      title: "ComfyUI 商业影像工作流",
      badge: "核心技能",
      content: "零基础掌握节点式绘图逻辑，搭建可复用的商业摄影工作流。涵盖：商品图生成、模特换装、场景重构，实现高品质商图产出。",
    },
    {
      id: "item-3",
      title: "岗位场景化实战（销售/运营版）",
      badge: "业务提效",
      content: "针对业务痛点定制：批量生成营销海报、小红书图文、话术脚本润色、数字人短视频素材制作。让AI直接服务于KPI。",
    },
    {
      id: "item-4",
      title: "AI 影视制作进阶",
      badge: "高阶专项",
      content: "解决“人物一致性”与“场景稳定性”难题。深入讲解ControlNet精准控制、AnimateDiff动画生成、Ebsynth转绘，打造电影级分镜。",
    },
    {
      id: "item-5",
      title: "Prompt工程与模型微调",
      badge: "深度定制",
      content: "精准提示词编写逻辑（结构化/权重/负向），以及企业专属Lora模型训练入门。让模型更懂企业的品牌调性。",
    },
  ];

  return (
    <section id="products" className="py-24 bg-background">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-primary font-display text-sm tracking-[0.2em] uppercase mb-4">培训产品 / Curriculum</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-8">
            标准化课程体系 <br/>
            <span className="text-muted-foreground">从入门到精通</span>
          </h3>
          <p className="text-lg text-muted-foreground mb-8">
            基于真实业务场景打磨的课程模块，既可独立组合，也可构建完整的企业内部培训路径。拒绝空泛理论，所有课程均配备实战案例与作业点评。
          </p>
          <div className="p-6 rounded-2xl bg-secondary/5 border border-secondary/10">
            <h4 className="font-display font-bold text-xl mb-4 text-secondary">教学方法论</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2.5"></span>
                <span><strong className="text-foreground">任务驱动：</strong> 拒绝填鸭，通过还原真实工单进行实战演练。</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2.5"></span>
                <span><strong className="text-foreground">SOP流程化：</strong> 强调标准化操作流程，确保全员交付质量一致。</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2.5"></span>
                <span><strong className="text-foreground">闭环反馈：</strong> 课后产出评审与数据量化，验证培训效果。</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-card rounded-3xl p-8 border border-white/5 shadow-2xl">
          <Accordion type="single" collapsible className="w-full" defaultValue="item-2">
            {products.map((item) => (
              <AccordionItem key={item.id} value={item.id} className="border-white/5 px-2">
                <AccordionTrigger className="hover:no-underline py-6">
                  <div className="flex items-center gap-4 text-left">
                    <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5 uppercase text-xs tracking-wider">
                      {item.badge}
                    </Badge>
                    <span className="font-display font-bold text-lg md:text-xl">{item.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6 pl-2">
                  {item.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
