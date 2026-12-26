import {useState} from 'react';
import SendIcon from '@mui/icons-material/Send';
import {answerFor,QUICK_PROMPTS} from '../data/productChat';

export default function AiChat(){
  const [question,ask]=useState<string>(QUICK_PROMPTS[0].prompt);
  const [input,setInput]=useState('');
  return <section id="ai-chat" className="wrap qa" aria-labelledby="chat-heading">
    <div className="section-row"><h2 id="chat-heading" className="section-title">和AI聊聊</h2>
      <span>基于简历的本地预设问答</span>
    </div>
    <div className="qa-body">
      <div className="sample-options" role="group" aria-label="常见问题">
        {QUICK_PROMPTS.map(item=><button key={item.key} type="button" aria-pressed={question===item.prompt}
          onClick={()=>{ask(item.prompt);setInput('')}}>{item.label}</button>)}
      </div>
      <div>
        <div className="qa-answer" aria-live="polite">
          <h3>{question}</h3><p>{answerFor(question)}</p>
        </div>
        <form onSubmit={event=>{event.preventDefault();if(input.trim()){ask(input.trim());setInput('')}}}>
          <input aria-label="输入项目问题" value={input} onChange={e=>setInput(e.target.value)} placeholder="输入问题或关键词，如 PRD、数据分析" maxLength={180}/>
          <button type="submit" aria-label="发送问题" disabled={!input.trim()}><SendIcon fontSize="small"/></button>
        </form>
      </div>
    </div>
  </section>
}
