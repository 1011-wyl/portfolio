import {useState} from 'react';
import GraphicEqIcon from '@mui/icons-material/GraphicEq';
import InsightsIcon from '@mui/icons-material/Insights';
import { internshipCompany } from '../data/profile';

const examples = [
  ['有效提问','这款耳机支持双设备连接吗？','排入问答，在讲解间隙回复后接续话术。'],
  ['重复评论','同一位观众连续发送了两次相同的问题。','保留一次回复，避免连续打断商品讲解。'],
  ['已过期','已切换到新商品，上一件商品的问题还在排队。','跳过失效问题，继续讲解当前商品。'],
];

function CommentSample() {
  const [choice, choose] = useState(0);
  return <div className="comment-demo">
    <div className="sample-label">评论处理示例</div>
    <div className="sample-options" role="group" aria-label="评论类型">
      {examples.map(([title],i) => <button type="button" key={title} aria-pressed={choice === i} onClick={()=>choose(i)}>{title}</button>)}
    </div>
    <div aria-live="polite" className="sample-result">
      <p>{examples[choice][1]}</p><strong>{examples[choice][2]}</strong>
    </div>
  </div>;
}

export default function Timeline() {
  return <section className="wrap internship" id="timeline" aria-labelledby="intern-title">
    <div className="section-row">
      <h2 className="section-title" id="intern-title">实习经历</h2>
      <div className="employment"><span>{internshipCompany}</span><span>AI 产品实习生</span><time>2026.07 – 2026.12</time></div>
    </div>
    <div className="case-grid">
      <article className="work-case" id="case-digital">
        <h3><GraphicEqIcon />AI 数字人直播</h3>
        <p>我重新设计评论筛选与播报规则，让数字人能回应观众，也能接着讲完商品。</p>
        <CommentSample />
        <details>
          <summary>查看需求取舍与播报规则</summary>
          <h4>客户的建议如何进入评审？</h4>
          <p>合作客户在建议平台提交想法、互相点赞，运营另行记录客户反馈。团队参考热度和反馈表，讨论哪些问题值得当期解决。</p>
          <h4>我如何划定首版范围？</h4>
          <p>接到评审确定的需求后，我区分客户定制要求和共性问题，梳理接收评论、筛选、回复、恢复讲解的必要步骤，再结合技术可行性和成本区分必做项与后续优化项。</p>
          <h4>什么时候该让数字人开口？</h4>
          <p>我为评论设定有效时限和回复优先级，设计讲解与问答的切换方式，并考虑评论积压、模型响应慢、长时间无人提问时如何接续原有话术。</p>
        </details>
      </article>
      <article className="work-case review-case" id="case-omnistream">
        <h3><InsightsIcon />OmniStream · AI 直播复盘</h3>
        <p>同款商品的不同规格容易混用卖点。我负责商品管理、知识库和智能对话迭代，让运营能逐条核对口播稿的来源。</p>
        <figure className="comparison">
          <figcaption className="sample-label">口播稿事实性幻觉率 · 灰度测试</figcaption>
          <div>优化前<i style={{width:'100%'}}/><b>17%</b></div>
          <div>优化后<i style={{width:'35.294%'}}/><b>6%</b></div>
          <p>拦截 28 条无依据内容，避免写入商品知识库。</p>
        </figure>
        <details>
          <summary>查看知识库设计与内测结果</summary>
          <h4>资料更新后，如何避免引用旧卖点？</h4>
          <p>将共用资料与各 SKU 专属卖点分开，定义资料变更、删除时的同步规则。在 120 条直播回放样本中，商品归因错误降至 0 条。</p>
          <h4>谁来决定哪些内容可以入库？</h4>
          <p>在竞品工作台区分本品事实、竞品参考和待核实建议，让运营核对来源后再采纳。灰度测试中，口播稿事实性幻觉率下降 11 个百分点。</p>
          <h4>怎样验证流程确实更短？</h4>
          <p>我与研发、测试梳理了 30 余个业务字段及任务状态。内测中，从准备资料到生成复盘由 11 步精简到 6 步，单场准备时间约缩短 35%。我参与联调与回归，推动 5 个内测版本按期交付。</p>
        </details>
      </article>
    </div>
  </section>;
}
