import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

// Sample Data
let recipes = [
  {
    id: 1,
    name: "Classic Pancakes",
    cuisine: "American",
    prepTime: "15 mins"
  },
  {
    id: 2,
    name: "Spaghetti Carbonara",
    cuisine: "Italian",
    prepTime: "20 mins"
  },
  {
    id: 3,
    name: "Guacamole",
    cuisine: "Mexican",
    prepTime: "10 mins"
  }
];


// GET all recipes
app.get("/recipes", (req, res) => {
  res.json(recipes);
});


// GET single recipe 
app.get("/recipes/:id", (req, res) => {
  const id = Number(req.params.id);

  const recipe = recipes.find(r => r.id === id);

  if (!recipe) {
    return res.status(404).json({ message: "Recipe not found" });
  }

  res.json(recipe);
});


// POST new recipe
app.post("/recipes", (req, res) => {
  const { name, cuisine, prepTime } = req.body;

  const newRecipe = {
    id: recipes.length + 1,
    name,
    cuisine,
    prepTime
  };

  recipes.push(newRecipe);

  res.status(201).json({
    message: "Recipe added successfully",
    recipe: newRecipe
  });
});


// PUT update recipe
app.put("/recipes/:id", (req, res) => {
  const id = Number(req.params.id);

  const recipe = recipes.find(r => r.id === id);

  if (!recipe) {
    return res.status(404).json({ message: "Recipe not found" });
  }

  const { name, cuisine, prepTime } = req.body;

  if (name) recipe.name = name;
  if (cuisine) recipe.cuisine = cuisine;
  if (prepTime) recipe.prepTime = prepTime;

  res.json({
    message: "Recipe updated successfully",
    recipe
  });
});


// DELETE recipe
app.delete("/recipes/:id", (req, res) => {
  const id = Number(req.params.id);

  const recipe = recipes.find(r => r.id === id);

  if (!recipe) {
    return res.status(404).json({ message: "Recipe not found" });
  }

  recipes = recipes.filter(r => r.id !== id);

  res.json({
    message: "Recipe deleted successfully"
  });
});


// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});