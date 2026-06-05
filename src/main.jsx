import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import PostsList from './PostsList.jsx'
import PostsListExtended from './PostsListExtended.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <PostsList />
      <PostsListExtended />
  </StrictMode>,
)
