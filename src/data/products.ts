import type { BilingualText } from "@/i18n/dictionary";

export type ProductCategory = "molds" | "sewing-parts" | "lost-wax";

export interface ProductSpecRow {
  label: BilingualText;
  value: BilingualText;
}

export interface Product {
  slug: string;
  sku: string;
  category: ProductCategory;
  categoryLabel: BilingualText;
  name: BilingualText;
  shortDesc: BilingualText;
  image: string;
  badge?: BilingualText;
  keySpecs: {
    tolerance: string;
    material: BilingualText;
    leadTime: BilingualText;
    surface: BilingualText;
    lifeOrRating: BilingualText;
  };
  highlights: BilingualText[];
  applications: BilingualText[];
  specTable: ProductSpecRow[];
}

export const products: Product[] = [
  {
    slug: "zt-wax-multi-cavity-die",
    sku: "ZT-LW-420",
    category: "lost-wax",
    categoryLabel: { zh: "脱蜡模与精铸", en: "Lost-Wax & Casting" },
    name: {
      zh: "工业缝纫机异形壳体高精密脱蜡压蜡模",
      en: "Multi-Cavity Lost-Wax Die for Sewing Machine Housings",
    },
    shortDesc: {
      zh: "航空级 7075-T651 铝合金 CNC 五轴精加工，集成气动/液压多向自动抽芯与水冷流道，确保蜡模脱模零变形、分型线微米级贴合。",
      en: "CNC 5-axis machined from aerospace 7075-T651 aluminum with pneumatic multi-slide core pulls and conformal water cooling for zero-distortion wax extraction.",
    },
    image: "/images/product-lostwax.jpg",
    badge: { zh: "核心主打 · 脱蜡模", en: "Flagship · Wax Die" },
    keySpecs: {
      tolerance: "±0.015 mm",
      material: { zh: "7075-T651 航空铝 / S136 镶件", en: "7075-T651 Al / S136 Inserts" },
      leadTime: { zh: "12 - 18 天", en: "12 - 18 Days" },
      surface: { zh: "型腔 Ra 0.2 μm 镜面抛光", en: "Ra 0.2 μm Mirror Cavity" },
      lifeOrRating: { zh: "≥ 300,000 次压蜡循环", en: "≥ 300,000 Wax Cycles" },
    },
    highlights: [
      {
        zh: "采用双级模流与线收缩补偿算法，精确匹配硅溶胶壳型与不锈钢/合金钢铸造收缩率（1.8%-2.2%）。",
        en: "Dual-stage flow and shrinkage compensation calibrated precisely for silica-sol shell and stainless/alloy casting shrinkage (1.8%–2.2%).",
      },
      {
        zh: "模块化液压/气动侧抽芯机构，实现弯针座、挑线机构支架等复杂倒扣结构一次压蜡成型。",
        en: "Modular hydraulic/pneumatic side-cores enable one-shot wax molding of complex undercuts in looper carriers and thread take-up brackets.",
      },
      {
        zh: "型腔内置独立快速冷却水路，蜡件定型节拍缩短 28%，有效消除厚薄交界处缩凹。",
        en: "Internal rapid cooling channels cut wax cycle time by 28% and eliminate sink marks at thick-to-thin transitions.",
      },
    ],
    applications: [
      { zh: "平缝机/包缝机弯针座、牙架及连杆压蜡模", en: "Lockstitch & overlock looper carriers, feed brackets, and links" },
      { zh: "工业流体泵阀叶轮与多通阀体脱蜡模", en: "Industrial pump impellers and multi-port valve bodies" },
      { zh: "自动化机械手关节与精密传动凸轮压蜡模", en: "Robotic gripper knuckles and precision cam wax dies" },
    ],
    specTable: [
      { label: { zh: "模架与型腔材质", en: "Mold Base & Cavity" }, value: { zh: "AL 7075-T651 + SKD61 耐磨滑块", en: "AL 7075-T651 + SKD61 Slides" } },
      { label: { zh: "型腔加工公差", en: "Cavity Machining Tolerance" }, value: { zh: "±0.015 mm（关键配合 ±0.005 mm）", en: "±0.015 mm (±0.005 mm critical)" } },
      { label: { zh: "射蜡适配压力", en: "Wax Injection Pressure" }, value: { zh: "0.8 - 3.5 MPa（支持水溶性芯）", en: "0.8 – 3.5 MPa (Soluble core ready)" } },
      { label: { zh: "型腔表面粗糙度", en: "Cavity Finish" }, value: { zh: "Ra 0.2 μm（防粘蜡微涂层可选）", en: "Ra 0.2 μm (Anti-stick optional)" } },
      { label: { zh: "交付附带文件", en: "Included Documentation" }, value: { zh: "3D 分模图、缩水报告、T1 蜡样 CMM 报告", en: "3D CAD, Shrinkage Report, T1 CMM" } },
    ],
  },
  {
    slug: "zt-rotary-hook-pro",
    sku: "ZT-SW-550",
    category: "sewing-parts",
    categoryLabel: { zh: "缝纫机配件", en: "Sewing Parts" },
    name: {
      zh: "超高速工业平缝机精铸旋梭总成（5500 RPM）",
      en: "Ultra-High-Speed Precision Rotary Hook Assembly (5500 RPM)",
    },
    shortDesc: {
      zh: "脱蜡精密铸造结合五轴精车磨削与真空离子氮化/DLC 涂层，梭尖线轨极度顺滑，确保高速不停机断线率趋近于零。",
      en: "Investment-cast alloy steel precision-ground and vacuum-nitrided/DLC coated for ultra-smooth thread passage and near-zero thread breakage at 5,500 RPM.",
    },
    image: "/images/product-sewing-parts.jpg",
    badge: { zh: "热销配件 · 5500 RPM", en: "Best Seller · 5500 RPM" },
    keySpecs: {
      tolerance: "±0.003 mm",
      material: { zh: "20CrMnTi / SCM415 合金渗碳钢", en: "20CrMnTi / SCM415 Alloy Steel" },
      leadTime: { zh: "7 - 10 天现货/定制", en: "7 - 10 Days Stock / OEM" },
      surface: { zh: "轨道 HRC 60-62 · Ra 0.1 μm", en: "Raceway HRC 60-62 · Ra 0.1 μm" },
      lifeOrRating: { zh: "5,500 RPM · >12,000 小时", en: "5,500 RPM · >12,000 hrs" },
    },
    highlights: [
      {
        zh: "梭床与外梭壳采用复合脱蜡近净成形 + CNC 一次性装夹精磨，动平衡残余不平衡量 < 0.3 g·mm。",
        en: "Near-net investment casting followed by single-setup CNC grinding achieves dynamic unbalance < 0.3 g·mm.",
      },
      {
        zh: "梭尖与过线槽实施微米级镜面抛光与超深渗碳淬火，兼顾轻薄真丝与厚重牛仔/皮革缝制。",
        en: "Mirror-polished hook point and deep carburized raceway handle everything from delicate silk to heavy denim and leather.",
      },
      {
        zh: "提供标准型、大梭型（厚料机）及无油干式自润滑 DLC 版本，兼容主流 JUKI / Brother / Jack 规格。",
        en: "Available in standard, large-capacity heavy-duty, and oil-free DLC variants compatible with JUKI / Brother / Jack specs.",
      },
    ],
    applications: [
      { zh: "高速电脑平缝机、自动剪线平缝机", en: "High-speed computerized & auto-trimmer lockstitch machines" },
      { zh: "双针机、汽车座椅及箱包厚料特种机", en: "Twin-needle, automotive upholstery & heavy leather machines" },
      { zh: "整机 OEM 原厂装机与售后替换备件", en: "OEM factory assembly and aftermarket spare parts" },
    ],
    specTable: [
      { label: { zh: "主体材质与热处理", en: "Material & Heat Treatment" }, value: { zh: "SCM415 真空渗碳淬火（渗层 0.6-0.8mm）", en: "SCM415 Vacuum Carburized (0.6-0.8mm case)" } },
      { label: { zh: "表面硬度", en: "Surface Hardness" }, value: { zh: "HRC 60 - 62（芯部 HRC 35-40 韧性保持）", en: "HRC 60–62 (Core HRC 35–40)" } },
      { label: { zh: "径向跳动公差", en: "Radial Runout" }, value: { zh: "≤ 0.005 mm", en: "≤ 0.005 mm" } },
      { label: { zh: "最高额定转速", en: "Max Rated Speed" }, value: { zh: "5,500 spm（干式 DLC 版 5,000 spm）", en: "5,500 spm (Dry DLC 5,000 spm)" } },
      { label: { zh: "动平衡等级", en: "Dynamic Balance" }, value: { zh: "ISO 1940 G2.5 级", en: "ISO 1940 Grade G2.5" } },
    ],
  },
  {
    slug: "zt-feed-dog-needle-plate",
    sku: "ZT-SW-310",
    category: "sewing-parts",
    categoryLabel: { zh: "缝纫机配件", en: "Sewing Parts" },
    name: {
      zh: "耐磨精铸针板、送布牙与特种压脚精密组件",
      en: "Wear-Resistant Precision Needle Plate, Feed Dog & Presser Foot Kit",
    },
    shortDesc: {
      zh: "脱蜡铸造与精密齿形磨削工艺打造，针孔防起毛镜面处理，送布齿尖均匀防滑且不伤面料，支持 OEM 来图定制各类特种针距。",
      en: "Lost-wax cast and precision-ground with burr-free mirror needle holes and uniform feed teeth for slip-free feeding without fabric damage.",
    },
    image: "/images/product-sewing-parts.jpg",
    badge: { zh: "OEM 定制主力", en: "OEM Custom Favorite" },
    keySpecs: {
      tolerance: "±0.01 mm",
      material: { zh: "420 不锈钢 / SKD11 / 40Cr", en: "420 SS / SKD11 / 40Cr" },
      leadTime: { zh: "10 - 14 天", en: "10 - 14 Days" },
      surface: { zh: "硬铬 / TiN / 氮化表面强化", en: "Hard Chrome / TiN / Nitrided" },
      lifeOrRating: { zh: "耐磨寿命提升 2.4 倍", en: "2.4x Wear Life Extension" },
    },
    highlights: [
      {
        zh: "针孔倒角及过线槽经磁力研磨与流体抛光，彻底杜绝线迹毛糙与跳针问题。",
        en: "Magnetic and abrasive-flow polishing on needle holes eliminates thread fraying and skipped stitches.",
      },
      {
        zh: "送布牙齿形支持薄料细齿、厚料粗齿及橡胶复合齿定制，保证多层拼缝零错位。",
        en: "Custom tooth profiles for sheer fabrics, heavy canvas, or rubber-insert feeding prevent layer shifting.",
      },
      {
        zh: "压脚底板与铰链结构采用高致密脱蜡精铸件，长期高频抬压不松动、不变形。",
        en: "Dense investment-cast presser foot shanks and soles resist loosening under continuous pneumatic lifting.",
      },
    ],
    applications: [
      { zh: "针织服装高速包缝机、绷缝机", en: "High-speed knitwear overlock and interlock machines" },
      { zh: "箱包鞋帽及户外防水压胶特种缝制", en: "Luggage, footwear, and technical outerwear stitching" },
      { zh: "全自动模板机与花样缝制工装配套", en: "Automated template and CNC pattern sewing stations" },
    ],
    specTable: [
      { label: { zh: "可选材质", en: "Available Alloys" }, value: { zh: "SUS420J2 / 40Cr / SKD11 / 17-4PH", en: "SUS420J2 / 40Cr / SKD11 / 17-4PH" } },
      { label: { zh: "齿形节距精度", en: "Tooth Pitch Accuracy" }, value: { zh: "±0.015 mm（全自动光学影像检测）", en: "±0.015 mm (Optical Vision Inspected)" } },
      { label: { zh: "表面防锈与耐磨", en: "Corrosion & Wear Coating" }, value: { zh: "镀硬铬 HV900 / 真空镀钛 TiN / 黑氮化", en: "Hard Chrome HV900 / TiN / Black Nitride" } },
      { label: { zh: "起订量（MOQ）", en: "Minimum Order Qty" }, value: { zh: "标准件 100 套 / 来图定制 300 套", en: "100 sets standard / 300 sets custom" } },
    ],
  },
  {
    slug: "zt-precision-injection-mold",
    sku: "ZT-MD-800",
    category: "molds",
    categoryLabel: { zh: "精密模具", en: "Precision Molds" },
    name: {
      zh: "多腔热流道精密工程塑料与传动齿轮注塑模",
      en: "Multi-Cavity Hot-Runner Precision Engineering & Gear Injection Mold",
    },
    shortDesc: {
      zh: "面向高玻纤增强尼龙（PA66+GF）、POM 齿轮及传感器壳体，采用德国 S136 / H13 淬火钢与微米级镜面放电，保障百万模次稳定量产。",
      en: "Engineered with hardened S136/H13 tool steel and mirror sinker EDM for PA66+GF, POM gears, and sensor housings over 1M+ production shots.",
    },
    image: "/images/product-mold.jpg",
    badge: { zh: "±0.003mm · 百万模次", en: "±0.003mm · 1M+ Shots" },
    keySpecs: {
      tolerance: "±0.003 mm",
      material: { zh: "ASSAB S136 / H13 / NAK80", en: "ASSAB S136 / H13 / NAK80" },
      leadTime: { zh: "25 - 35 天", en: "25 - 35 Days" },
      surface: { zh: "SPI A1 镜面 / VDI 27 蚀纹", en: "SPI A1 Mirror / VDI Texture" },
      lifeOrRating: { zh: "1,000,000 模次质保", en: "1,000,000 Shot Warranty" },
    },
    highlights: [
      {
        zh: "采用高精度慢走丝切齿与热流道针阀顺序控制，POM/PEEK 精密齿轮精度稳定达 DIN 7 级。",
        en: "Precision wire-cut gear cavities with sequential valve-gate hot runners achieve DIN Class 7 molded gear accuracy.",
      },
      {
        zh: "内置模内压力传感器接口与随形冷却设计，型腔间重量偏差控制在 0.3% 以内。",
        en: "In-mold pressure sensor readiness and conformal cooling keep cavity-to-cavity weight variation under 0.3%.",
      },
      {
        zh: "支持一模多腔（4/8/16/32 腔）家族式镶件快换结构，显著降低客户单件注塑成本。",
        en: "Quick-change modular cavity inserts (4/8/16/32 cavities) substantially cut per-part molding cost.",
      },
    ],
    applications: [
      { zh: "缝纫机电子控制系统外壳、线架与精密传动塑料齿轮", en: "Sewing machine control housings, thread guides & precision gears" },
      { zh: "工业传感器接插件、微型马达端盖与伺服编码器罩", en: "Industrial connectors, micro-motor end caps & encoder covers" },
      { zh: "医疗及精密流体仪表耐化学腐蚀结构件", en: "Chemical-resistant medical & fluid instrumentation parts" },
    ],
    specTable: [
      { label: { zh: "模仁钢材与硬度", en: "Core Steel & Hardness" }, value: { zh: "瑞典一胜百 S136 / H13（HRC 48-54）", en: "ASSAB S136 / H13 (HRC 48–54)" } },
      { label: { zh: "型腔数配置", en: "Cavitation" }, value: { zh: "1+1 至 32 腔定制 / 热流道可选", en: "1+1 up to 32 cavities / Hot-runner" } },
      { label: { zh: "齿轮成型精度", en: "Molded Gear Grade" }, value: { zh: "JGMA 3 级 / DIN 7 级", en: "JGMA Class 3 / DIN Class 7" } },
      { label: { zh: "适配注塑机吨位", en: "Press Compatibility" }, value: { zh: "50T - 450T 卧式/立式注塑机", en: "50T – 450T Horizontal/Vertical" } },
    ],
  },
  {
    slug: "zt-investment-casting-parts",
    sku: "ZT-IC-610",
    category: "lost-wax",
    categoryLabel: { zh: "脱蜡模与精铸", en: "Lost-Wax & Casting" },
    name: {
      zh: "硅溶胶熔模精铸不锈钢复杂机械件（脱蜡铸造+CNC成品）",
      en: "Silica-Sol Investment Cast Stainless Steel Complex Parts (Cast + CNC)",
    },
    shortDesc: {
      zh: "依托自有脱蜡模开发优势，提供从蜡模压制、六层硅溶胶制壳、中频真空熔炼到五轴精加工的一站式近净成形机械零件交付。",
      en: "Backed by in-house wax die engineering, delivering turnkey silica-sol shell casting, vacuum melting, and 5-axis CNC finish machining.",
    },
    image: "/images/product-lostwax.jpg",
    badge: { zh: "铸造+机加一站式", en: "Cast + CNC Turnkey" },
    keySpecs: {
      tolerance: "CT4 - CT5 / ±0.01 mm",
      material: { zh: "304 / 316L / 17-4PH / 420 / 42CrMo", en: "304 / 316L / 17-4PH / 420 / 42CrMo" },
      leadTime: { zh: "18 - 25 天含开模试产", en: "18 - 25 Days incl. Tooling" },
      surface: { zh: "铸态 Ra 1.6-3.2 μm · 机加 Ra 0.4 μm", en: "As-Cast Ra 1.6-3.2 μm · CNC Ra 0.4 μm" },
      lifeOrRating: { zh: "100% 光谱成分与 X 光探伤可选", en: "100% OES & X-Ray NDT Ready" },
    },
    highlights: [
      {
        zh: "彻底消除纯机加工艺 60%-75% 的材料浪费，尤其适合深槽、薄壁加强筋及内腔异形零件。",
        en: "Eliminates 60%–75% bar-stock waste compared to solid billet machining, ideal for thin ribs and complex internal pockets.",
      },
      {
        zh: "每炉金属液炉前直读光谱仪检测化学成分，确保 316L 耐蚀性或 17-4PH 固溶时效力学性能达标。",
        en: "Every melt batch verified by OES optical emission spectrometer for certified alloy chemistry and mechanical properties.",
      },
      {
        zh: "无缝衔接厂内 40+ 台数控车铣中心，直接交付装配级成品零件，免去多厂周转责任推诿。",
        en: "Seamless integration with 40+ CNC turning/milling centers delivers assembly-ready parts from a single accountable factory.",
      },
    ],
    applications: [
      { zh: "缝纫机机头异形摆臂、弯针架、切刀座与张力器基座", en: "Sewing machine rocker arms, looper brackets, knife holders & tension bases" },
      { zh: "食品医药卫生级蝶阀、球阀及多向管件", en: "Sanitary butterfly valves, ball valves & manifolds" },
      { zh: "高端装备锁具、五金铰链及海洋防蚀配件", en: "Heavy-duty locks, industrial hinges & marine hardware" },
    ],
    specTable: [
      { label: { zh: "铸造尺寸公差", en: "As-Cast Tolerance" }, value: { zh: "ISO 8062 DCTG4 - DCTG5（CT4-CT5）", en: "ISO 8062 DCTG4–DCTG5" } },
      { label: { zh: "单件重量范围", en: "Part Weight Range" }, value: { zh: "5 g - 25 kg", en: "5 g – 25 kg" } },
      { label: { zh: "最小铸造壁厚", en: "Min Wall Thickness" }, value: { zh: "1.2 mm（局部薄壁可达 0.8 mm）", en: "1.2 mm (0.8 mm localized)" } },
      { label: { zh: "无损与理化检测", en: "Testing & Inspection" }, value: { zh: "三坐标 CMM、磁粉/渗透探伤、拉伸硬度", en: "CMM, MT/PT NDT, Tensile & Hardness" } },
    ],
  },
  {
    slug: "zt-cnc-fixture-die",
    sku: "ZT-MD-350",
    category: "molds",
    categoryLabel: { zh: "精密模具", en: "Precision Molds" },
    name: {
      zh: "缝制与五金零件级进冲压模及铝合金压铸模",
      en: "Progressive Stamping & Aluminum Die-Casting Tooling",
    },
    shortDesc: {
      zh: "针对缝纫机针板冲孔、压脚弹性钢片及铝合金机壳/电机端盖压铸，采用硬质合金镶件与热作模具钢，兼顾高速冲压精度与抗热疲劳性。",
      en: "Carbide-inserted progressive stamping dies for needle plates/springs and H13 die-casting molds for aluminum sewing machine housings.",
    },
    image: "/images/product-mold.jpg",
    badge: { zh: "级进模 / 压铸模", en: "Stamping / Die-Cast" },
    keySpecs: {
      tolerance: "±0.005 mm",
      material: { zh: "硬质合金 / DC53 / DAC / 8407", en: "Tungsten Carbide / DC53 / 8407" },
      leadTime: { zh: "20 - 30 天", en: "20 - 30 Days" },
      surface: { zh: "TD 表面强化 / PVD TiAlN 涂层", en: "TD Treatment / PVD TiAlN" },
      lifeOrRating: { zh: "级进冲压 ≥ 500 万冲次", en: "Stamping ≥ 5M Strokes" },
    },
    highlights: [
      {
        zh: "冲裁凹凸模采用高精度光学曲线磨与硬质合金镶拼结构，高速冲压无毛刺、翻边垂直度佳。",
        en: "Profile-ground carbide punches and dies ensure burr-free high-speed stamping and crisp bending geometry.",
      },
      {
        zh: "压铸模采用真空抽气辅助与热平衡油温流道，大幅减少铝合金机壳内部气孔，满足气密与后序攻丝。",
        en: "Vacuum-assisted venting and thermal-balanced oil lines minimize porosity in cast aluminum housings for leak-free tapping.",
      },
    ],
    applications: [
      { zh: "缝纫机机壳、底板及电机座高压压铸模", en: "Die-cast molds for sewing machine bodies, baseplates & motor mounts" },
      { zh: "不锈钢弹簧片、割线刀片、梭心簧级进冲压模", en: "Progressive dies for bobbin springs, trimmer blades & leaf springs" },
    ],
    specTable: [
      { label: { zh: "核心材质", en: "Core Tooling Alloy" }, value: { zh: "日本大同 DC53 / 瑞典 8407 / 钨钢镶件", en: "DC53 / ASSAB 8407 / Carbide" } },
      { label: { zh: "冲压速度适配", en: "Stamping Press Speed" }, value: { zh: "最高 400 SPM 高速级进冲床", en: "Up to 400 SPM High-Speed Press" } },
      { label: { zh: "压铸锁模吨位", en: "Die-Cast Tonnage" }, value: { zh: "160T - 1,250T 冷室压铸机", en: "160T – 1,250T Cold Chamber" } },
      { label: { zh: "质保与备件", en: "Warranty & Spares" }, value: { zh: "标配 1 套易损冲头/镶针随模交付", en: "Includes 1 spare punch/pin kit" } },
    ],
  },
];
