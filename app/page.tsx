"use client";

import { useMemo, useState } from "react";

type Story = {
  id: string;
  date: string;
  time: string;
  source: string;
  channel: string;
  title: string;
  background: string;
  summary: string;
  verification: string;
  href: string;
  signal: "BREAKING" | "RESEARCH" | "PRODUCT" | "ECOSYSTEM";
};

const stories: Story[] = [
  {
    id: "01",
    date: "2026.12.23",
    time: "更新",
    source: "OpenAI",
    channel: "官网 · Research",
    title: "OpenAI 更新“研究加速”报告：2026 年能力指标增幅扩大",
    background: "OpenAI 自 2026 年 11 月起持续披露编码智能体如何改变内部研发流程，并在 12 月 23 日补入最新公开模型及 7 个内部模型数据。",
    summary: "更新数据显示，OpenAI ECI 指标在 2025 年提升约 9 点，2026 年进一步提升约 22 点；截至 11 月 22 日的四周内，活跃研究人员的人均实验量达到 2025 年基线的 2.83 倍。报告同时强调，不同任务的自动完成率仍高度不均衡。",
    verification: "已核验：OpenAI 官方研究页；关键数字与更新日期一致。",
    href: "https://openai.com/index/research-acceleration-jagged-frontier/",
    signal: "RESEARCH",
  },
  {
    id: "02",
    date: "2026.12.21",
    time: "发布",
    source: "OpenAI",
    channel: "官网 · Release",
    title: "OpenAI 推出 Voyager，向企业与研究机构开放前沿能力协作",
    background: "前沿模型从单次 API 调用转向长期共研，成为头部实验室与产业机构协作的新形态。",
    summary: "Voyager 被定位为面向少量合作伙伴的前沿能力计划，目标是让企业与研究机构更早接触下一阶段模型能力，并围绕长期未解问题开展联合探索。相关页面同时披露 GPT‑Ada 的有限邀请预览。",
    verification: "已核验：OpenAI 官方 Newsroom 与系统卡附录相互印证。",
    href: "https://openai.com/news/",
    signal: "BREAKING",
  },
  {
    id: "03",
    date: "2026.12.18",
    time: "年度回顾",
    source: "Google",
    channel: "Google Blog · AI",
    title: "Google 复盘 2026：智能体、科学模型与 AI 基础设施同步推进",
    background: "Google 将 2026 年定义为“智能体时代”的关键一年，研发主线覆盖 Gemini 模型家族、定制芯片、科学研究与安全治理。",
    summary: "年度回顾重点提到 Gemini Helium 等模型、AlphaGenome 2、SynthID 扩展以及 Project Suncatcher 原型卫星。Google 表示，AI 已从对话工具扩展到长程任务、科研协作与现实世界基础设施。",
    verification: "已核验：Google 官方年度回顾；产品名与项目描述来自原文。",
    href: "https://blog.google/innovation-and-ai/technology/ai/2026-google-year-in-review/",
    signal: "RESEARCH",
  },
  {
    id: "04",
    date: "2026.12.16",
    time: "产品",
    source: "腾讯",
    channel: "腾讯云开发者社区",
    title: "CodeBuddy 更名 WorkBuddy Code，5.0 强化长任务交付与自动验证",
    background: "AI 编程产品正在从“代码补全”向任务规划、执行、验证和交付一体化演进。",
    summary: "WorkBuddy Code 5.0 将长任务执行、人机协作、自动化验证和研发工作台作为四个升级重点，并与 WorkBuddy 统一品牌和账号积分体系。核心变化是把编程助手纳入多智能体工作台。",
    verification: "已核验：腾讯云官方社区多篇版本说明交叉确认；功能表述一致。",
    href: "https://developer.cloud.tencent.com/article/2812321",
    signal: "PRODUCT",
  },
  {
    id: "05",
    date: "2026.12.17",
    time: "产品",
    source: "腾讯",
    channel: "腾讯云 · 混元",
    title: "混元 Hy3D 3.6 面向生产级 3D 资产，最高支持 200 万面与 8K 贴图",
    background: "游戏、影视与电商对可编辑 3D 资产的需求，正推动生成模型从“预览图”走向专业生产管线。",
    summary: "Hy3D 3.6 主打高模几何、PBR 材质和水密网格；配套 Flash 版本将生成耗时与价格降至标准版约三分之一。产品支持生成、拓扑、减面等环节独立调用或组合。",
    verification: "已核验：腾讯云产品页与开发者技术页交叉确认；参数口径一致。",
    href: "https://cloud.tencent.com/act/pro/hy3d",
    signal: "PRODUCT",
  },
  {
    id: "06",
    date: "2026.11.16",
    time: "披露",
    source: "百度",
    channel: "公司公告 · 百度智能云",
    title: "百度发布文心 5.5 Flash Preview，聚焦编程、智能体与知识工作",
    background: "百度世界 2026 将“智能组织”作为主线，强调模型、智能体、云与芯片的全栈协同。",
    summary: "文心 5.5 Flash Preview 总参数 2800 亿，每个 Token 激活 140 亿参数，支持最长 100 万 Token 上下文。百度称其重点优化编程、复杂工作流、3D 建模、视频创作与知识工作。",
    verification: "已核验：百度三季度公告、百度智能云产品页与大会报道三方一致。",
    href: "https://cloud.baidu.com/product/model.html",
    signal: "ECOSYSTEM",
  },
  {
    id: "07",
    date: "2026.12.24",
    time: "社区观察",
    source: "知乎 / 社交平台",
    channel: "知乎热议 · 公开传播",
    title: "社区讨论转向 AI 安全边界：模型能力、打码信息与人类监督成为焦点",
    background: "随着多模态模型和电脑操作能力增强，中文社区对隐私遮挡、智能体权限与人类监督的讨论明显升温。",
    summary: "知乎公开热议问题集中在 Gemini 的递归自我改进表述、GPT‑6.3 Astra 对遮挡内容的识别能力，以及国内智能体产品调整。微博页面受公开抓取限制，因此不把单一热搜作为事实依据，只记录议题热度。",
    verification: "趋势核验：知乎公开热榜可见；具体产品事实回溯至厂商官方页面。",
    href: "https://www.zhihu.com/knowledge-plan/hot-question/hot/1000013/day",
    signal: "ECOSYSTEM",
  },
];

