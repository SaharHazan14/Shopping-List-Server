import { Request, Response } from "express"
import { UserService } from "./user.service.js"
import { UserRepository } from "./user.repository.js"

const service = new UserService(new UserRepository())

class UserController {
    async getCurrentUser(req: Request, res: Response) {
        const userId = req.user.id

        const user = await service.findById(userId)
        res.status(200).json(user)
    }

    async getAllUsers(_req: Request, res: Response) {
        const users = await service.findAllUsers()
        res.status(200).json(users)
    }
}

export const userController = new UserController()