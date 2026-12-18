import bcrypt from "bcrypt";
import User from "../models/user-model.js";
import jwt from "jsonwebtoken";

export const loginService = (req, res) => {
  const { username, password } = req.body;
  User.find({ username: username })
    .then((user) => {
      if (user.length > 0) {
        bcrypt.compare(password, user[0].password, (err, result) => {
          if (err) {
            return res.status(500).json({ message: err.message });
          }

          if (result) {
            const info = {
              id: user[0].id,
              username: user[0].username,
            };

            const token = jwt.sign(info, process.env.JWT_SECRET, {
              expiresIn: "1h",
            });

            res.json({
              success: true,
              message: "User succesfully loged!",
              token,
              user: info,
            });
          } else {
            res
              .status(401)
              .json({ message: "Invalid username or password" });
          }
        });
      } else {
        res.status(401).json({ message: "Invalid username or password" });
      }
    })
    .catch((err) => {
      console.error(err.message);
      res.status(500).json({ message: "Server issues!" });
    });
};

export const registerService = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: "Username and password are required",
    });
  }

  bcrypt.hash(password, 10, (err, hash) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }

    User.create({ username, password: hash })
      .then((user) => {
        res.status(201).json({
          success: true,
          message: "User registered successfully!",
          user: { id: user.id, username: user.username },
        });
      })
      .catch((err) => {
        if (err.code === 11000) {
          return res.status(409).json({ message: "Username already taken" });
        }
        if (err.name === "ValidationError") {
          return res.status(400).json({ message: err.message });
        }
        console.error(err.message);
        res.status(500).json({ message: "Server issues!" });
      });
  });
};
