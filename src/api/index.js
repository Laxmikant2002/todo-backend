import express from "express";

import emojis from "./emojis.js";
import auth from "./auth.js";
import tasks from "./tasks.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    message: "API - 👋🌎🌍🌏",
  });
});

router.use("/emojis", emojis);
router.use("/auth", auth);
router.use("/tasks", tasks);

export default router;
