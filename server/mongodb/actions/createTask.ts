import connectDB from "@server/index";
import { Task } from "@server/models/Task"

interface TaskData {
    text: string;
    completed: boolean;
}

// interface CreateTaskResponse {
//     data: TaskData & {id_: string}
// }

const createTask = async ({text, completed}: TaskData) => {
    try{
        await connectDB();
        const newTask = new Task({text, completed});
        await newTask.save();
        return newTask;
    } catch (e) {
        console.error(`Error encountered while saving ticket: ${e}`)
    }
}
export default createTask;

