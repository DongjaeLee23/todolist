import connectDB from "@server/index";
import { Task } from "@server/models/Task";

const deleteTask = async (taskID: string) => {
    try {
        await connectDB();
        await Task.findByIdAndDelete(taskID);
        return true;
    } catch (e) {
        console.error(`Could not delete ticket from DB: ${e}`)
        return false;
    }
}

export default deleteTask;