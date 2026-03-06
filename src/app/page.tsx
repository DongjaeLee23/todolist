'use client'
import Note from "../components/Note";
import NoteList from "../components/NoteList";
import { type NoteData } from "../components/Note";
import { useState, useEffect } from "react";

export default function Home() {
  const [noteData, setData] = useState<NoteData[]>([]);
  const [filter, setFilter] = useState('all');
  const [showInputField, setShowInputField] = useState(false);
  const [newNoteText, setNewNoteText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const visibleNotes = noteData.filter((note) => {
    const matchesFilter = 
      filter === "all" ? true :
      filter === 'complete' ? note.completed : !note.completed;
    const matchesSearch = note.text.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  })

  useEffect(() => {
    async function fetchTasks() {
      const res = await fetch("api/task");
      const data = await res.json();
      setData(data)
    }
    fetchTasks();
  }, [])

  // function getData(text:string) {
  //   return {_id: crypto.randomUUID(),text:text, completed:false}
  // }
  async function createTaskOnServer(text: string) {
    try {
      const res = await fetch("/api/task", {
        method:"POST",
        body: JSON.stringify({text}),
      })
      if (!res.ok) throw new Error("Failed to create task");

      const newTask = await res.json();
      return newTask;
    } catch (e) {
      console.error(`Error creating task ${e}`)
      return null;
    }
  }
  async function deleteTaskOnServer(id:string) {
    try {
      const res = await fetch("/api/task", {
        method:"DELETE",
        body: JSON.stringify({ id }),
      })
      if (!res.ok) return false;
      return true
    } catch (e) {
      console.error(`Error creating task ${e}`)
      return false;
    }
  }
  async function editTaskOnServer(id:string, newString:string) {
    try {
      const res = await fetch("/api/task", {
        method:"PATCH",
        body: JSON.stringify({id, text: newString})
      })
      return res.ok
    } catch (e) {
      console.error(`Error editing task: ${e}`);
      return false;
    }
  }
  async function handleDelete(id:string) {
    const success = await deleteTaskOnServer(id);
    if (success) {
      setData(prev =>
        prev.filter(note => note._id != id)
      );
    } else {
      console.error("Failed to delete task on server");
    }
  }
  async function handleEdit(id:string, newText:string, completed?:boolean) {
    const success = await editTaskOnServer(id, newText);
    if (success) {
      setData(prev =>
        prev.map(note =>
          note._id == id ? {...note,
            text: newText !== undefined ? newText : note.text, 
            completed: completed !== undefined ? completed : note.completed
          } : note
        )
      )
    } else {
      console.error("Failed to edit task on server")
    }
  }
  async function handleApply() {
    if (newNoteText.trim() == "") return;
    const newNote = await createTaskOnServer(newNoteText);
    setData(prev => [...prev, newNote]);
    setNewNoteText("");
    setShowInputField(prev => !prev)
  }
  function toggleInputField() {
    setNewNoteText('')
    setShowInputField(prev => !prev)
  }
  return (
    <div>
      <div id="title" className="bg-blue-100 font-bold text-6xl text-center p-20">TODO APP</div>
      <div id="nav-panel" className="flex justify-center gap-4 p-4">
        <input 
          type="text" 
          className="border" 
          placeholder="Search note..."
          onChange={(e) => setSearchQuery(e.target.value)}
          />
        <select
          value={filter}
          className="border"
          onChange={(e) => setFilter(e.target.value)}
          >
          <option value="all">All</option>
          <option value="complete">Complete</option>
          <option value="incomplete">Incomplete</option>
        </select>
        <button onClick={() => toggleInputField()} className="border leading-5 rounded-md px-2 cursor-pointer"> new task </button>
      </div>

      <NoteList 
        Notes={visibleNotes}
        onDelete={handleDelete}
        onEdit={handleEdit}></NoteList>

      {showInputField && (
        <div className="flex justify-center mt-4 py-3" >
          <div className="border py-3 px-5 h-50 flex flex-col">
            <input type="text" 
            className="border px-2 py-1" 
            placeholder="New note..." 
            value={newNoteText} 
            onChange={(e) => setNewNoteText(e.target.value)}
            onKeyDown={ async (e) => {
              if (e.key === 'Enter') {
                await handleApply()
              } else if (e.key === 'Escape') {
                toggleInputField()
              }
              }}
              
            autoFocus
            />
            <div className="flex justify-between mt-auto">
              {/* one way of calling function on click */}
              <button onClick={toggleInputField} className="border rounded-md p-2 cursor-pointer"> cancel </button>
              <button 
                className="border rounded-md p-2 cursor-pointer"
                onClick={handleApply}
                > apply </button>
            </div>
          </div>
        </div>
      )}
    
    </div>
  );
}
