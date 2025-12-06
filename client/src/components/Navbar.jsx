import React, { useState } from 'react'
import Modal from './Modal'
import InputForm from './InputForm'
import { NavLink, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const [isOpen,setIsOpen]=useState(false)
  let token=localStorage.getItem("token")
  const [isLogin,setIsLogin]=useState(token ? false : true)
  let user=JSON.parse(localStorage.getItem("user"))
  const navigate = useNavigate()

  const checkLogin=()=>{
    if(token){
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      setIsLogin(true)
    }
    else{
      setIsOpen(true)
    }
  }

  const goToMyRecipes = () => {
    if (token) {
      // For now, redirect to home page since we don't have a dedicated My Recipes page
      navigate("/")
    } else {
      setIsOpen(true)
    }
  }

  const goToFavorites = () => {
    if (token) {
      navigate("/favRecipe")
    } else {
      setIsOpen(true)
    }
  }

  return (
    <>
        <header>
            <h2>Food Blog</h2>
            <ul>
                <li><NavLink to="/" end>Home</NavLink></li>
                <li onClick={goToMyRecipes}><NavLink to="/">My Recipe</NavLink></li>
                <li>
                  <NavLink 
                    to="/favRecipe" 
                    onClick={(e) => {
                      e.preventDefault()
                      goToFavorites()
                    }}
                  >
                    Favourites
                  </NavLink>
                </li>
                <li onClick={checkLogin}>
                  <p className='login'>
                    { (isLogin)? "Login": "Logout" }
                    {user?.email ? `(${user?.email})` : ""}
                  </p>
                </li>
            </ul>
        </header>
       { (isOpen) && <Modal onClose={()=>setIsOpen(false)}><InputForm setIsOpen={()=>setIsOpen(false)}/></Modal>}
    </>
  )
}