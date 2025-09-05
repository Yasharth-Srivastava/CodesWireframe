import { useState , useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Posts from './components/Posts/Posts'
import { PostsProvider } from './context/PostsContext'
import Page from './components/Page/Page'
import Footer from './components/Footer/Footer'
import Loading from './components/Loader/Loading'

function App() {
  return (
    <PostsProvider>
      <Page />
      <Footer />
    </PostsProvider>
  )
}

export default App
