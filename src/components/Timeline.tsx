import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { Fragment } from 'react';
import { productCases } from '../data/profile';

function Timeline() {
  return (
    <section id="timeline" aria-labelledby="cases-title">
      <h2 id="cases-title">实习与产品案例</h2>
      <div className="case-list">
        {productCases.map(item => (
          <details key={item.id} id={`case-${item.id}`} className="case">
            <summary>
              <span className="case-metric">
                <strong>{item.metric.value}</strong>
                {item.metric.label}
              </span>
              <span className="case-copy">
                <span className="case-title">{item.name}</span>
                <span className="case-meta">
                  <span>{item.role}</span>
                  <span>{item.period}</span>
                </span>
                <span className="case-insight">{item.summary}</span>
              </span>
              <span className="profile-toggle" aria-hidden="true" />
            </summary>
            <div className="profile-detail">
              <h3>用户遇到的问题</h3>
              <p>{item.problem}</p>
              {item.decisions.map(decision => (
                <Fragment key={decision.title}>
                  <h3>{decision.title}</h3>
                  <p>{decision.detail}</p>
                </Fragment>
              ))}
              <h3>交付与验证</h3>
              <p>{item.delivery}</p>
              {(item.previewUrl || item.sourceUrl) && (
                <div className="case-links">
                  {item.previewUrl && <a href={item.previewUrl} target="_blank" rel="noopener noreferrer">体验交互演示 <OpenInNewIcon fontSize="inherit" /></a>}
                  {item.sourceUrl && <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">查看项目仓库 <OpenInNewIcon fontSize="inherit" /></a>}
                </div>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export default Timeline;
