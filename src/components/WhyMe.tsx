import { useState } from 'react';
import { productCases } from '../data/profile';
import { productDocuments } from '../data/documents';

const steps = ['明确问题', '划定首版', '写进 PRD', '按场景验收'];
const examples = [
  ['作者想试试 AI 改稿，又担心旧正文被覆盖。','先保证作者能比较、拒绝和撤回建议。','区分批准、写入草稿和提交正式版，标明各自更新哪些内容。','批准修改后检查正式章节是否保持原样，再提交并核对后续章节提示。'],
  ['用户临时换掉一个景点，地图、预算和分享图可能各不相同。','先让用户能够修改日程和预算，再核对和导出同一版行程。','写明哪些修改需要确认，如何撤销，以及地图加载失败时如何展示。','修改预算并替换景点，关闭地图后导出，检查金额、日程和文字路线。']
];

export default function Workflow() {
  const [index,select] = useState(0);
  return <section className="wrap workflow" id="workflow" aria-labelledby="workflow-title">
    <div className="section-row">
      <h2 className="section-title" id="workflow-title">我的 PRD 工作流</h2>
      <div className="sample-options" role="group" aria-label="工作流示例">
        {productCases.map((item,i)=><button key={item.id} onClick={()=>select(i)} aria-pressed={index===i}>{item.name.split(' · ')[0]}</button>)}
      </div>
    </div>
    <ol aria-live="polite">{steps.map((step,i)=><li key={step}><h3>{step}</h3><p>{examples[index][i]}</p></li>)}</ol>
    <a className="inline-link" href={productDocuments[index].url} target="_blank" rel="noreferrer">阅读 {productDocuments[index].title} ↗</a>
  </section>;
}
