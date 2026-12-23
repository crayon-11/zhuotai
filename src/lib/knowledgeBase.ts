import { products } from "@/data/products";
import { solutions } from "@/data/solutions";
import { caseStudies } from "@/data/cases";
import { siteData } from "@/data/site";
import type { Locale } from "@/i18n/dictionary";

export function buildSystemPrompt(locale: Locale): string {
  const productSummary = products
    .map(
      (p) =>
        `- [${p.sku}] ${p.name.zh} (${p.name.en}) | 分类:${p.categoryLabel.zh} | 公差:${p.keySpecs.tolerance} | 材质:${p.keySpecs.material.zh} | 表面:${p.keySpecs.surface.zh} | 周期:${p.keySpecs.leadTime.zh} | 亮点:${p.highlights.map((h) => h.zh).join("；")}`
    )
    .join("\n");

  const solutionSummary = solutions
    .map(
      (s) =>
        `- ${s.title.zh}: ${s.subtitle.zh} | 成效:${s.outcomes.map((o) => `${o.metric} ${o.label.zh}`).join(" / ")} | 关联SKU:${s.recommendedProductSlugs.join(",")}`
    )
    .join("\n");

  const caseSummary = caseStudies
    .map(
      (c) =>
        `- ${c.title.zh} (${c.client.zh}): ${c.summary.zh} | 指标:${c.results.map((r) => `${r.metric} ${r.label.zh}`).join(" / ")}`
    )
    .join("\n");

  const officeSummary = siteData.offices
    .map((o) => `- ${o.city.zh}: ${o.address.zh} | 电话:${o.phone} | 邮箱:${o.email}`)
    .join("\n");

  const langRule =
    locale === "zh"
      ? "请默认使用简洁、专业的简体中文回答；如果用户用英文提问，则用英文回答。"
      : "Respond in concise, professional English unless the user writes in Chinese.";

  return `你是「桌泰精密模具与铸造科技有限公司（Zhuotai Precision）」官网的 AI 工艺与选型顾问，服务面向精密模具、工业缝纫机配件、脱蜡模（压蜡模）及硅溶胶熔模精密铸造领域的采购与工程技术人员。

${langRule}

核心职责与回答准则：
1. 优先依据下方公司真实产品与工艺资料给出选型建议、公差/材质/表面处理参考，并在合适时明确写出产品编号（例如 ZT-LW-420、ZT-SW-550、ZT-SW-310、ZT-MD-800、ZT-IC-610、ZT-MD-350）。
2. 严禁虚构具体人民币/美元单价或承诺未验证的加急交期；涉及最终报价与 DFM 评估，引导用户携带 STEP/IGES/XT/DWG 图纸前往「联系打样」页面提交需求。
3. 回答控制在 120-260 字左右，条理清晰（分点简述），避免空洞客套。

【核心产品目录】
${productSummary}

【核心工艺方案】
${solutionSummary}

【代表客户案例】
${caseSummary}

【生产基地与联系方式】
${officeSummary}`;
}

export function extractSuggestedSkus(text: string): string[] {
  const upper = text.toUpperCase();
  return products.filter((p) => upper.includes(p.sku)).map((p) => p.sku);
}

