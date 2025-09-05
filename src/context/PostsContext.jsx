import { createContext, useEffect, useState, useReducer } from "react";

export const PostsContext = createContext()

export const PostsProvider = ({children}) => {

    const initialState = {
        posts:[],
        currentPage:1
    }

    const postSize = 6


    const reducer = (state,action)=>{
        if (action.type==="ADD"){
            return{
                ...state,
                posts:action.payload 
            } 
        }
        if (action.type==="REMOVE"){
            return {
                ...state,
                posts: state.posts.filter((post)=>post.id!==action.payload.id)
            }
        }
        if (action.type==="Page_Change"){
            return{
                ...state,
                currentPage: action.payload
            }
        }
        return state
    }
    useEffect(()=> {
       const fetchPost = async () =>{
            try{
                const response = await fetch("https://jsonplaceholder.typicode.com/posts")
                const allPosts = await response.json()
                dispatch({
                    type:"ADD",
                    payload:allPosts
                })
                console.log(allPosts)
            }
            catch(error){
                console.log("Error Posts", error)
            }  
        }
        fetchPost()
    }, [])

    const [state, dispatch] = useReducer(reducer,initialState)
    

    return (
        <PostsContext.Provider value={{state, dispatch, postSize}}>
            {children}
        </PostsContext.Provider>
    )
}