import { Link } from 'react-router-dom'

function Notes() {
  return (
    <div>
      <h1>笔记</h1>
      <p>这里将显示您的所有笔记。</p>
      <nav>
        <Link to="/">返回首页</Link> | 
        <Link to="/about">关于我们</Link>
      </nav>
    </div>
  )
}

export default Notes