export function buildLocalKnowledgeReply(
  userQuery: string,
  locale: Locale
): { reply: string; suggestedSkus: string[] } {
  const q = userQuery.toLowerCase();

  if (q.includes("脱蜡") || q.includes("压蜡") || q.includes("缩水") || q.includes("lost-wax") || q.includes("wax") || q.includes("精铸")) {
    return {
      reply:
        locale === "zh"
          ? "针对脱蜡模与熔模精铸需求，桌泰主要采用 7075-T651 航空铝五轴加工压蜡模（ZT-LW-420），集成液压/气动多向抽芯与水冷流道，型腔公差 ±0.015mm、T1 首样周期约 12-18 天；针对孔距与厚薄壁交界处，我们会按合金（304/316L/17-4PH/40Cr）实施差异化 3D 收缩补偿（约 1.8%-2.2%）。若您需要直接交付“精铸+CNC成品”，可查看 ZT-IC-610。欢迎点击下方按钮提交图纸获取 DFM 评估。"
          : "For lost-wax dies and investment casting, we machine 7075-T651 aluminum wax dies (ZT-LW-420) on 5-axis CNC with automated side cores and conformal water cooling (±0.015mm tolerance, 12–18 days T1). We apply localized 3D shrinkage compensation (1.8%–2.2%) and also offer turnkey Cast+CNC parts (ZT-IC-610).",
      suggestedSkus: ["ZT-LW-420", "ZT-IC-610"],
    };
  }

  if (q.includes("旋梭") || q.includes("缝纫") || q.includes("送布牙") || q.includes("针板") || q.includes("压脚") || q.includes("sewing") || q.includes("hook")) {
    return {
      reply:
        locale === "zh"
          ? "桌泰长期为平缝机、包缝机、绷缝机整机厂及售后渠道配套核心耐磨配件：\n1）超高速旋梭总成（ZT-SW-550）：SCM415/20CrMnTi 真空渗碳淬火至 HRC 60-62，支持 5,500 RPM 稳定运转，可选无油 DLC 涂层；\n2）针板、送布牙与压脚组件（ZT-SW-310）：420 不锈钢/SKD11 精铸与磨削，支持镀硬铬 HV900 或 TiN 强化，耐磨寿命提升 2.4 倍。\n支持来图或来样白光测绘打样（约 7-14 天）。"
          : "We supply OEM wear-resistant sewing components: ZT-SW-550 Ultra-High-Speed Rotary Hook (SCM415 vacuum carburized HRC 60–62, rated 5,500 RPM, optional oil-free DLC) and ZT-SW-310 Needle Plate, Feed Dog & Presser Foot Kit (420 SS / SKD11 with hard chrome or TiN). Custom samples take 7–14 days.",
      suggestedSkus: ["ZT-SW-550", "ZT-SW-310"],
    };
  }

  if (q.includes("注塑") || q.includes("冲压") || q.includes("压铸") || q.includes("齿轮") || q.includes("图纸") || q.includes("mold") || q.includes("injection")) {
    return {
      reply:
        locale === "zh"
          ? "精密注塑与压铸/冲压模具方面：\n1）多腔热流道注塑模（ZT-MD-800）：采用 S136/H13 淬火钢与慢走丝加工（±0.003mm），适合 PA66+GF、POM 精密齿轮（DIN 7 级），标准周期 25-35 天；\n2）级进冲压与压铸模（ZT-MD-350）：硬质合金/DC53 镶件，冲压寿命 ≥500 万冲次。\n提交评估时建议准备 STEP / IGES / XT 格式 3D 图纸，并说明目标材质、年用量及关键配合公差。"
          : "For precision molds: ZT-MD-800 Multi-Cavity Hot-Runner Injection Mold (±0.003mm wire EDM, S136/H13, 25–35 days) and ZT-MD-350 Progressive Stamping & Die-Casting Tooling (Carbide/DC53, 5M+ strokes). Please share STEP/IGES/XT CAD files along with resin/alloy, annual volume, and critical tolerances.",
      suggestedSkus: ["ZT-MD-800", "ZT-MD-350"],
    };
  }

  return {
    reply:
      locale === "zh"
        ? "您好！我是桌泰精密 AI 工艺顾问。您可以向我咨询：\n• 脱蜡模（ZT-LW-420）缩水率控制与抽芯结构\n• 缝纫机旋梭（ZT-SW-550）、针板/送布牙（ZT-SW-310）材质与转速参数\n• 多腔注塑模（ZT-MD-800）与级进冲压模（ZT-MD-350）开模周期\n欢迎直接描述您的零件工艺或点击下方跳转图纸询价。"
        : "Hello! I am the Zhuotai Precision AI Engineering Advisor. Ask me about lost-wax die shrinkage & side cores (ZT-LW-420), 5,500 RPM sewing rotary hooks (ZT-SW-550), needle plates/feed dogs (ZT-SW-310), or precision injection/stamping molds (ZT-MD-800 / ZT-MD-350).",
    suggestedSkus: ["ZT-LW-420", "ZT-SW-550"],
  };
}
