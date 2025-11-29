import { Link } from 'react-router-dom'

function About() {
  return (
    <div>
      <h1>关于</h1>
      <p>这是Coranote应用的关于页面。</p>
      <nav>
        <Link to="/">返回首页</Link> | 
        <Link to="/notes">查看笔记</Link>
      </nav>
    </div>
  )
}

export default About