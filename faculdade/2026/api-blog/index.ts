import "dotenv/config";
import express from "express";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "./generated/prisma/client.js";

const adapter = new PrismaMariaDb(process.env["DATABASE_URL"]!);
const prisma = new PrismaClient({ adapter });
const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
 res.send("Hello, World!");
});

app.post("/users", async (req, res) => {
 try {
 const user = await prisma.user.create({
 data: req.body,
 });
 res.json(user);
 } catch (err) {
 res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
 }
});

app.get("/users", async (req, res) => {
 try {
 const users = await prisma.user.findMany();
 res.json(users);
 } catch (err) {
 res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
 }
});

app.put("/users/:id", async (req, res) => {
const { id } = req.params;
 if (isNaN(Number(id))) {
 return res.status(400).json({ error: "Invalid user ID" });
 }
 try {
 const user = await prisma.user.update({
 where: { id: Number(id) },
 data: req.body,
 });
 res.json(user);
 } catch (err) {
 res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
 }
});

app.delete("/users/:id", async (req, res) => {
 const { id } = req.params;
 if (isNaN(Number(id))) {
 return res.status(400).json({ error: "Invalid user ID" });
 }
 try {
    await prisma.user.delete({
 where: { id: Number(id) },
 });
 res.json({ message: "User deleted" });
 } catch (err) {
 res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
 }
});

app.get("/users/:id", async (req, res) => {
 const { id } = req.params;
 if (isNaN(Number(id))) {
 return res.status(400).json({ error: "Invalid user ID" });
 }
 try {
 const user = await prisma.user.findUnique({
 where: { id: Number(id) },
 });
 if (user) {
 res.json(user);
 } else {
 res.status(404).json({ message: "User not found" });
 }
 } catch (err) {
 res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
 }
});


app.listen(PORT, () => {
 console.log(`Server is running on http://localhost:${PORT}`);
});
