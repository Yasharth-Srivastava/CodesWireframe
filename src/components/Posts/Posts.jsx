import React, { useContext, useEffect, useState } from 'react'
import { PostsContext } from '../../context/PostsContext'
import './Posts.css'
import Loading from '../Loader/Loading'
import Footer from '../Footer/Footer'

const Posts = () => {

    // const [loadingPost, setLoadingPost] = useState("")
    
    // useEffect(()=>
    //     {
    //         const timer = setTimeout(()=> {
    //             setLoadingPost('Post Loading Right Now')
    //         }, 5000)

    //         return () => clearInterval(timer)
    //     },
    //     []
    // )

    const {state, dispatch, postSize} = useContext(PostsContext)
   
    const startPage = (state.currentPage-1)*postSize
    const Six_Post = state.posts.slice(startPage,startPage+postSize)

    const handleCancelPost = (post) => {
        dispatch({
            type:"REMOVE",
            payload:post
        })
    }

  return (
    <div className='posts-container'>
        {/* {(loadingPost) ? */

            Six_Post.map((post) => (
                <div key={post.id} className='single-post-container'>
                    <button onClick={()=>handleCancelPost(post)} className='cancel-btn'>X</button>
                    <h1 className='post-title'>Title - {post.title.length>30?post.title.slice(0,30)+"...":post.title}</h1>
                    <p className='post-body'>Body - {post.body.length>70?post.body.slice(0,70)+ "...":post.body}</p>
                </div>
                
            ))
        }
        {/* <footer className='footer'>
            {totalPage.map((pageNo) => (
                <div className='page-list'>
                    <span className='page-no'>{pageNo}</span>
                </div>
            ))}
        </footer> */}
    </div>
  )
}

export default Posts