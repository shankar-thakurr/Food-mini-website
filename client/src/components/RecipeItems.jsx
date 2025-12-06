import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BsStopwatchFill } from "react-icons/bs";
import { FaHeart } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import axios from 'axios';

export default function RecipeItems({ recipes }) {
    const [allRecipes, setAllRecipes] = useState(recipes || [])
    let favItems = JSON.parse(localStorage.getItem("fav")) ?? []
    const navigate = useNavigate()

    const onDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/recipe/${id}`)
            setAllRecipes(recipes => recipes.filter(recipe => recipe._id !== id))
            let filterItem = favItems.filter(recipe => recipe._id !== id)
            localStorage.setItem("fav", JSON.stringify(filterItem))
        } catch (error) {
            console.error("Error deleting recipe:", error)
        }
    }

    const favRecipe = (item) => {
        let filterItem = favItems.filter(recipe => recipe._id !== item._id)
        favItems = favItems.filter(recipe => recipe._id === item._id).length === 0 ? [...favItems, item] : filterItem
        localStorage.setItem("fav", JSON.stringify(favItems))
    }

    return (
        <>
            <div className='card-container'>
                {
                    allRecipes?.map((item, index) => {
                        // Skip rendering if item is null or undefined
                        if (!item) return null;
                        
                        return (
                            <div key={item._id || index} className='card' onDoubleClick={() => navigate(`/recipe/${item._id}`)}>
                                <img 
                                    src={`http://localhost:5000/images/${item.coverImage}`} 
                                    width="120px" 
                                    height="100px" 
                                    alt={item.title || "Recipe image"}
                                    onError={(e) => {
                                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2NjYyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiPkltYWdlIE5vdCBGb3VuZDwvdGV4dD48L3N2Zz4='
                                    }}
                                ></img>
                                <div className='card-body'>
                                    <div className='title'>{item.title || "Untitled Recipe"}</div>
                                    <div className='icons'>
                                        <div className='timer'><BsStopwatchFill />{item.time || "N/A"}</div>
                                        <FaHeart 
                                            onClick={() => favRecipe(item)}
                                            style={{ color: (favItems.some(res => res._id === item._id)) ? "red" : "" }} 
                                        />
                                        <div className='action'>
                                            <Link to={`/edit/${item._id}`} className="editIcon"><FaEdit /></Link>
                                            <MdDelete onClick={() => onDelete(item._id)} className='deleteIcon' />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </>
    )
}