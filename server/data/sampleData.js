//created the student object
const student={
    id:1,
    name:"charan",
    email:"charan07@gmail.com",
    enrolledSubjects:["Javascript","react","Nodejs"],
    createdAt:new Date()
}
// created the tasks with three objects
const tasks=[
    {
        id:1,
        title:"complete day1 submission",
        subject:"Javascript",
        status:"pending",
        priority:"high",
        dueDate:"2026-12-01"
    },
    {
        id:2,
        title:"complete day2 submission",
        subject:"react",
        status:"in-progress",
        priority:"medium",
        dueDate:"2026-12-04"
    },
    {
        id:3,
        title:"complete day3 submission",
        subject:"Nodejs",
        status:"completed",
        priority:"low",
        dueDate:"2026-12-05"
    }
];
// Freeze student object
Object.freeze(student);

// Freeze each task and the tasks array
tasks.forEach(task => Object.freeze(task));
Object.freeze(tasks);
//used filter to filter the tasks which matches the status in the function
function getTasksByStatus(tasks,status){
    return tasks.filter(task=>task.status===status);
}
//used template literals to format the student data
function getStudentSummary(student,tasks){
            return `Student: ${student.name} (${student.email})
        Enrolled in: ${student.enrolledSubjects.join(",")}
        Total tasks: ${tasks.length} | Pending: ${getTasksByStatus(tasks,"pending").length} | Completed: ${getTasksByStatus(tasks,"completed").length} | In-Progress: ${getTasksByStatus(tasks,"in-progress").length}`
}
function getOverdueTasks(tasks){
    const d=new Date();
    return tasks.filter(task=>{
        const dueDate=new Date(task.dueDate);
        return dueDate<d;
    })
}
console.log(getTasksByStatus(tasks, "pending"));
console.log(getStudentSummary(student, tasks));
console.log(getOverdueTasks(tasks));
module.exports = {student,tasks,getTasksByStatus,getStudentSummary,getOverdueTasks};