import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export default function EditRecipe() {
    const [recipeData, setRecipeData] = useState({})
    const navigate = useNavigate()
    const { id } = useParams()

    useEffect(() => {
        const getData = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/recipe/${id}`)
                let res = response.data
                setRecipeData({
                    title: res.title,
                    ingredients: res.ingredients.join(", "),
                    instructions: res.instructions,
                    time: res.time
                })
            } catch (error) {
                console.error("Error fetching recipe:", error)
            }
        }
        getData()
    }, [id])

    const onHandleChange = (e) => {
        let val = (e.target.name === "ingredients") ? e.target.value : (e.target.name === "file") ? e.target.files[0] : e.target.value
        setRecipeData(pre => ({ ...pre, [e.target.name]: val }))
    }
    
    const onHandleSubmit = async (e) => {
        e.preventDefault()
        console.log(recipeData)
        
        // Create FormData for file upload
        const formData = new FormData()
        formData.append('title', recipeData.title)
        formData.append('time', recipeData.time)
        formData.append('ingredients', JSON.stringify(recipeData.ingredients.split(",").map(item => item.trim())))
        formData.append('instructions', recipeData.instructions)
        if (recipeData.file) {
            formData.append('file', recipeData.file)
        }
        
        try {
            await axios.put(`http://localhost:5000/recipe/${id}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'authorization': 'bearer ' + localStorage.getItem("token")
                }
            })
            navigate("/") // Changed from "/myRecipe" to "/"
        } catch (error) {
            console.error("Error updating recipe:", error)
            if (error.response) {
                console.error("Error data:", error.response.data)
            }
        }
    }
    
    return (
        <>
            <div className='container'>
                <form className='form' onSubmit={onHandleSubmit}>
                    <div className='form-control'>
                        <label>Title</label>
                        <input type="text" className='input' name="title" onChange={onHandleChange} value={recipeData.title || ''} required></input>
                    </div>
                    <div className='form-control'>
                        <label>Time</label>
                        <input type="text" className='input' name="time" onChange={onHandleChange} value={recipeData.time || ''}></input>
                    </div>
                    <div className='form-control'>
                        <label>Ingredients (comma separated)</label>
                        <textarea type="text" className='input-textarea' name="ingredients" rows="5" onChange={onHandleChange} value={recipeData.ingredients || ''} required></textarea>
                    </div>
                    <div className='form-control'>
                        <label>Instructions</label>
                        <textarea type="text" className='input-textarea' name="instructions" rows="5" onChange={onHandleChange} value={recipeData.instructions || ''} required></textarea>
                    </div>
                    <div className='form-control'>
                        <label>Recipe Image</label>
                        <input type="file" className='input' name="file" onChange={onHandleChange}></input>
                    </div>
                    <button type="submit">Edit Recipe</button>
                </form>
            </div>
        </>
    )
}