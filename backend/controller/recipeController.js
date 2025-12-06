const Recipes=require("../models/recipeModel")
const multer  = require('multer')

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, './public/images')
    },
    filename: function (req, file, cb) {
      const filename = Date.now() + '-' + file.originalname
      cb(null, filename)
    }
  })
  
  const upload = multer({ storage: storage })

const getRecipes=async(req,res)=>{
    try {
        const recipes=await Recipes.find().populate('createdBy', 'email')
        return res.status(200).json(recipes)
    } catch (error) {
        console.error("Get recipes error:", error)
        return res.status(500).json({message:"Internal server error"})
    }
}

const getRecipe=async(req,res)=>{
    try {
        const recipe=await Recipes.findById(req.params.id).populate('createdBy', 'email')
        if (!recipe) {
            return res.status(404).json({message:"Recipe not found"})
        }
        res.status(200).json(recipe)
    } catch (error) {
        console.error("Get recipe error:", error)
        if (error.name === 'CastError') {
            return res.status(400).json({message:"Invalid recipe ID"})
        }
        return res.status(500).json({message:"Internal server error"})
    }
}

const addRecipe=async(req,res)=>{
    try {
        const {title,ingredients,instructions,time}=req.body 

        if(!title || !ingredients || !instructions) {
            return res.status(400).json({message:"Required fields can't be empty"})
        }

        // Validate ingredients is an array
        let parsedIngredients = ingredients;
        if (typeof ingredients === 'string') {
            try {
                parsedIngredients = JSON.parse(ingredients);
            } catch (e) {
                return res.status(400).json({message:"Ingredients must be a valid array"})
            }
        }

        const recipeData = {
            title,
            ingredients: parsedIngredients,
            instructions,
            time,
            createdBy: req.user.id
        }

        // Add cover image if uploaded
        if (req.file) {
            recipeData.coverImage = req.file.filename
        }

        const newRecipe=await Recipes.create(recipeData)
        return res.status(201).json(newRecipe)
    } catch (error) {
        console.error("Add recipe error:", error)
        if (error.name === 'ValidationError') {
            return res.status(400).json({message:"Validation error", details: error.message})
        }
        return res.status(500).json({message:"Internal server error"})
    }
}

const editRecipe=async(req,res)=>{
    try {
        const {title,ingredients,instructions,time}=req.body 
        
        // Check if recipe exists
        let recipe=await Recipes.findById(req.params.id)
        if(!recipe) {
            return res.status(404).json({message:"Recipe not found"})
        }

        // Check if user is authorized to edit this recipe
        if (recipe.createdBy.toString() !== req.user.id) {
            return res.status(403).json({message:"Not authorized to edit this recipe"})
        }

        // Prepare update data
        const updateData = {}
        
        if (title) updateData.title = title
        if (instructions) updateData.instructions = instructions
        if (time) updateData.time = time
        
        // Handle ingredients
        if (ingredients) {
            let parsedIngredients = ingredients;
            if (typeof ingredients === 'string') {
                try {
                    parsedIngredients = JSON.parse(ingredients);
                } catch (e) {
                    return res.status(400).json({message:"Ingredients must be a valid array"})
                }
            }
            updateData.ingredients = parsedIngredients
        }

        // Handle cover image
        if (req.file) {
            updateData.coverImage = req.file.filename
        }

        const updatedRecipe = await Recipes.findByIdAndUpdate(
            req.params.id, 
            updateData, 
            { new: true, runValidators: true }
        )
        
        res.status(200).json(updatedRecipe)
    } catch(err) {
        console.error("Edit recipe error:", err)
        if (err.name === 'CastError') {
            return res.status(400).json({message:"Invalid recipe ID"})
        }
        if (err.name === 'ValidationError') {
            return res.status(400).json({message:"Validation error", details: err.message})
        }
        return res.status(500).json({message:"Internal server error"})
    }
}

const deleteRecipe=async(req,res)=>{
    try {
        // Check if recipe exists
        const recipe = await Recipes.findById(req.params.id)
        if (!recipe) {
            return res.status(404).json({message:"Recipe not found"})
        }

        // Check if user is authorized to delete this recipe
        if (recipe.createdBy.toString() !== req.user.id) {
            return res.status(403).json({message:"Not authorized to delete this recipe"})
        }

        await Recipes.deleteOne({_id:req.params.id})
        res.status(200).json({message:"Recipe deleted successfully"})
    } catch(err) {
        console.error("Delete recipe error:", err)
        if (err.name === 'CastError') {
            return res.status(400).json({message:"Invalid recipe ID"})
        }
        return res.status(500).json({message:"Internal server error"})
    }
}

module.exports={getRecipes,getRecipe,addRecipe,editRecipe,deleteRecipe,upload}