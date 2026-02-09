import mongoose from "mongoose";

mongoose.connect("mongodb+srv://gokulsasikumar12345:Gokul@123@cluster1.xtyqvne.mongodb.net/mydb");

const Expense = mongoose.models.Expense || mongoose.model("Expense", {
  title: String,
  amount: Number,
  date: String
});

export default async function handler(req, res) {

  if (req.method === "POST") {
    const data = new Expense(req.body);
    await data.save();
    res.status(200).json({ message: "Saved" });
  }

  if (req.method === "GET") {
    const data = await Expense.find();
    res.json(data);
  }

  if (req.method === "DELETE") {
    await Expense.findByIdAndDelete(req.query.id);
    res.json({ message: "Deleted" });
  }
}