const filters = ["全部", "OpenAI", "Google", "百度", "腾讯", "社区"];

export default function Home() {
  const [active, setActive] = useState("全部");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => stories.filter((story) => {
    const channelMatch = active === "全部" || (active === "社区" ? story.source.includes("知乎") : story.source === active);
    const keyword = `${story.title}${story.summary}${story.background}${story.source}`.toLowerCase();
    return channelMatch && keyword.includes(query.trim().toLowerCase());
  }), [active, query]);

  return (
    <main>
      <header className="masthead">
        <a className="brand" href="#top" aria-label="AI SIGNAL 首页">AI SIGNAL<span>®</span></a>
        <div className="edition">CN / EDITION 001</div>
        <div className="date">THU · DEC 24 · 2026</div>
      </header>

      <section className="hero" id="top">
        <div className="hero-kicker">CURATED INTELLIGENCE / DAILY BRIEF</div>
        <h1>不追逐噪音，<br />只保留<span>信号。</span></h1>
        <div className="hero-bottom">
          <p>聚合全球与中文互联网公开 AI 资讯，以官方原始来源为锚点，提炼、交叉核验并建立可追溯的每日简报。</p>
          <div className="pulse"><i /> LAST CHECKED<br /><b>09:48 CST</b></div>
        </div>
      </section>

      <section className="control-bar" aria-label="资讯筛选">
        <div className="filters">
          {filters.map((item) => <button key={item} onClick={() => setActive(item)} className={active === item ? "active" : ""}>{item}</button>)}
        </div>
        <label className="search"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="搜索今日信号" aria-label="搜索资讯" /></label>
      </section>

      <section className="brief-head">
        <div><span>DAILY BRIEF</span><h2>今日精选</h2></div>
        <p>{visible.length.toString().padStart(2, "0")} STORIES<br />VERIFIED SOURCES</p>
      </section>

      <section className="stories">
        {visible.map((story) => (
          <article className="story" key={story.id}>
            <div className="story-index">{story.id}</div>
            <div className="story-meta">
              <span>{story.date}</span><span>{story.time}</span>
              <b>{story.signal}</b>
            </div>
            <div className="story-body">
              <div className="source-line"><span>{story.source}</span> / {story.channel}</div>
              <h3>{story.title}</h3>
              <div className="story-grid">
                <div><label>背景</label><p>{story.background}</p></div>
                <div><label>内容</label><p>{story.summary}</p></div>
              </div>
              <div className="verify"><span>✓</span>{story.verification}</div>
            </div>
            <a className="source-link" href={story.href} target="_blank" rel="noreferrer" aria-label={`查看${story.source}原始来源`}>↗</a>
          </article>
        ))}
        {visible.length === 0 && <div className="empty">没有匹配的信号。试试更短的关键词。</div>}
      </section>

      <section className="method">
        <div className="method-title"><span>EDITORIAL STANDARD</span><h2>我们如何判断<br />一条信息值得被保留</h2></div>
        <ol>
          <li><b>01 / 溯源</b><p>优先定位厂商官网、技术文档、公告与论文，社交平台只作为线索。</p></li>
          <li><b>02 / 交叉核验</b><p>涉及数字、时间、型号和能力边界时，至少与另一独立公开来源对照。</p></li>
          <li><b>03 / 降噪</b><p>区分事实、厂商主张与社区讨论；无法确认的信息不写成确定事实。</p></li>
        </ol>
      </section>

      <footer>
        <div className="footer-brand">AI SIGNAL®</div>
        <p>PUBLIC INTELLIGENCE, EDITED WITH CONTEXT.</p>
        <p>© 2026 · SOURCES RETAIN THEIR RESPECTIVE RIGHTS</p>
      </footer>
    </main>
  );
}
