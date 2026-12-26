export interface ProductCase {
  id: string;
  name: string;
  period: string;
  role: string;
  summary: string;
  metric: { value: string; label: string };
  problem: string;
  decisions: { title: string; detail: string }[];
  delivery: string;
  previewUrl?: string;
  sourceUrl?: string;
}

export const internshipCompany = '厦门修蓁慧进科技有限公司';

export const productCases: ProductCase[] = [
  {
    id: 'novelai',
    name: 'NovelAI · 长篇小说创作智能体',
    period: '2026.02 - 至今',
    role: '独立产品负责人',
    metric: { value: '8', label: '质量检查维度' },
    summary: '作者先对比 AI 改稿和原文，再决定是否定稿。',
    problem: 'AI 续写时容易遗忘人物设定。作者改动前文后，还要逐章检查后面的情节是否矛盾。',
    decisions: [
      { title: '逐章确认', detail: '作者设定题材和偏好，确认方案与细纲后逐章生成。每章经过审核、修订和定稿后，再更新故事记忆。' },
      { title: '分开草稿与定稿', detail: '我把目录、正文和 AI 助手并排放置。作者批准的修改只写入草稿，提交后才更新正式章节。草稿自动保存，也能恢复历史版本。' },
      { title: '检查前后文', detail: '从 8 个维度检查可读性，再对照人物档案、世界规则和时间线查找跨章冲突。自动修订达到上限时，保留草稿交给作者。' },
      { title: '控制调用成本', detail: '按章组织上下文，复用细纲和审稿意见。用量面板记录模型调用次数和 Token 消耗。' },
    ],
    delivery: '完成产品策划和操作手册。12 位内测作者中，10 位反馈使用 AI 写作的接受度与安全感提高。测试中单章 Token 消耗约降低 28%。',
    previewUrl: './novel-agent-demo/',
    sourceUrl: 'https://github.com/1011-wyl/NovelAI',
  },
  {
    id: 'travelai',
    name: 'TravelAI · 多智能体旅行规划助手',
    period: '2026.03 - 2026.05',
    role: '独立产品负责人',
    metric: { value: '6', label: '行程分区' },
    summary: '修改行程后，地图和导出的长图同步更新。',
    problem: '旅途中临时更换景点，用户需要重新核对日程、路线和预算，还要把更新后的计划分享给同行人。',
    decisions: [
      { title: '分区检查计划', detail: '用户填写城市、日期、交通、住宿和兴趣后即可查看生成进度。结果分为概览、预算、地图、日程、图谱和天气。' },
      { title: '共用一份行程', detail: '用户可以分项修改预算、调整日程，也可以撤销操作或恢复历史计划。地图、行程问答和长图导出都使用当前计划。' },
      { title: '保留文字路线', detail: '地图加载失败时仍显示文字路线，用户可以继续查看行程，也可以重试加载地图。' },
    ],
    delivery: '制定规划、编辑与导出的验收标准。可用性测试中，用户填写行程信息的平均时间约缩短 25%。弱网测试中，功能可用率提升至 95%。',
    previewUrl: './travelai-demo/',
    sourceUrl: 'https://github.com/1011-wyl/TravelAI',
  },
];

export const campusExperience = [
  { title: '校级科研 + 大学生创新创业训练计划', role: '大三 · 项目负责人', detail: '负责方言智能体语义转换系统课题的框架搭建与模块逻辑设计，推进课题申报与研发。' },
  { title: '第十一届数学统计建模大赛', role: '大二 · 团队队长', detail: '统筹团队分工与进度，负责模型构建与数据分析，获得省级二等奖。' },
  { title: '院学生会与校园记者', role: '大一 · 学生会干事 / 校园记者', detail: '参与院级活动策划、统筹与执行，独立撰稿并刊发于官方公众号，积累沟通协调与内容表达经验。' },
];
