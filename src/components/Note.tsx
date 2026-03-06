import { useState, useEffect } from "react";
export type NoteData = {
    _id: string;
    text: string;
    completed: boolean;
}
type NoteProps = {
    note: NoteData
    onDelete: (id: string) => void
    onEdit: (id: string, newText: string, completed?: boolean) => void
}
export default function Note({
  note,
  onDelete,
  onEdit
}: NoteProps) {
    const [editToggle, setEditToggle] = useState(false)
    const [tempText, setTempText] = useState(note.text)

    const handleToggle = () => {
        onEdit(note._id, note.text, !note.completed); 
    };
    const handleEdit = () => {
        setTempText(note.text)
        setEditToggle(true)
    }
    const handleSave = () => {
        onEdit(note._id, tempText, note.completed)
        setEditToggle(false)
    }
    const handleDelete = () => {
        setTempText(note.text)
        setEditToggle(false)
    }
    return (
        <div className="flex justify-start gap-2 p-2 border-t border-t-indigo-500 first:border-t-0">
            <input 
                type="checkbox"
                checked={note.completed}
                onChange={handleToggle}/>
            {!editToggle && (
                <div className="flex gap-2 w-full">
                    <div 
                        onClick={handleToggle}
                        /* allows the note to grow or shrink as needed */
                        className={`flex flex-1 break-all cursor-pointer
                        ${note.completed ? 'line-through text-gray-400 italic' : 'text-gray-900'}`}>
                        {note.text}
                    </div>
                    <div id="note-actions" className="flex justify-end gap-2">
                        <button
                            className="cursor-pointer"
                            onClick={() => handleEdit()}>
                            edit 
                        </button>
                        <button 
                            className="cursor-pointer"
                            onClick={() => onDelete(note._id)}> 
                            delete
                        </button>
                    </div>
                </div>
            )}

            {editToggle && (
                <div className="flex gap-2 w-full">
                    <input 
                        className="flex flex-1 break-all outline-none" 
                        value={tempText}
                        onChange={(e) => setTempText(e.target.value)}
                        autoFocus
                    />
                    <div id="note-actions" className="flex justify-end gap-2">
                        <button
                            className="cursor-pointer"
                            onClick={() => handleSave()}> 
                            ✅ 
                        </button>
                        <button 
                            className="cursor-pointer"
                            onClick={() => handleDelete()}> 
                            ❌
                        </button>
                    </div>
                </div>
            
            )}
        </div>
    );
}