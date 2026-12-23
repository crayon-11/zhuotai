import type { BilingualText } from "@/i18n/dictionary";

export interface OfficeLocation {
  id: string;
  city: BilingualText;
  role: BilingualText;
  address: BilingualText;
  phone: string;
  email: string;
  hours: BilingualText;
}

export interface TimelineItem {
  year: string;
  title: BilingualText;
  desc: BilingualText;
}

export interface TeamMember {
  name: BilingualText;
  role: BilingualText;
  experience: BilingualText;
  specialty: BilingualText;
}

export interface Certification {
  code: string;
  title: BilingualText;
  issuer: BilingualText;
}

export const siteData = {
  metrics: [
    { value: "2011", label: { zh: "公司成立", en: "Established" }, detail: { zh: "深圳五金制造企业", en: "Shenzhen hardware manufacturer" } },
    { value: "脱蜡模具", label: { zh: "精密铸造模具", en: "Precision casting tooling" }, detail: { zh: "模具开发与制造", en: "Tooling development" } },
    { value: "五金配件", label: { zh: "五金机械产品", en: "Hardware components" }, detail: { zh: "多行业配套", en: "Multiple applications" } },
    { value: "夹治具", label: { zh: "工装制作", en: "Jigs and fixtures" }, detail: { zh: "按图沟通需求", en: "Drawing-based review" } },
  ],
  industries: [
    {
      id: "sewing",
      title: { zh: "工业缝纫与特种缝制装备", en: "Industrial & Special Sewing Machines" },
      desc: {
        zh: "为平缝机、包缝机、绷缝机及电脑花样机提供旋梭、针板、送布牙、压脚及异形机壳脱蜡精铸件。",
        en: "Rotary hooks, needle plates, feed dogs, presser feet, and lost-wax cast brackets for lockstitch, overlock, and pattern machines.",
      },
      stat: { zh: "5,500+ RPM 稳定运转", en: "5,500+ RPM Rated" },
    },
    {
      id: "casting-mold",
      title: { zh: "硅溶胶脱蜡精密铸造模具", en: "Silica-Sol Lost-Wax Tooling" },
      desc: {
        zh: "针对叶轮、阀体、齿轮箱及复杂薄壁不锈钢结构件，开发高寿命铝合金多滑块自动抽芯压蜡模。",
        en: "Multi-slide automatic aluminum wax injection dies for impellers, valve bodies, gear housings, and thin-wall stainless castings.",
      },
      stat: { zh: "CT4-CT5 铸造尺寸等级", en: "CT4-CT5 Casting Grade" },
    },
    {
      id: "engineering-mold",
      title: { zh: "高精度注塑与压铸工程模具", en: "Precision Injection & Die-Casting Molds" },
      desc: {
        zh: "服务传动齿轮箱、传感器外壳与高强度工程塑料件，具备多腔热流道设计与随形冷却水路优化。",
        en: "Multi-cavity hot-runner molds and conformal cooling tooling for gearboxes, sensor housings, and high-strength polymer components.",
      },
      stat: { zh: "100 万模次寿命保障", en: "1M+ Shot Tool Life" },
    },
    {
      id: "automation-parts",
      title: "自动化与精密流体机械配件",
      titleEn: "Automation & Fluid Machinery Components",
      desc: {
        zh: "提供精密连杆、偏心轮、凸轮及耐腐蚀不锈钢泵阀精铸机加一体化成品交付。",
        en: "Turnkey investment casting and CNC finishing for precision linkages, cams, eccentrics, and corrosion-resistant pump/valve components.",
      },
      stat: { zh: "Ra 0.4 μm 镜面精磨", en: "Ra 0.4 μm Surface Finish" },
    },
  ],
  partners: [
    { name: "JUKI / 缝制协作生态", tag: "Sewing OEM" },
    { name: "Jack / 杰克系配套供应链", tag: "Apparel Equipment" },
    { name: "Brother / 精密传动伙伴", tag: "Mechatronics" },
    { name: "Zoje / 工业缝纫机配件", tag: "Industrial Parts" },
    { name: "FlowTech / 流体控制阀体", tag: "Investment Casting" },
    { name: "ApexMotion / 伺服模组结构", tag: "Precision Die" },
  ],
  testimonials: [
    {
      quote: {
        zh: "桌泰帮我们重构了包缝机弯针座的脱蜡压蜡模与抽芯结构，蜡件尺寸稳定性明显提升，后续 CNC 机加余量减少了 40%，单件综合成本下降了 18%。",
        en: "Zhuotai redesigned our overlock looper carrier wax die with automated side cores. Wax dimensional stability jumped dramatically, cutting downstream CNC stock allowance by 40% and total part cost by 18%.",
      },
      author: { zh: "陈工 · 资深工艺总监", en: "Eng. Chen · Director of Manufacturing" },
      company: { zh: "某上市工业缝纫机整机厂（台州）", en: "Listed Industrial Sewing OEM (Taizhou)" },
    },
    {
      quote: {
        zh: "我们采购的超高速平缝机旋梭与精铸送布牙批次一致性非常好，硬度控制在 HRC 60-62，在高转速重料缝制测试下耐磨表现远超此前供应商。",
        en: "Batch-to-batch consistency on Zhuotai's high-speed rotary hooks and cast feed dogs is outstanding. Tight HRC 60-62 hardness control delivered superior wear life in heavy-duty high-RPM endurance tests.",
      },
      author: { zh: "林经理 · 供应链采购负责人", en: "M. Lin · Head of Strategic Sourcing" },
      company: { zh: "华东特种缝制设备制造企业", en: "East China Special Sewing Equipment Co." },
    },
    {
      quote: {
        zh: "从收到 STEP 3D 图纸到完成脱蜡模首样试模只用了 14 天，还主动附带了缩水率补偿报告和三坐标检测报告，配合度非常专业。",
        en: "From receiving our STEP CAD files to T1 wax sample delivery took just 14 days, complete with shrinkage compensation analysis and full CMM inspection reports.",
      },
      author: { zh: "Dr. Weber · 机械研发主管", en: "Dr. Weber · Mechanical R&D Lead" },
      company: { zh: "欧系精密流体阀件采购商", en: "European Precision Fluid Systems Buyer" },
    },
  ],
  offices: [
    {
      id: "shenzhen",
      city: { zh: "深圳 · 公司联系", en: "Shenzhen · Contact" },
      role: { zh: "深圳市卓泰五金制品有限公司", en: "Shenzhen Zhuotai Hardware Products Co., Ltd." },
      address: { zh: "深圳市横岗街道安良社区", en: "Anliang Community, Henggang Subdistrict, Shenzhen" },
      phone: "13028835618",
      email: "295514375@qq.com",
      hours: { zh: "来访请提前联系", en: "Please contact us before visiting" },
    },
  ] as OfficeLocation[],
  timeline: [
    {
      year: "2012",
      title: { zh: "创立精密模具工坊", en: "Founded Precision Tooling Workshop" },
      desc: {
        zh: "立足中国缝制设备产业带，专注工业缝纫机送布牙、压脚与五金冲压模具开发。",
        en: "Established in China's sewing equipment hub, focusing on feed dog, presser foot, and stamping dies.",
      },
    },
    {
      year: "2016",
      title: { zh: "切入硅溶胶脱蜡模与熔模精铸", en: "Expanded into Lost-Wax Dies & Investment Casting" },
      desc: {
        zh: "建成高精密铝合金压蜡模车间与全自动硅溶胶制壳线，解决缝纫机异形支架与弯针座铸造难题。",
        en: "Launched CNC aluminum wax die manufacturing and automated silica-sol shelling lines for complex sewing brackets.",
      },
    },
    {
      year: "2020",
      title: { zh: "引入五轴联动与恒温三坐标全检", en: "Deployed 5-Axis CNC & Climate-Controlled CMM" },
      desc: {
        zh: "引进德系五轴高速加工中心、慢走丝线切割及蔡司/海克斯康三坐标，模具公差迈入 ±0.003mm。",
        en: "Invested in 5-axis high-speed milling, wire EDM, and bridge CMM inspection reaching ±0.003mm tolerances.",
      },
    },
    {
      year: "2024 - 2026",
      title: { zh: "数字化模具生命周期与全球直供", en: "Digital Tooling Lifecycle & Global Direct Supply" },
      desc: {
        zh: "打通模流仿真—MES 车间追溯—真空表面硬化闭环，产品远销德国、日本、越南及东南亚缝制装配厂。",
        en: "Integrated simulation, MES traceability, and vacuum surface hardening, supplying OEMs across Europe, Japan, and Southeast Asia.",
      },
    },
  ] as TimelineItem[],
  team: [
    {
      name: { zh: "周明远", en: "Mingyuan Zhou" },
      role: { zh: "创始人兼总工程师", en: "Founder & Chief Tooling Engineer" },
      experience: { zh: "22 年精密模具与熔模铸造经验", en: "22 Years in Precision Molds & Casting" },
      specialty: { zh: "多滑块脱蜡模结构设计、合金缩水率补偿算法", en: "Multi-slide wax die architecture & alloy shrinkage compensation" },
    },
    {
      name: { zh: "沈立伟", en: "Liwei Shen" },
      role: { zh: "缝制配件事业部技术总监", en: "Director of Sewing Parts Engineering" },
      experience: { zh: "16 年工业缝纫机核心传动摩擦副研发", en: "16 Years in High-RPM Sewing Mechanisms" },
      specialty: { zh: "超高速旋梭真空热处理、DLC 减摩涂层与动态平衡控制", en: "Vacuum heat treatment for rotary hooks, DLC coating & dynamic balance" },
    },
    {
      name: { zh: "顾晓敏", en: "Xiaomin Gu" },
      role: { zh: "质量体系与计量检测负责人", en: "Head of Quality & Metrology" },
      experience: { zh: "14 年 ISO 9001 / IATF 16949 体系管控", en: "14 Years in ISO/IATF Quality Management" },
      specialty: { zh: "三坐标全尺寸形位公差分析、金相组织与盐雾寿命验证", en: "CMM GD&T inspection, metallography & wear/salt-spray validation" },
    },
  ] as TeamMember[],
  certifications: [
    {
      code: "ISO 9001:2015",
      title: { zh: "国际质量管理体系认证", en: "Quality Management System" },
      issuer: { zh: "TÜV 莱茵认证审核", en: "Audited by TÜV Rheinland" },
    },
    {
      code: "ISO 14001",
      title: { zh: "绿色制壳与环境管理体系", en: "Environmental Management System" },
      issuer: { zh: "低碳洁净铸造工厂", en: "Clean & Low-Emission Foundry" },
    },
    {
      code: "28+ PATENTS",
      title: { zh: "国家实用新型与模具结构专利", en: "Utility & Tooling Structure Patents" },
      issuer: { zh: "脱蜡抽芯机构与旋梭工装", en: "Wax Die Core-Pull & Hook Tooling" },
    },
    {
      code: "HIGH-TECH",
      title: { zh: "国家高新技术企业认定", en: "National High-Tech Enterprise" },
      issuer: { zh: "浙江省科技厅授牌", en: "Provincial S&T Certification" },
    },
  ] as Certification[],
  equipment: [
    {
      name: { zh: "德系五轴联动高速加工中心", en: "5-Axis High-Speed Machining Centers" },
      count: "12 台 / Units",
      spec: { zh: "主轴 24,000 RPM · 重复定位 ±0.002mm", en: "24,000 RPM Spindle · ±0.002mm Repeatability" },
    },
    {
      name: { zh: "高精度慢走丝线切割与镜面 EDM", en: "Precision Wire-Cut & Mirror Sinker EDM" },
      count: "18 台 / Units",
      spec: { zh: "最佳表面粗糙度 Ra 0.15 μm", en: "Best Surface Finish Ra 0.15 μm" },
    },
    {
      name: { zh: "全自动双工位精密压蜡射蜡机", en: "Automated Dual-Station Wax Injectors" },
      count: "10 台 / Units",
      spec: { zh: "恒温恒压 ±0.2℃ · 真空辅助充型", en: "±0.2°C Temp Control · Vacuum Assisted" },
    },
    {
      name: { zh: "恒温三坐标测量机与光谱仪", en: "Bridge CMM & Optical Spectrometer" },
      count: "6 台 / Units",
      spec: { zh: "检测精度 (1.5 + L/350) μm", en: "Accuracy (1.5 + L/350) μm" },
    },
  ],
};
