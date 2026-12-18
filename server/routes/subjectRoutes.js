const router = require("express").Router();
const { protect } = require("../middleware/auth");
const { createSubject, getSubjects, updateSubject, deleteSubject } = require("../controllers/subjectController");
router.use(protect);
router.route("/").post(createSubject).get(getSubjects);
router.route("/:id").patch(updateSubject).delete(deleteSubject);
module.exports = router;
