import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type { Request, Response } from "express";

import User from "../models/users.js";

export const user_login = async (req: Request, res: Response) => {
    try {
        const {email, password} = req.body;

        const user = (await User.findOne({email}))!;
        if(!user) {
            return res.status(404).json("User not found");
        }

        if(password && user.password) {
            const match = await bcrypt.compare(password, user.password);
            if(!match) {
                return res.status(401).json("Password incorrect");
            }
        }

        const token: string = await jwt.sign(
            {userId: user._id}, 
            process.env.JWT_SECRET!,
            {expiresIn: '7d'}
        );

        res.status(200).json({
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }, token
        })
    }
    catch (err) {
        return res.status(500).json("Server Error");
    }
}

export const user_register = async (req: Request, res: Response) => {
    try {
        const {name, email, password} = req.body;

        const user = await User.findOne({email});
        if(user) {
            return res.status(400).json("User already exists");
        }

        const salt: string = await bcrypt.genSalt(10);
        const encrypted_password = await bcrypt.hash(password, salt);

        const new_user = await User.create({
            name: name,
            email: email,
            password: encrypted_password
        });

        const token: string = jwt.sign(
            {userId: new_user._id},
            process.env.JWT_SECRET!,
            {expiresIn: '7d'}
        )

        return res.status(200).json({
            user: {
                id: new_user._id,
                name: new_user.name,
                email: new_user.email
            }, token
        })

    }
    catch (err) {
        return res.status(500).json("Server Error");
    }
}