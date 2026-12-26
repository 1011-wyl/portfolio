export type DocumentCategory = 'prd' | 'research';

export interface ProductDocumentItem {
  id: string;
  volumeCode: string;
  category: DocumentCategory;
  categoryLabel: string;
  title: string;
  spineTitle: string;
  projectName: string;
  fileName: string;
  url: string;
  fileSize: string;
  spineColor: string;
  coverTint: string;
  heightPx: number;
  thicknessPx: number;
  summary: string;
  highlights: string[];
  demoUrl?: string;
  caseId?: string;
  relatedDocId?: string;
}

export const productDocuments: ProductDocumentItem[] = [
  {
    id: 'novel-agent-prd',
    volumeCode: '01',
    category: 'prd',
    categoryLabel: 'PRD 文档',
    title: 'NovelAI · 产品需求文档',
    spineTitle: 'NovelAI 产品需求文档',
    projectName: 'NovelAI · 长篇小说创作智能体',
    fileName: 'NovelAI-产品需求文档.pdf',
    url: './prds/novel-agent-prd.pdf',
    fileSize: '816 KB',
    spineColor: '#1e2836',
    coverTint: 'linear-gradient(150deg, #212c3c 0%, #141922 100%)',
    heightPx: 256,
    thicknessPx: 54,
    summary: '梳理长篇小说从设定确认、大纲拆解、逐章生成到差异审核与版本定稿的完整人机协作流程。',
    highlights: [
      '目录、正文与 AI 助手三栏工作台布局及草稿/正式版隔离机制',
      '8 个维度可读性检查与人物、世界规则、时间线跨章一致性审核',
      '按章组织上下文、自动修订上限控制与 Token 用量统计规范',
    ],
    demoUrl: './novel-agent-demo/',
    caseId: 'case-novelai',
  },
  {
    id: 'travelai-prd',
    volumeCode: '02',
    category: 'prd',
    categoryLabel: 'PRD 文档',
    title: 'TravelAI · 产品需求文档',
    spineTitle: 'TravelAI 产品需求文档',
    projectName: 'TravelAI · 旅行规划助手',
    fileName: 'TravelAI-产品需求文档.pdf',
    url: './prds/travelai-prd.pdf?v=1226',
    fileSize: '925 KB',
    spineColor: '#1a2c30',
    coverTint: 'linear-gradient(150deg, #1d3237 0%, #121b1e 100%)',
    heightPx: 276,
    thicknessPx: 66,
    summary: '从 0 梳理自由行行程生成初稿、分项编辑预算与日程、联动地图及长图导出的产品方案与验收标准。',
    highlights: [
      '结构化出行表单与概览、预算、地图、日程、图谱、天气 6 个结果分区',
      '预算与日程联动编辑，支持撤销操作与历史计划恢复',
      '外部地图加载失败时保留文字路线与重试入口的异常兜底策略',
    ],
    demoUrl: './travelai-demo/',
    caseId: 'case-travelai',
  },
  {
    id: 'moonlit-prd',
    volumeCode: '03',
    category: 'prd',
    categoryLabel: 'PRD 文档',
    title: '月下疑局 · 产品需求文档',
    spineTitle: '月下疑局 产品需求文档',
    projectName: '月下疑局 · AI 语音狼人杀',
    fileName: '月下疑局-产品需求文档.pdf',
    url: './prds/moonlit-prd.pdf?v=1226',
    fileSize: '907 KB',
    spineColor: '#222436',
    coverTint: 'linear-gradient(150deg, #272a40 0%, #151722 100%)',
    heightPx: 266,
    thicknessPx: 60,
    summary: '定义 12 人单人可开局的 AI 语音狼人杀规则状态机、昼夜行动、角色发言区分与投票交互流程。',
    highlights: [
      '普通、练习与导演多模式大厅及角色性格定制流程',
      '围绕角色发言辨识度、局势跟进与投票结果解释的完整对局体验',
      '私人推理笔记与对局历史复盘功能设计',
    ],
    demoUrl: './moonlit-demo/',
    relatedDocId: 'moonlit-research',
  },
  {
    id: 'moonlit-research',
    volumeCode: '04',
    category: 'research',
    categoryLabel: '竞品调研',
    title: '月下疑局 · 竞品调研报告',
    spineTitle: '月下疑局 竞品调研',
    projectName: '月下疑局 · AI 语音狼人杀',
    fileName: '月下疑局-竞品调研报告.pdf',
    url: './prds/moonlit-competitive-research.pdf',
    fileSize: '530 KB',
    spineColor: '#2c2622',
    coverTint: 'linear-gradient(150deg, #332c27 0%, #191614 100%)',
    heightPx: 242,
    thicknessPx: 48,
    summary: '针对 AI 狼人杀与单人推理社交产品展开竞品调研，梳理同局参与与观战两种场景的核心体验痛点。',
    highlights: [
      '对比同局游玩与观战模式下的用户核心诉求与交互瓶颈',
      '拆解 AI 角色发言同质化、局势信息过载与投票理解门槛问题',
      '输出面向单人开局与复盘场景的差异化产品设计依据',
    ],
    demoUrl: './moonlit-demo/',
    relatedDocId: 'moonlit-prd',
  },
];
