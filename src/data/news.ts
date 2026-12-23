import type { BilingualText } from "@/i18n/dictionary";

export type NewsCategory = "company" | "tech" | "whitepaper";

export interface NewsArticle {
  slug: string;
  category: NewsCategory;
  categoryLabel: BilingualText;
  date: string;
  readTime: number;
  title: BilingualText;
  excerpt: BilingualText;
  image: string;
  sections: {
    heading: BilingualText;
    body: BilingualText;
  }[];
}

export const newsArticles: NewsArticle[] = [
  {
    slug: "wax-die-shrinkage-compensation-guide",
    category: "tech",
    categoryLabel: { zh: "工艺专栏", en: "Tech Guides" },
    date: "2026-11-28",
    readTime: 6,
    title: {
      zh: "脱蜡模（压蜡模）缩水率如何精准控制？从蜡料配方到三维差异化补偿",
      en: "Precision Shrinkage Control in Lost-Wax Dies: From Wax Formula to 3D Compensation",
    },
    excerpt: {
      zh: "在硅溶胶熔模精密铸造中，同一零件的厚壁与薄壁方向收缩率往往不同。本文解析桌泰工程团队如何通过仿真与试模闭环将铸件尺寸锁定在 CT4 级。",
      en: "Thick and thin sections rarely shrink uniformly in silica-sol casting. Learn how Zhuotai's 3D compensation locks castings to ISO CT4 tolerances.",
    },
    image: "/images/product-lostwax.jpg",
    sections: [
      {
        heading: { zh: "1. 综合收缩率并非单一固定常数", en: "1. Total Shrinkage Is Never a Single Constant" },
        body: {
          zh: "很多新开模项目习惯直接按 2.0% 统一放大 3D 模型，但实际生产中，蜡模冷却收缩（0.6%-1.1%）、制壳热膨胀以及金属凝固收缩（1.2%-1.8%）相互叠加。尤其在缝纫机弯针座、长连杆或带加强筋的阀体上，受型壳约束的孔距方向收缩往往比自由端小 0.3%-0.5%。",
          en: "Scaling a CAD model uniformly by 2.0% often fails in production. Wax cooling shrinkage (0.6%–1.1%), shell thermal expansion, and alloy solidification (1.2%–1.8%) interact unevenly—constrained bore centerlines frequently shrink 0.3%–0.5% less than free edges.",
        },
      },
      {
        heading: { zh: "2. 压蜡模冷却水路与射蜡压力协同", en: "2. Synchronizing Wax Die Cooling & Injection Pressure" },
        body: {
          zh: "在桌泰设计 7075 铝合金压蜡模时，我们会在厚大区域附近布置独立螺旋冷却水路，并采用先高压充型、后稳压保压的射蜡曲线，将内部蜡缩凹降到最低，从而为后续精密铸件提供稳定的基准。",
          en: "When building 7075 aluminum wax dies, we route dedicated cooling channels near heavy sections and apply staged pack-pressure profiles to minimize wax sink and establish repeatable dimensional baselines.",
        },
      },
      {
        heading: { zh: "3. T1 首样三坐标测量与型腔预留修模余量", en: "3. T1 CMM Feedback & Smart Steel/Al Allowance" },
        body: {
          zh: "针对高精度配合部位，我们在初版压蜡模设计时会遵循“宁减勿增（Safe-Metal）”原则预留微调余量。首批 20 件铸件经三坐标全尺寸扫描后，48 小时内即可完成压蜡模精修并锁定批量公差。",
          en: "Critical bores follow a 'safe-metal' allowance strategy in the initial wax die. After CMM scanning the first 20 trial castings, die adjustments are completed within 48 hours to lock mass-production tolerances.",
        },
      },
    ],
  },
  {
    slug: "sewing-rotary-hook-heat-treatment",
    category: "tech",
    categoryLabel: { zh: "工艺专栏", en: "Tech Guides" },
    date: "2026-11-12",
    readTime: 5,
    title: {
      zh: "5500 转工业缝纫机旋梭为何耐摩不断线？解析真空渗碳与表面超精研磨",
      en: "Inside 5,500 RPM Sewing Rotary Hooks: Vacuum Carburizing & Micro-Finishing",
    },
    excerpt: {
      zh: "旋梭是工业平缝机的“心脏”。本文探讨如何平衡梭壳表层高硬度与梭尖抗冲击韧性，以及无油缝制时代 DLC 涂层的实际耐久表现。",
      en: "The rotary hook is the heart of any lockstitch machine. Explore how vacuum carburizing and DLC coatings balance raceway hardness with tip toughness.",
    },
    image: "/images/product-sewing-parts.jpg",
    sections: [
      {
        heading: { zh: "1. 表硬芯韧的微观金相要求", en: "1. Hard Case, Tough Core Metallurgy" },
        body: {
          zh: "高速缝制遇到多层厚料接缝（如牛仔裤袋口过骨位）时，机针与梭尖存在微秒级高频擦碰风险。若整体脆性过高极易崩尖；若硬度不足则轨道迅速磨损。采用 SCM415 合金钢配合低压真空渗碳，可实现表层 HRC 61 与芯部 HRC 38 的理想梯度。",
          en: "Crossing heavy seam junctions at 5,500 spm subjects the hook point to intense shock. Low-pressure vacuum carburizing on SCM415 steel delivers an HRC 61 wear-resistant raceway backed by an HRC 38 shock-absorbing core.",
        },
      },
      {
        heading: { zh: "2. 流体抛光与无油 DLC 涂层", en: "2. Abrasive-Flow Polishing & Oil-Free DLC" },
        body: {
          zh: "常规人工抛光很难兼顾内线槽死角，桌泰引入磨粒流体抛光搭配 PVD DLC 类金刚石涂层，将摩擦系数降至 0.08 以下，在微润滑工况下依然保持极低的梭床温升。",
          en: "Manual polishing often misses recessed thread grooves. Combining abrasive-flow polishing with PVD DLC coatings drops the friction coefficient below 0.08, keeping hook temperatures low even in semi-dry operation.",
        },
      },
    ],
  },
  {
    slug: "zhuotai-new-5axis-cmm-expansion",
    category: "company",
    categoryLabel: { zh: "公司动态", en: "Company News" },
    date: "2026-10-19",
    readTime: 4,
    title: {
      zh: "桌泰精密台州与苏州基地新增 4 台五轴加工中心及恒温三坐标实验室",
      en: "Zhuotai Expands Taizhou & Suzhou Plants with 4 New 5-Axis Mills & Climate-Controlled CMM Lab",
    },
    excerpt: {
      zh: "为满足海外缝制整机客户与精密流体客户不断增长的脱蜡模及急单打样需求，公司二期精密加工与计量中心正式投产。",
      en: "To support surging overseas OEM demand for rapid lost-wax dies and precision molds, Zhuotai commissions Phase II machining and metrology labs.",
    },
    image: "/images/factory-inspection.jpg",
    sections: [
      {
        heading: { zh: "产能与交付周期再提速 30%", en: "30% Faster Lead Times & Higher Capacity" },
        body: {
          zh: "本次新增的德系五轴联动高速铣削中心配备 36 工位零点快换托盘系统，可实现夜间无人值守连续加工脱蜡模型腔与精密模仁，将常规压蜡模交付周期压缩至 12-18 天。",
          en: "The new 5-axis mills feature 36-pallet zero-point automation for unattended overnight cavity milling, compressing standard wax die lead times to 12–18 days.",
        },
      },
      {
        heading: { zh: "恒温 20℃±0.5℃ 计量全检保障", en: "20°C ± 0.5°C Climate-Controlled Metrology" },
        body: {
          zh: "同步升级的三坐标检测中心可为每一套交付的脱蜡模、注塑模及批量缝纫机关键零件出具可追溯的数字检测档案，全面对接国际客户来图验收标准。",
          en: "Our upgraded CMM lab issues traceable digital inspection dossiers for every mold and batch of critical sewing components, aligning seamlessly with international OEM acceptance protocols.",
        },
      },
    ],
  },
  {
    slug: "global-sewing-parts-supply-trends-2026",
    category: "whitepaper",
    categoryLabel: { zh: "行业洞察", en: "Industry Insights" },
    date: "2026-09-25",
    readTime: 7,
    title: {
      zh: "2026 缝制装备零部件趋势：近净成形脱蜡铸造如何替代传统繁琐机加",
      en: "2026 Sewing Equipment Trends: How Near-Net Lost-Wax Casting Replaces Heavy Machining",
    },
    excerpt: {
      zh: "随着智能模板机、自动绷缝机结构日趋紧凑，轻量高强异形零件比例大增。深入解析“脱蜡精铸+专机精加工”的降本路径。",
      en: "As automated pattern and interlock sewing machines grow more compact, discover how lost-wax casting plus dedicated CNC cuts cost and weight.",
    },
    image: "/images/hero-precision.jpg",
    sections: [
      {
        heading: { zh: "1. 特种缝纫机结构轻量化与一体化趋势", en: "1. Structural Integration in Special Sewing Machines" },
        body: {
          zh: "新一代智能缝制设备普遍要求将多个支架、轴承座与导向槽整合为单一高刚性零件以减小运动惯量。脱蜡铸造能够在一次浇注中成形复杂空间曲面与减重镂空筋，这是常规三轴铣削难以经济实现的。",
          en: "Modern intelligent sewing machines merge multiple brackets and bearing seats into rigid single-piece housings to cut inertia. Lost-wax casting produces complex 3D ribs and pockets that are cost-prohibitive via solid-block milling.",
        },
      },
      {
        heading: { zh: "2. 选择具备自有模具开发能力的源头工厂", en: "2. Partnering with Vertically Integrated Tooling & Casting Sources" },
        body: {
          zh: "源头掌控压蜡模设计与后序精加工的供应商，能够在设计阶段就协同优化分型线与夹持基准点，真正打通从概念图纸到万级月产的快速通道。",
          en: "Suppliers controlling wax die design, casting, and finish machining under one roof co-optimize parting lines and datum pads early, creating a fast bridge from CAD to high-volume production.",
        },
      },
    ],
  },
];
