import PictureAsPdfOutlinedIcon from '@mui/icons-material/PictureAsPdfOutlined';
import { githubUser } from '../data/repos';
import CanvasBackground from './CanvasBackground';

function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  return (
    <section id="hero" className="intro" aria-labelledby="hero-name">
      <CanvasBackground />
      <div className="wrap">
        <div className="intro-role"><i />2027 届校招 <span /> AI 产品经理</div>
        <h1 id="hero-name">{githubUser.displayName}</h1>
        <p className="intro-school">集美大学　数据科学与大数据技术</p>
        <p className="intro-copy">实习中，我为数字人直播设计问答节奏，<br />帮助运营核对 AI 生成的商品卖点。<br />我也独立设计了小说创作和旅行规划助手。</p>
        <div className="intro-links">
          <a href="#timeline">查看实习案例</a>
          <button onClick={onOpenResume}><PictureAsPdfOutlinedIcon fontSize="small" />预览简历</button>
        </div>
      </div>
    </section>
  );
}
export default Hero;
