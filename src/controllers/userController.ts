import { Request, Response } from "express"
import users from "../models/userModel"

export class UserController {
    getAllUsers = (req: Request, res: Response) => {
        res.status(200).send({
            message: "All Users",
            result: users,
            success: true
        })
    }

    getSpecificUser = (req: Request, res: Response) => {
        const user = users.filter((user) => {
            return user.id == req.params.id
        })
        res.status(200).send({
            message: "User found",
            result: user,
            success: true
        })
    }

    postNewUser = (req: Request, res: Response) => {
        const existingUser = users.find((user) => {
            return user.id == req.body.id
        })
        if (existingUser) {
            return res.status(400).send({
                message: "User already exists",
                success: false
            })
        }
        const newUser = {
            id: req.body.id,
            username: req.body.username,
            email: req.body.email,
            name: req.body.name,
            age: req.body.age || null
        }
        users.push(newUser)
        res.status(200).send({
            message: "User Added",
            result: newUser,
            success: false
        })
    }

    deleteUser = (req: Request, res: Response)=>{
        const user = users.find((user)=>{
            return user.id == req.params.id
        })
        if(!user){
            return res.status(400).send({
                message: "User Not found",
                success: false
            })
        }
        const userIndex = users.findIndex((user)=>{
            return user.id == req.params.id
        })
        users.splice(userIndex, 1) // remove 1 items starting from userIndex  ....>>> const arr = [1,2,3,4,5]; arr.splice(1, 2); // remove 2 items starting from index 1   
        res.status(200).send({
            message: "User deleted successfully",
            success: true,
            userIndex: userIndex,
        })

    }
}