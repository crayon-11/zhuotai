import type { BilingualText } from "@/i18n/dictionary";

export interface SolutionItem {
  slug: string;
  title: BilingualText;
  subtitle: BilingualText;
  image: string;
  tag: BilingualText;
  painPoints: BilingualText[];
  workflowSteps: {
    step: string;
    title: BilingualText;
    desc: BilingualText;
  }[];
  outcomes: {
    metric: string;
    label: BilingualText;
  }[];
  recommendedProductSlugs: string[];
}

export const solutions: SolutionItem[] = [
  {
    slug: "lost-wax-casting-turnkey",
    title: {
      zh: "脱蜡模开发与熔模精铸一体化方案",
      en: "Turnkey Lost-Wax Tooling & Investment Casting",
    },
    subtitle: {
      zh: "解决复杂异形结构件机加工成本高、倒扣难脱模及批次尺寸飘移问题",
      en: "Eliminate high billet-machining costs, undercut demolding issues, and batch dimensional drift",
    },
    image: "/images/product-lostwax.jpg",
    tag: { zh: "核心优势工艺", en: "Core Process" },
    painPoints: [
      {
        zh: "传统实心棒料 CNC 铣削材料浪费高达 70%，工时漫长且复杂内腔无法成型。",
        en: "Solid-bar CNC milling wastes up to 70% alloy and struggles with internal undercuts.",
      },
      {
        zh: "普通压蜡模缩水率估算粗放，导致铸件壁厚不均、后序CNC夹具定位困难。",
        en: "Generic wax dies ignore anisotropic shrinkage, causing uneven walls and CNC fixturing scrap.",
      },
      {
        zh: "开模厂、铸造厂、机加厂分离外协，出现沙眼或超差时质量责任难以追溯。",
        en: "Splitting tooling, casting, and machining across vendors creates finger-pointing when defects appear.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: { zh: "DFM 评审与收缩补偿仿真", en: "DFM & Shrinkage Simulation" },
        desc: {
          zh: "结合目标合金（304/17-4PH/42CrMo）与浇注系统进行凝固模拟，精确设定三维差异化缩水补偿。",
          en: "Solidification simulation calibrated to target alloy chemistry sets localized 3D shrinkage factors.",
        },
      },
      {
        step: "02",
        title: { zh: "五轴压蜡模（脱蜡模）精造", en: "5-Axis Aluminum Wax Die Build" },
        desc: {
          zh: "7075 航空铝五轴一次成型，集成自动滑块抽芯与水冷流道，12-18 天交付 T1 蜡样。",
          en: "5-axis 7075 aluminum dies with automated side-cores and cooling lines deliver T1 wax samples in 12–18 days.",
        },
      },
      {
        step: "03",
        title: { zh: "恒温硅溶胶制壳与中频熔炼", en: "Silica-Sol Shelling & Vacuum Melt" },
        desc: {
          zh: "6-7 层恒温恒湿锆英砂硅溶胶制壳，高压蒸汽脱蜡与光谱成分控制浇注，确保致密组织。",
          en: "6–7 layer climate-controlled zirconia silica-sol shelling, autoclave dewaxing, and OES-verified pouring.",
        },
      },
      {
        step: "04",
        title: { zh: "精加工、热处理与三坐标终检", en: "CNC Finish, Heat Treat & CMM" },
        desc: {
          zh: "在专机夹具上完成高精度孔系与配合面精磨，输出全尺寸 CMM 报告直发客户装配线。",
          en: "Dedicated fixture CNC finishing, heat treatment, and full CMM reporting ready for assembly.",
        },
      },
    ],
    outcomes: [
      { metric: "-35%", label: { zh: "综合单件制造成本降低", en: "Total Part Cost Reduction" } },
      { metric: "CT4-5", label: { zh: "铸件毛坯稳定尺寸等级", en: "Consistent Casting Grade" } },
      { metric: "14 天", label: { zh: "脱蜡模首样快速验证", en: "Rapid T1 Wax Verification" } },
    ],
    recommendedProductSlugs: ["zt-wax-multi-cavity-die", "zt-investment-casting-parts"],
  },
  {
    slug: "sewing-oem-parts",
    title: {
      zh: "工业缝纫机核心传动与摩擦副 OEM 配套方案",
      en: "Industrial Sewing Machine Core Wear-Parts OEM Solution",
    },
    subtitle: {
      zh: "专为 5000+ RPM 高速平缝机、包缝机与厚料特种机打造高耐磨、低噪音核心部件",
      en: "Built for 5,000+ RPM lockstitch, overlock, and heavy-duty sewing machines demanding extreme wear resistance",
    },
    image: "/images/product-sewing-parts.jpg",
    tag: { zh: "缝制行业专精", en: "Sewing Industry" },
    painPoints: [
      {
        zh: "高速连续运转下，旋梭线轨与送布牙齿面易磨损发毛，导致断线、跳针与布料划伤。",
        en: "High-RPM friction wears hook raceways and feed teeth, causing thread breaks and fabric snags.",
      },
      {
        zh: "特种缝纫机机型迭代快，配件非标化程度高，常规供应商打样慢、小批量不愿接单。",
        en: "Rapidly evolving specialty sewing models require agile low-to-mid volume OEM customization.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: { zh: "来图/来样逆向测绘与材料选型", en: "Reverse Engineering & Alloy Selection" },
        desc: {
          zh: "支持标准图纸或实物样品白光三维扫描测绘，精准匹配 SCM415 / 420 / SKD11 材料体系。",
          en: "Full CAD or physical sample optical scanning to match optimal wear-resistant alloy grades.",
        },
      },
      {
        step: "02",
        title: { zh: "脱蜡近净成形与精密齿形加工", en: "Near-Net Casting & Precision Grinding" },
        desc: {
          zh: "异形件采用脱蜡铸造毛坯+CNC 精铣，传动齿形与配合孔位实施精密磨削保障互换性。",
          en: "Lost-wax near-net blanks combined with precision profile grinding ensure drop-in interchangeability.",
        },
      },
      {
        step: "03",
        title: { zh: "真空热处理与减摩表面工程", en: "Vacuum Heat Treat & DLC / TiN" },
        desc: {
          zh: "严控渗碳层深与回火变形，可选微米级镜面抛光、镀硬铬及无油润滑 DLC 涂层。",
          en: "Controlled case depth plus mirror polishing, hard chrome, or oil-free DLC coatings.",
        },
      },
      {
        step: "04",
        title: { zh: "高速实机耐久与光学全检", en: "High-RPM Bench Test & Optical QC" },
        desc: {
          zh: "抽检模拟 5,500 RPM 连续缝制温升与动平衡验证，确保整机厂零故障装机。",
          en: "Dynamic balance and 5,500 RPM endurance validation guarantee zero-defect OEM assembly.",
        },
      },
    ],
    outcomes: [
      { metric: "2.4x", label: { zh: "关键摩擦副耐磨寿命提升", en: "Wear Life Multiplier" } },
      { metric: "<0.02%", label: { zh: "整机装配上线不良率", en: "Assembly Line Defect Rate" } },
      { metric: "10 天", label: { zh: "非标配件样品快速交付", en: "Custom Sample Turnaround" } },
    ],
    recommendedProductSlugs: ["zt-rotary-hook-pro", "zt-feed-dog-needle-plate"],
  },
  {
    slug: "precision-mold-engineering",
    title: {
      zh: "高精度多腔注塑/级进冲压与压铸模具工程方案",
      en: "High-Precision Multi-Cavity Injection, Stamping & Die-Casting Tooling",
    },
    subtitle: {
      zh: "以 ±0.003mm 五轴与慢走丝加工实力，赋能高一致性塑料齿轮、传感外壳与金属压铸件量产",
      en: "Powered by ±0.003mm 5-axis & EDM machining for high-volume molded gears, housings, and die-castings",
    },
    image: "/images/product-mold.jpg",
    tag: { zh: "模具智造底座", en: "Tooling Foundation" },
    painPoints: [
      {
        zh: "多腔模具模穴间冷却不均导致齿轮缩水不一致、外壳翘曲变形。",
        en: "Uneven multi-cavity cooling causes gear pitch drift and housing warpage.",
      },
      {
        zh: "高玻纤或高硬度金属冲压对镶件耐磨耗要求极高，易频繁修模停产。",
        en: "Glass-filled resins and hard-alloy stamping accelerate insert wear and press downtime.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: { zh: "Moldflow 模流与热平衡分析", en: "Moldflow & Thermal Analysis" },
        desc: {
          zh: "开模前预测熔接线、气穴与翘曲趋势，优化浇口位置与随形水路布局。",
          en: "Predict weld lines, air traps, and warpage upfront to optimize gating and conformal cooling.",
        },
      },
      {
        step: "02",
        title: { zh: "精密硬加工与镜面火花机（EDM）", en: "Hard Milling & Mirror EDM" },
        desc: {
          zh: "淬火至 HRC 52 后直接高速精铣与镜面放电，消除热处理二次变形。",
          en: "Finish milling and mirror EDM after HRC 52 hardening eliminate post-heat-treat distortion.",
        },
      },
      {
        step: "03",
        title: { zh: "三坐标电极检测与试模 CPK 锁定", en: "CMM Electrode QC & T1 CPK" },
        desc: {
          zh: "试模后输出关键尺寸 CPK≥1.67 报告，支持模架长效备件包与远程维护。",
          en: "T1 sampling backed by CPK ≥ 1.67 capability reports and modular spare-insert support.",
        },
      },
    ],
    outcomes: [
      { metric: "±0.003mm", label: { zh: "核心模仁加工精度", en: "Core Insert Accuracy" } },
      { metric: "≥1.67", label: { zh: "量产关键尺寸 CPK", en: "Production CPK" } },
      { metric: "100万+", label: { zh: "标准热流道模具寿命", en: "Mold Shot Longevity" } },
    ],
    recommendedProductSlugs: ["zt-precision-injection-mold", "zt-cnc-fixture-die"],
  },
];
