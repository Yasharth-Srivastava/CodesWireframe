import React, { useEffect, useState } from 'react'

const Loading = () => {
    const [loadingPost, setLoadingPost] = useState("")

    useEffect(()=>
        {
            const timer = setTimeout(()=> {
                setLoadingPost('Post Loading Right Now')
            }, 5000)

            return () => {
                setLoadingPost('')
                clearInterval(timer)}
        },
        []
    )
  return (
    <div>
        {loadingPost}
    </div>
  )
}

export default Loading