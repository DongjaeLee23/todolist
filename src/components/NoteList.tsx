'use client'
import Note, {type NoteData} from "./Note"
type NoteListProps = {
    Notes: NoteData[]
    onDelete: (id: string) => void
    onEdit: (id: string, newText?: string, completed?: boolean) => void
}


export default function NoteList({Notes, onDelete, onEdit}: NoteListProps) {
    if (!Notes || Notes.length == 0) {
        return <div className="flex justify-center"> No Notes Currently </div>
    }
    return (
    <div className="flex justify-center">
        <div className="w-full max-w-[500px] flex flex-col justify-start">
            {
                Notes.map((note, i) => (
                    <Note key = {i} note = {note} onDelete={onDelete} onEdit={onEdit} />
                ))
            }
        </div>
    </div>
    )
}