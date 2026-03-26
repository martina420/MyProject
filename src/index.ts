import "reflect-metadata";
import express from "express";
import { AppDataSource } from "./data-source";
import { User } from "./entity/User";

const app = express();
app.use(express.json());

AppDataSource.initialize().then(async () => {

    console.log("Database connected..............");

    // API: Get all users
    app.get("/users", async (req, res) => {
        const users = await AppDataSource.manager.find(User);
        res.json(users);
    });

    // API: Create user
    app.post("/users", async (req, res) => {
        const user = AppDataSource.manager.create(User, req.body);
        const result = await AppDataSource.manager.save(user);
        res.json(result);
    });

    // API: Update user
    app.put("/users/:id", async (req, res) => {
        const id = Number(req.params.id);
        AppDataSource.manager.update(User,id,req.body);
        const updateUser = await AppDataSource.manager.findOneBy(User, { id });
        res.json(updateUser);
    });

    //  API: Delete user
    app.delete("/users/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const user = await AppDataSource.manager.findOneBy(User, { id });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        await AppDataSource.manager.delete(User, id);
        res.json({ message: "User deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: "Unable to delete user" });
    }
});

    // Start server
    app.listen(3000, () => {
        console.log("Server running on http://localhost:3000");
    });

}).catch(error => console.log(error));
