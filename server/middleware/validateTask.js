function validateTask(req, res, next) {
  const { title } = req.body;
  if (
    req.method === "POST" &&
    (typeof title !== "string" || !title.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: "Title is required and must be a non-empty string",
    });
  }
  if (
    title !== undefined &&
    (typeof title !== "string" || !title.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: "Title must be a non-empty string",
    });
  }
  if (typeof title === "string" && title.length > 200) {
    return res.status(400).json({
      success: false,
      message: "Title must not exceed 200 characters",
    });
  }
  next();
}
module.exports = validateTask;