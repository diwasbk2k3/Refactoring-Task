import express from "express"
import { UserController } from "../controllers/userController"

const userRouter  = express.Router()
const userController = new UserController

userRouter.get("/", userController.getAllUsers)
userRouter.get("/:id", userController.getSpecificUser)
userRouter.post("/post", userController.postNewUser)
userRouter.delete("/delete/:id", userController.deleteUser)

export default userRouter