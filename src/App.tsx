import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Blog from './pages/Blog'
import Home from './pages/Home'
import Post from './pages/Post'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<Post />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}
