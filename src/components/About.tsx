import { campusExperience } from '../data/profile';
import { education } from '../data/repos';

const skills = [
  ['用户需求与产品判断','从反馈中区分共性问题与单个客户的定制诉求，结合使用频率、实现难度和成本划定首版范围。'],
  ['产品设计与 PRD','用 XMind 梳理流程与功能结构，结合竞品调研确定范围，把交互状态、异常分支和验收标准写进需求文档。'],
  ['AI 产品与质量控制','在知识库、数字人和长文本创作场景中，结合 RAG、Agent 与提示词设计，明确资料来源、人工确认和失败重试的边界。'],
  ['交互原型与 AI 辅助开发','使用 Codex、Claude Code 和前端技术制作可交互原型。用运行中的页面验证操作顺序、边界条件与异常反馈。'],
  ['数据分析与编程','掌握 Python、SQL、Java，具备统计建模和数据可视化基础。在数学统计建模比赛中担任队长，负责模型构建、分析与结果解释。'],
  ['技术沟通与协作','熟悉 LangGraph，能阅读 API 文档，了解 SSE 与 WebSocket。和研发、测试确认任务状态，跟进接口联调、缺陷走查和回归。'],
  ['用户沟通与内容创作','能与用户沟通、整理反馈。做过校园记者，独立撰稿并在官方公众号发表文章，也会基础视频剪辑，持续整理个人素材库。'],
];

export default function About(){
  const school = education[0];
  return <section className="wrap background-section" id="about" aria-label="个人背景">
    <div>
      <h2 className="section-title">教育与数据实践</h2>
      <h3>{school.school} · {school.major}</h3>
      <p>{school.degree}　{school.period}</p>
      <ul>
        <li>2026 年全国大学生数学建模竞赛 <b>省一等奖</b></li>
        <li>第十一届数学统计建模比赛 <b>省级二等奖</b></li>
      </ul>
      <p>连续 4 年获专业三等奖学金，大学英语四级。</p>
      <details><summary>查看科研与校园经历</summary>
        {campusExperience.map(item=><div key={item.title}><h4>{item.title} · {item.role}</h4><p>{item.detail}</p></div>)}
      </details>
    </div>
    <div>
      <h2 className="section-title">个人优势与专业能力</h2>
      {skills.map(([skill,desc])=><details key={skill}><summary>{skill}</summary><p>{desc}</p></details>)}
    </div>
  </section>;
}
