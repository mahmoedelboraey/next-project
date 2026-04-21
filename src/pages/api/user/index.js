// import dbconnected from "@/pages/lib/mongodb";
// import user from "@/pages/modules/users";

// export default async function handler(req, res) {
//     await dbconnected()

//     if (req.method === "GET") {
//         const users = await user.find()
//         return res.status(200).json(users)
//     }
// }

// import dbconnected from "@/pages/lib/mongodb";
// import User from "@/pages/modules/users";

// export default async function handler(req, res) {
//     await dbconnected()

//     try {
//         // 🟢 GET (يجيب كل users)
//         if (req.method === "GET") {
//             const users = await User.find()
//             return res.status(200).json(users)
//         }

//         // 🔵 POST (يضيف user جديد)
//         if (req.method === "POST") {
//             const { firstName, lastName } = req.body

//             // validation بسيط
//             if (!firstName || !lastName) {
//                 return res.status(400).json({ message: "Missing data" })
//             }

//             const newUser = await User.create({
//                 firstName,
//                 lastName
//             })

//             return res.status(201).json(newUser)
//         }

//         // لو method تاني
//         return res.status(405).json({ message: "Method not allowed" })

//     } catch (error) {
//         return res.status(500).json({ error: error.message })
//     }
// }



import dbconnected from "@/pages/lib/mongodb";
import User from "@/pages/models/users";
// import User from "@/pages/models/Users";
export default async function handler(req, res) {
  await dbconnected();

  try {
    if (req.method === "GET") {
      const users = await User.find();
      return res.status(200).json(users);
    }

    if (req.method === "POST") {
      const { firstName, lastName } = req.body;

      if (!firstName || !lastName) {
        return res.status(400).json({ message: "Missing data" });
      }

      const newUser = await User.create({ firstName, lastName });

      return res.status(201).json(newUser);
    }

    return res.status(405).json({ message: "Method not allowed" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}