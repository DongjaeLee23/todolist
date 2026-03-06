import mongoose, {InferSchemaType, Model, Schema, model, models} from "mongoose";

const taskSchema = new Schema({
    text: {
        type: String,
        required: true
    },
    completed: {
        type: Boolean,
        required: true
    },
})

export const Task: Model<InferSchemaType<typeof taskSchema>> = models.Task ?? model('Task', taskSchema)
