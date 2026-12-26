export const ANSWERS = {
  internship: '在厦门修蓁慧进科技有限公司，我承接团队评审后的需求，重新设计数字人直播的评论过滤和问答调度。在 OmniStream，我负责商品管理、知识库和智能对话迭代，参与联调、回归与 5 个内测版本的交付。',
  digital: '先看评论是否有效、是否重复、对应的商品是否还在讲。对仍需回答的问题设置优先级，安排问答插入和讲解恢复的时机，也要考虑模型回复慢、评论积压和无人提问。',
  feedback: '合作客户在平台提交建议并点赞，运营也会汇总反馈。团队在评审时结合热度、共性和当期价值决定处理范围。我把确认的需求拆成首版必要步骤和后续优化项，并考虑技术可行性和成本。',
  challenge: '在 NovelAI 中，我把批准修改和正式定稿分开。批准只改变工作草稿，提交后才更新正式章节。这样作者能先比较差异和恢复旧稿，代价是多一次确认，因此需要清晰标明当前版本。',
  quality: '把规则是否执行、内容是否正确和用户是否接受分开看。OmniStream 灰度测试中，口播稿事实性幻觉率从 17% 降至 6%。NovelAI 测试集中，跨章设定冲突率从 21% 降至 8%，另有 12 位作者参与内测。',
  ownership: 'NovelAI、TravelAI 是个人项目，我独立完成产品设计和原型验证。直播电商实习属于团队项目，团队评审需求，我负责具体产品方案、交互规则和协作交付。',
  cost: 'NovelAI 按章提取上下文、复用细纲和审稿意见，达到自动修订上限时交给作者处理。通过用量仪表盘跟踪模型调用与消耗，测试中单章节 Token 消耗约降低 28%。',
  travel: '修改日程或预算后，地图路线与导出长图使用同一版行程。地图服务不可用时保留文字路线。10 位用户参与可用性测试，行程修改后内容不一致的问题约减少 30%。',
  moonlit: '月下疑局的方案区分玩家与 AI 同局和导演观战，重点设计角色发言、视角限制、投票与赛后复盘。网页提供离线前端演示，完整的语音与推理设计见 PRD。',
  education: '集美大学数据科学与大数据技术专业，2027 届本科。获 2026 年全国大学生数学建模竞赛省一等奖、第十一届数学统计建模比赛省级二等奖。担任过建模队长和方言智能体课题负责人，使用 Python、SQL 做数据分析，掌握 Java。',
  psychology: '我梳理来访者、咨询师和管理员三方的预约确认、咨询进度和报告查看流程，并区分敏感报告的访问权限。',
  direction: '我喜欢把用户描述的问题转成可以体验的原型。AI 应用尤其需要判断何时交给模型处理，何时该由用户确认，例如运营核对商品卖点、作者决定是否定稿。',
  advantage: '我会用 XMind 梳理业务流程，写 PRD 和验收用例，结合 Codex、Claude Code 制作交互原型。熟悉 Python、SQL、Java 和 LangGraph，能与研发讨论 API、SSE 及 WebSocket，参与联调与回归。',
  workflow: '我先明确用户场景和首版目标，比较备选方案，再画出流程，把交互状态、异常分支和验收用例写进 PRD。比如编辑行程后，要验证导出图和地图是否使用同一份行程。',
  media: '做校园记者时，我独立撰稿并在官方公众号发表文章。我也会基础视频剪辑，平时把素材整理成个人素材库，方便制作图文和视频。',
  default: '这里是本地问答，没有对应的预设答案。可以试试“数字人直播”“客户反馈”“PRD”“建模比赛”或“成本”，也可以用下方联系方式直接联系我。',
};

export const QUICK_PROMPTS = [
  {label:'实习负责什么',prompt:'你在实习中独立负责什么？',key:'internship'},
  {label:'数字人直播',prompt:'数字人何时回答评论？',key:'digital'},
  {label:'客户反馈',prompt:'如何处理客户反馈？',key:'feedback'},
  {label:'AI 效果评估',prompt:'你如何评估 AI 效果？',key:'quality'},
  {label:'产品决策',prompt:'NovelAI 中最关键的产品决策是什么？',key:'challenge'},
  {label:'控制成本',prompt:'你如何控制模型调用成本？',key:'cost'},
  {label:'行程调整',prompt:'TravelAI 如何支持用户调整旅行计划？',key:'travel'},
  {label:'月下疑局',prompt:'月下疑局怎么设计？',key:'moonlit'},
  {label:'教育与技术背景',prompt:'你的教育背景和技术实践有哪些？',key:'education'},
  {label:'为什么做产品',prompt:'为什么选择 AI 产品经理方向？',key:'direction'},
] as const;

export function answerFor(question: string) {
  const q = question.trim().toLowerCase();
  const quick = QUICK_PROMPTS.find(item=>item.prompt.toLowerCase() === q || item.label.toLowerCase() === q);
  if (quick) return ANSWERS[quick.key];
  if (/教育|学校|集美|专业|学历|竞赛|建模|科研|大创|奖学金|cet|数据分析/.test(q)) return ANSWERS.education;
  if (/客户|反馈|优先级|需求评审|点赞/.test(q)) return ANSWERS.feedback;
  if (/数字人|评论|插播/.test(q)) return ANSWERS.digital;
  if (/剪辑|视频|素材|记者/.test(q)) return ANSWERS.media;
  if (/prd|文档|工作流/.test(q)) return ANSWERS.workflow;
  if (/成本|token|费用|重试/.test(q)) return ANSWERS.cost;
  if (/评估|评测|质量|效果|准确|幻觉|验证/.test(q)) return ANSWERS.quality;
  if (/实习|omnistream|直播|公司|修蓁/.test(q)) return ANSWERS.internship;
  if (/travel|旅行|行程|地图|预算/.test(q)) return ANSWERS.travel;
  if (/月下|狼人杀|moomhit|moonlit|竞品调研|观战/.test(q)) return ANSWERS.moonlit;
  if (/心理|咨询|诊断/.test(q)) return ANSWERS.psychology;
  if (/一个人|独立|主导|开源|负责范围/.test(q)) return ANSWERS.ownership;
  if (/挑战|novel|小说|决策|协作|草稿/.test(q)) return ANSWERS.challenge;
  if (/优势|不同|同届|技术|python|langgraph|sql|java|前端|sse|websocket/.test(q)) return ANSWERS.advantage;
  if (/为什么|方向|产品经理|求职/.test(q)) return ANSWERS.direction;
  return ANSWERS.default;
}
