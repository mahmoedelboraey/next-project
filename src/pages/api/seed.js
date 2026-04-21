import dbconnected from "@/pages/lib/mongodb";
import Product from "@/pages/models/Product";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  await dbconnected();
  try {
    const response = await fetch("https://dummyjson.com/products?limit=30");
    const data = await response.json();
    await Product.deleteMany({});
    const products = data.products.map((p) => ({
      title: p.title,
      description: p.description,
      price: p.price,
      category: p.category,
      stock: p.stock,
      thumbnail: p.thumbnail,
    }));
    await Product.insertMany(products);
    return res.status(200).json({
      message: `✅ ${products.length} products seeded successfully!`,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}