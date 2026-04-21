import dbconnected from "@/pages/lib/mongodb";
import Product from "@/pages/models/Product";

export default async function handler(req, res) {
  await dbconnected();

  try {
    
    if (req.method === "GET") {
      const products = await Product.find().sort({ createdAt: -1 });

      const totalPrice = products.reduce((sum, p) => sum + p.price, 0);

      return res.status(200).json({
        products,
        count: products.length,
        totalPrice: parseFloat(totalPrice.toFixed(2)),
      });
    }

  
    if (req.method === "POST") {
      const { title, description, price, category, stock, thumbnail } =
        req.body;

      if (!title || price === undefined) {
        return res
          .status(400)
          .json({ message: "title and price are required" });
      }

      const newProduct = await Product.create({
        title,
        description,
        price,
        category,
        stock,
        thumbnail,
      });

      return res.status(201).json(newProduct);
    }

    return res.status(405).json({ message: "Method not allowed" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}