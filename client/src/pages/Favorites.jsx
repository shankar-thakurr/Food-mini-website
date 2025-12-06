import React, { useState, useEffect } from 'react'
import RecipeItems from '../components/RecipeItems'

export default function Favorites() {
    const [favoriteRecipes, setFavoriteRecipes] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    
    useEffect(() => {
        // Load favorite recipes from localStorage
        const loadFavorites = () => {
            try {
                const favItems = JSON.parse(localStorage.getItem("fav")) || []
                setFavoriteRecipes(favItems)
            } catch (err) {
                setError("Failed to load favorite recipes")
                console.error("Error parsing favorite recipes:", err)
            } finally {
                setLoading(false)
            }
        }
        
        loadFavorites()
        
        // Listen for changes to favorites in localStorage
        const handleStorageChange = (e) => {
            if (e.key === "fav") {
                try {
                    const favItems = JSON.parse(localStorage.getItem("fav")) || []
                    setFavoriteRecipes(favItems)
                } catch (err) {
                    setError("Failed to load favorite recipes")
                    console.error("Error parsing favorite recipes:", err)
                }
            }
        }
        
        window.addEventListener('storage', handleStorageChange)
        
        // Cleanup listener
        return () => {
            window.removeEventListener('storage', handleStorageChange)
        }
    }, [])

    if (loading) {
        return <div className='favorites-page'><h2>Loading...</h2></div>
    }

    if (error) {
        return <div className='favorites-page'><h2>Error</h2><p>{error}</p></div>
    }

    return (
        <div className='favorites-page'>
            <h2>Your Favorite Recipes</h2>
            {favoriteRecipes.length > 0 ? (
                <RecipeItems recipes={favoriteRecipes} />
            ) : (
                <p>You haven't favorited any recipes yet.</p>
            )}
        </div>
    )
}