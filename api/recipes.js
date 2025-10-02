
// Using the standard Vercel/Node.js API Route structure
export default async function handler(req, res) {
  // Vercel/Node.js automatically includes the native 'fetch'
  const fetch = global.fetch; 
  

  const ingredients = req.query.ingredients || "tomato";
  
  // Access environment variable stored on Vercel
  const apiKey = process.env.SPOON_KEY; 

  if (!apiKey) {
    return res.status(500).json({ error: "Spoonacular API Key is not configured." });
  }

  try {
    const response = await fetch(
      `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredients}&number=6&apiKey=${apiKey}`
    );
    const data = await response.json();

    // Vercel API Routes use 'res.status().json()' to return data
    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch recipes" });
  }
}