import type { BilingualText } from "@/i18n/dictionary";

export interface CaseStudy {
  slug: string;
  industry: "sewing" | "casting" | "industrial";
  industryLabel: BilingualText;
  client: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  image: string;
  challenge: BilingualText;
  approach: BilingualText;
  results: {
    metric: string;
    label: BilingualText;
  }[];
  relatedProductSlugs: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "bicycle-components",
    industry: "industrial",
    industryLabel: { zh: "自行车配件", en: "Bicycle Components" },
    client: { zh: "自行车配件项目", en: "Bicycle Components Project" },
    title: { zh: "自行车异形结构件配套", en: "Formed Structural Components for Bicycles" },
    summary: { zh: "实拍展示多款自行车配件，包含带孔位、连接位与异形轮廓的金属零件。可按图评估成形、加工与装配尺寸要求。", en: "A range of bicycle components with formed profiles, mounting holes, and connection features. Manufacturing and fit requirements can be reviewed from customer drawings." },
    image: "/images/cases/22da29048aca61c89fa049e967eb2499.jpg",
    challenge: { zh: "此类零件外形和安装特征各异，需要围绕图纸要求控制轮廓、孔位及配合关系。", en: "Parts with varied profiles and mounting features require control of contours, hole positions, and fit to drawing requirements." },
    approach: { zh: "根据产品图纸与样件确认结构和关键尺寸，再评估适用的成形、后加工及检验方案。", en: "Review drawings and samples to confirm geometry and critical dimensions, then assess forming, secondary operations, and inspection." },
    results: [{ metric: "多品类", label: { zh: "自行车配件", en: "Bicycle parts" } }, { metric: "按图", label: { zh: "核对结构尺寸", en: "Drawing review" } }, { metric: "来样", label: { zh: "支持需求评估", en: "Sample review" } }],
    relatedProductSlugs: [],
  },
  {
    slug: "sewing-machine-components",
    industry: "sewing",
    industryLabel: { zh: "针车配件", en: "Sewing Machine Components" },
    client: { zh: "针车配件项目", en: "Sewing Components Project" },
    title: { zh: "针车多品种金属配件", en: "A Range of Metal Sewing Machine Parts" },
    summary: { zh: "实拍包含针车配件中的多种异形零件与组件，呈现不同外形、孔槽及连接结构。", en: "The photo shows a variety of sewing machine parts and assemblies with different profiles, openings, and connection features." },
    image: "/images/cases/f66ae81798f68486a71f139890ad21ba.jpg",
    challenge: { zh: "多品种零件形态差异较大，生产需关注结构一致性、安装位置及图纸规定的关键尺寸。", en: "A varied part family calls for consistent geometry and attention to mounting locations and drawing-defined dimensions." },
    approach: { zh: "结合图纸或实物样件确认零件用途与配合位置，逐项评估制造和检验要求。", en: "Use drawings or physical samples to confirm part function and interfaces, then review manufacturing and inspection requirements." },
    results: [{ metric: "多款", label: { zh: "针车零件展示", en: "Part variety" } }, { metric: "组件", label: { zh: "可按装配关系评估", en: "Assembly review" } }, { metric: "定制", label: { zh: "依据图纸沟通", en: "Drawing-led" } }],
    relatedProductSlugs: [],
  },
  {
    slug: "lock-hardware-components",
    industry: "industrial",
    industryLabel: { zh: "锁具配件", en: "Lock Hardware" },
    client: { zh: "锁具配件项目", en: "Lock Hardware Project" },
    title: { zh: "锁具壳体与内部结构件", en: "Lock Housings and Internal Components" },
    summary: { zh: "实拍可见锁具配件的壳体、长条结构件及小型配套件，适合按图讨论结构成形与装配接口。", en: "The photo shows lock hardware including housings, elongated structural parts, and smaller matching components for drawing-based manufacturing review." },
    image: "/images/cases/d4becfb09b1bf48c802be62b60141869.jpg",
    challenge: { zh: "壳体与内部件需要匹配安装空间、连接位置及运动关系，尺寸要求应以客户图纸为准。", en: "Housings and internal parts must match their installation space, interfaces, and movement; dimensions follow customer drawings." },
    approach: { zh: "通过图纸和样件确认装配基准、孔位及关键配合面，再确定加工与检验重点。", en: "Confirm datums, holes, and critical mating surfaces from drawings and samples before defining production and inspection priorities." },
    results: [{ metric: "壳体", label: { zh: "结构件展示", en: "Housing parts" } }, { metric: "配套", label: { zh: "多件组合", en: "Part sets" } }, { metric: "按需", label: { zh: "确认配合要求", en: "Fit review" } }],
    relatedProductSlugs: [],
  },
  {
    slug: "stainless-steel-components",
    industry: "casting",
    industryLabel: { zh: "不锈钢配件", en: "Stainless Steel Components" },
    client: { zh: "不锈钢配件项目", en: "Stainless Components Project" },
    title: { zh: "不锈钢异形连接与安装配件", en: "Formed Stainless Connection and Mounting Parts" },
    summary: { zh: "实拍展示多种不锈钢配件外形，包括弯曲件、连接件及带孔安装件；具体材质牌号以项目要求为准。", en: "The photo shows stainless components including formed, connecting, and mounting parts. Exact alloy grades depend on project specifications." },
    image: "/images/cases/3608ca52037514c592766c1b907d0e97.jpg",
    challenge: { zh: "异形轮廓与连接结构需要兼顾外观、尺寸和装配位置，材质及表面要求需逐项确认。", en: "Formed profiles and connection features require attention to appearance, dimensions, and assembly position, with material and finish confirmed per project." },
    approach: { zh: "结合使用环境、图纸和样件确认材质牌号、成形特征、后处理及检验要求。", en: "Confirm grade, forming features, finishing, and inspection against the application, drawings, and samples." },
    results: [{ metric: "多形态", label: { zh: "不锈钢配件", en: "Stainless parts" } }, { metric: "按图", label: { zh: "确认材质与尺寸", en: "Grade and dimensions" } }, { metric: "配套", label: { zh: "连接安装结构", en: "Connection features" } }],
    relatedProductSlugs: [],
  },
  {
    slug: "terminal-crimper-components",
    industry: "industrial",
    industryLabel: { zh: "端子钳配件", en: "Terminal Crimper Components" },
    client: { zh: "端子钳配件项目", en: "Crimper Components Project" },
    title: { zh: "端子钳夹持与传动配件", en: "Clamping and Linkage Parts for Crimping Tools" },
    summary: { zh: "实拍包含带齿形夹持面、转轴孔和连接结构的端子钳配件，体现多种外形与配套关系。", en: "The photo shows crimper parts with toothed gripping faces, pivot holes, and linkage features in several forms." },
    image: "/images/cases/39466e0cc83c4822976064db468a80e2.jpg",
    challenge: { zh: "夹持齿形与转轴、连接孔位关系到工具动作配合，需依据图纸确认关键轮廓和尺寸。", en: "Jaw teeth, pivots, and connection holes affect tool movement and must be verified against drawings." },
    approach: { zh: "围绕夹持面、孔位与配合尺寸检查图纸或样件，并按用途讨论制造和检验方式。", en: "Review jaw faces, holes, and mating dimensions from drawings or samples, then align manufacturing and inspection with intended use." },
    results: [{ metric: "齿形", label: { zh: "夹持结构", en: "Gripping faces" } }, { metric: "铰接", label: { zh: "转轴与孔位", en: "Pivot features" } }, { metric: "成套", label: { zh: "多件配合展示", en: "Matched parts" } }],
    relatedProductSlugs: [],
  },
  {
    slug: "automotive-components",
    industry: "casting",
    industryLabel: { zh: "汽车配件", en: "Automotive Components" },
    client: { zh: "汽车配件项目", en: "Automotive Components Project" },
    title: { zh: "汽车管路与壳体类配件", en: "Automotive Tube and Housing Components" },
    summary: { zh: "实拍展示弯管、接口及壳体类汽车配件。照片用于呈现产品类型，不代表特定车型或性能认证。", en: "The photo shows automotive components including formed tubes, interfaces, and housings. It illustrates part types and does not imply a specific vehicle application or certification." },
    image: "/images/cases/8137225ce68fc09c537f4235f2fb534f.jpg",
    challenge: { zh: "管路和壳体需要关注接口位置、装配空间及使用环境，具体压力、耐久等指标须由项目规范定义。", en: "Tubes and housings require attention to interfaces, packaging, and operating environment; pressure and durability targets must come from project specifications." },
    approach: { zh: "按图纸和样件核对接口与外形尺寸，并在项目启动时确认材质、工况和验证要求。", en: "Check interfaces and envelope dimensions against drawings and samples, and confirm material, operating conditions, and validation requirements at project start." },
    results: [{ metric: "管路", label: { zh: "弯管类零件", en: "Formed tubes" } }, { metric: "壳体", label: { zh: "结构件展示", en: "Housing parts" } }, { metric: "项目制", label: { zh: "按规范评估", en: "Spec review" } }],
    relatedProductSlugs: [],
  },
  {
    slug: "pneumatic-tool-components",
    industry: "industrial",
    industryLabel: { zh: "气动工具配件", en: "Pneumatic Tool Components" },
    client: { zh: "气动工具配件项目", en: "Pneumatic Tool Components Project" },
    title: { zh: "气动工具内部机构与壳体配件", en: "Internal Mechanism and Housing Parts for Pneumatic Tools" },
    summary: { zh: "实拍展示气动工具配件中的壳体、滑动结构及小型机构件，可围绕装配、行程和接口要求进行评估。", en: "The photo shows pneumatic tool housings, sliding structures, and smaller mechanism parts for assembly, travel, and interface review." },
    image: "/images/cases/fe7ddf720abc1f17c568242b3a9f6a2d.jpg",
    challenge: { zh: "工具内部零件之间存在装配与运动配合关系，需明确行程、定位和使用工况，避免仅凭外观推断规格。", en: "Internal tool components interact through assembly and motion; travel, location, and operating conditions must be specified rather than inferred from appearance." },
    approach: { zh: "依据图纸或样件确认壳体、滑动面与连接特征，进一步对齐材料及检验要求。", en: "Confirm housings, sliding surfaces, and connections from drawings or samples, then align material and inspection requirements." },
    results: [{ metric: "机构件", label: { zh: "滑动与连接结构", en: "Moving features" } }, { metric: "壳体", label: { zh: "工具结构件", en: "Tool housings" } }, { metric: "定制", label: { zh: "依据工况评估", en: "Use-case review" } }],
    relatedProductSlugs: [],
  },
];
