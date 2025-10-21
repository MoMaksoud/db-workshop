"use client";

import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function Home() {

  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");

  async function fetchNotes() {
    const { data, error } = await supabase
      .from("whatever")
      .select("*")
      .order("created_at", { ascending: false});
    if (error) {
      console.error(error);
    } else {
      console.log(data);
      setNotes(data);
    }
    return;
  };

  useEffect(
    () => {
      fetchNotes();
    },
    []
  );


  async function handleAddNote(e) {
    e.preventDefault();

    console.log("adding note")

    if (newNote.trim() === "") return;

    const { data, error } = await supabase
      .from("whatever")
      .insert(
        [
          {
            contents: newNote
          }
        ]
      )
      .select();

    console.log("adding note")

    if (error) {
      console.error(error);
    } else {
      setNotes(
        [ data[0], ...notes ]
      );
      setNewNote("");
    }

  }

  return (
    <div>

        <h1> Notes </h1>

        <form onSubmit={handleAddNote}>
          <input
            type="text"
            placeholder="Add text for new note here"
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
          />
          <button type="submit">
            Add note
          </button>
        </form>

        <div>
          {
            notes.map(
              (note) => (
                <div key={note.id}>
                  <p>{note.contents}</p>
                </div>
              )
            )
          }
        </div>

    </div>
  );
}
