const mongoose = require("mongoose");
const Task = require("../models/Task");
async function getDashboardStats(req, res) {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const [totalTasks, statusStats, priorityStats, subjectStats, weeklyProgress] = await Promise.all([
      Task.countDocuments({ user: userId }),
      Task.aggregate([
        { $match: { user: userId } },
        { $group: { _id: "$status", count: { $sum: 1 } } }
      ]),
      Task.aggregate([
        { $match: { user: userId } },
        { $group: { _id: "$priority", count: { $sum: 1 } } }
      ]),
      Task.aggregate([
        { $match: { user: userId, subject: { $ne: null } } },
        { $group: { _id: "$subject", total: { $sum: 1 }, completed: { $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] } }, pending: { $sum: { $cond: [{ $eq: ["$status", "pending"] }, 1, 0] } } } },
        { $lookup: { from: "subjects", localField: "_id", foreignField: "_id", as: "subjectDetails" } },
        { $unwind: { path: "$subjectDetails", preserveNullAndEmptyArrays: true } },
        { $project: { _id: 0, subject: "$subjectDetails.name", color: "$subjectDetails.color", total: 1, completed: 1, pending: 1, completionRate: { $multiply: [{ $divide: ["$completed", "$total"] }, 100] } } },
        { $sort: { total: -1 } }
      ]),
      Task.aggregate([
        { $match: { user: userId, updatedAt: { $gte: sevenDaysAgo }, status: "completed" } },
        { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$updatedAt" } }, completed: { $sum: 1 } } },
        { $sort: { _id: 1 } }
      ])
    ]);
    const byStatus = { pending: 0, "in-progress": 0, completed: 0 };
    const byPriority = { low: 0, medium: 0, high: 0 };
    statusStats.forEach(item => { byStatus[item._id] = item.count; });
    priorityStats.forEach(item => { byPriority[item._id] = item.count; });
    return res.status(200).json({
      success: true,
      data: {
        totalTasks,
        byStatus,
        byPriority,
        subjectBreakdown: subjectStats,
        weeklyProgress
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch dashboard statistics", error: error.message });
  }
}
module.exports = { getDashboardStats };
