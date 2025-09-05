import React, { useContext } from "react";
import { PostsContext } from "../../context/PostsContext";
import './Footer.css'

const Footer = () => {
    const totalPage = [1,2,3,4,5,6,7] 
    const {state, dispatch} = useContext(PostsContext)

    const handleClick = (pageNo)=> {
        dispatch({
            type:"Page_Change",
            payload: pageNo
        })
    }

  return (
    <footer className="footer">
      {totalPage.map((pageNo) => (
        <div className="page-list">
          <button className="page-no" onClick={()=>handleClick(pageNo)}>{pageNo}</button>
        </div>
      ))}
    </footer>
  );
};

export default Footer;
