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

  function getData(text:string) {
    return {id: crypto.randomUUID(),text:text, completed:false}
  }
  function handleDelete(id:string) {
    setData(prev =>
      prev.filter(note => note.id != id)
    )
  }
  function handleEdit(id:string, newText?:string, completed?:boolean) {
    setData(prev =>
      prev.map(note =>
        note.id == id ? {...note,
          text: newText !== undefined ? newText : note.text, 
          completed: completed !== undefined ? completed : note.completed
        } : note
      )
    )
  }
  function handleApply() {
    if (newNoteText.trim() == "") return;
    const newNote = getData(newNoteText);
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
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleApply()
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
                // other way of callling function for click
                onClick={() => {handleApply()}}
                > apply </button>
            </div>
          </div>
        </div>
      )}
    
    </div>
  );
}
