import { ObjectId } from "mongoose"
import connectDB from "@server/index";
import { Task } from "@server/models/Task";

const updateTask = async (taskId: ObjectId, newText: String) => {
    try {
        await connectDB();
        const result = Task.findByIdAndUpdate(taskId, {text: newText}).exec();
        if (!result) {
            console.error(`Wasn't able to find task with id ${taskId}`);
            return false;
        }
        return true;
    } catch (e) {
        console.error(`Could not delete ticket from DB: ${e}`)
        return false;
    }
};

export default updateTask;