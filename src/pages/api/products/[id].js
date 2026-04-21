import dbconnected from "@/pages/lib/mongodb";
import Product from "@/pages/models/Product";

export default async function handler(req, res) {
  await dbconnected();

  const { id } = req.query;

  try {
    if (req.method === "GET") {
      const product = await Product.findById(id);

      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      return res.status(200).json(product);
    }


    if (req.method === "PUT") {
      const { title, description, price, category, stock, thumbnail } =
        req.body;

      const updated = await Product.findByIdAndUpdate(
        id,
        { title, description, price, category, stock, thumbnail },
        { new: true, runValidators: true }
      );

      if (!updated) {
        return res.status(404).json({ message: "Product not found" });
      }

      return res.status(200).json(updated);
    }

    // DELETE - remove product
    if (req.method === "DELETE") {
      const deleted = await Product.findByIdAndDelete(id);

      if (!deleted) {
        return res.status(404).json({ message: "Product not found" });
      }

      return res.status(200).json({ message: "Product deleted successfully" });
    }

    return res.status(405).json({ message: "Method not allowed" });
  } catch (error) {
    // Handle invalid MongoDB ObjectId
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid product ID" });
    }
    return res.status(500).json({ error: error.message });
  }
}