import { NextResponse, NextRequest } from 'next/server';
import connectDB from "@server/index";
import {Task} from "@server/models/Task";
import createTask from '@server/actions/createTask';
import deleteTask from '@server/actions/deleteTask';
import updateTask from '@server/actions/updateTask';
import mongoose from "mongoose";

export async function GET() {
    await connectDB();
    const body = await Task.find({});
    return NextResponse.json(body);
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const newTask = await createTask({text: body.text, completed: false});
        return NextResponse.json(newTask);
    } catch (e) {
        console.error(`Failed to create Task: ${e}`);
        return NextResponse.json({error: "Failed to create task"}, {status: 500});
    }

}

export async function DELETE(req: NextRequest) {
    try {
        const {id} = await req.json();
        const success = await deleteTask(id);
        return NextResponse.json({success});
    } catch (e) {
        console.error(`Failed to delete task: ${e}`);
        return NextResponse.json({error: "Failed to create task"}, {status: 500});
    }
}

export async function PATCH(req: NextRequest) {
    try {
        const {id, text} = await req.json();
        const success = await updateTask(id, text)
        return NextResponse.json({success})
    } catch (e) {
        console.error(`Failed to edit task: ${e}`);
        return NextResponse.json({error: "Failed to create task"}, {status: 500})
    }
}