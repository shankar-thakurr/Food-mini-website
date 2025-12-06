import React from 'react'
import profileImg from '../assets/profile.png'

export default function RecipeDetails({ recipe }) {
    if (!recipe) {
        return <div>Loading...</div>
    }

    return (
        <>
            <div className='outer-container'>
                <div className='profile'>
                    <img src={profileImg} width="50px" height="50px" alt="Profile"></img>
                    <h5>{recipe.createdBy?.email || 'Unknown user'}</h5>
                </div>
                <h3 className='title'>{recipe.title}</h3>
                <img src={`http://localhost:5000/images/${recipe.coverImage}`} width="220px" height="200px" alt={recipe.title}></img>
                <div className='recipe-details'>
                    <div className='ingredients'><h4>Ingredients</h4><ul>{recipe.ingredients.map((item, index) => (<li key={index}>{item}</li>))}</ul></div>
                    <div className='instructions'><h4>Instructions</h4><span>{recipe.instructions}</span></div>
                </div>
            </div>
        </>
    )
}