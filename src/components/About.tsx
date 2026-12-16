import { campusExperience } from '../data/profile';
import { education } from '../data/repos';

const [school] = education;

function About() {
  return (
    <details id="about">
      <summary>
        <span className="case-title">关于我</span>
        <span className="profile-school">{school.school} · {school.major} · {school.degree}</span>
        <span className="profile-toggle" aria-hidden="true" />
      </summary>
      <div className="profile-detail">
        <p>我用流程图梳理需求，把方案做成可以上手试的原型，再和研发一起检查接口和异常情况。熟悉 Python、SQL 和 LangGraph，了解 SSE 和 WebSocket。</p>
        <h3>教育与在校经历 · {school.period}</h3>
        <p>{school.description}</p>
        {campusExperience.map(item => (
          <div key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.role}　{item.detail}</p>
          </div>
        ))}
      </div>
    </details>
  );
}

export default About;
