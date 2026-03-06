import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

/* REGISTER */

router.post("/register", async (req,res)=>{

  try{

    const {name,email,password} = req.body;

    const exists = await User.findOne({email});

    if(exists){
      return res.status(400).json({message:"User exists"});
    }

    const user = await User.create({
      name,
      email,
      password
    });

    const token = jwt.sign(
      {id:user._id},
      process.env.JWT_SECRET,
      {expiresIn:"7d"}
    );

    res.json({
      token,
      user:{
        id:user._id,
        name:user.name,
        email:user.email
      }
    });

  }catch(err){
    res.status(500).json({message:err.message});
  }

});

/* LOGIN */

router.post("/login", async (req,res)=>{

  try{

    const {email,password} = req.body;

    const user = await User.findOne({email});

    if(!user){
      return res.status(401).json({message:"Invalid credentials"});
    }

    const match = await user.matchPassword(password);

    if(!match){
      return res.status(401).json({message:"Invalid credentials"});
    }

    const token = jwt.sign(
      {id:user._id},
      process.env.JWT_SECRET,
      {expiresIn:"7d"}
    );

    res.json({
      token,
      user:{
        id:user._id,
        name:user.name,
        email:user.email
      }
    });

  }catch(err){
    res.status(500).json({message:err.message});
  }

});

export default router;