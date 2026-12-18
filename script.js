// Get the form elements
const noteForm = document.getElementById("noteForm");
const noteDate = document.getElementById("noteDate");
const subject = document.getElementById("subject");
const topic = document.getElementById("topic");
const learning = document.getElementById("learning");
const difficulties = document.getElementById("difficulties");
const practice = document.getElementById("practice");
const notesContainer = document.getElementById("notesContainer");

// Set today's date automatically
noteDate.value = new Date().toISOString().split("T")[0];

// Load previously saved notes
let notes = JSON.parse(localStorage.getItem("learningNotes")) || [];

// Display saved notes
function displayNotes() {

    notesContainer.innerHTML = "";

    notes.forEach(function(note, index) {

        const noteCard = document.createElement("div");
        noteCard.className = "note-card";

        noteCard.innerHTML = `
            <h3>${note.topic}</h3>
            <p><strong>Date:</strong> ${note.date}</p>
            <p><strong>Subject:</strong> ${note.subject}</p>
            <p><strong>What I learned:</strong> ${note.learning}</p>
            <p><strong>Difficulties:</strong> ${note.difficulties || "None recorded"}</p>
            <p><strong>Next practice:</strong> ${note.practice || "Not specified"}</p>
        `;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Note";

        deleteButton.addEventListener("click", function() {
            deleteNote(index);
        });

        noteCard.appendChild(deleteButton);
        notesContainer.appendChild(noteCard);
    });
}

// Save a new note
noteForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const newNote = {
        date: noteDate.value,
        subject: subject.value,
        topic: topic.value,
        learning: learning.value,
        difficulties: difficulties.value,
        practice: practice.value
    };

    notes.push(newNote);

    localStorage.setItem("learningNotes", JSON.stringify(notes));

    displayNotes();

    noteForm.reset();

    noteDate.value = new Date().toISOString().split("T")[0];

    alert("Your learning note has been saved! 🎉");
});

// Delete a note
function deleteNote(index) {

    if (confirm("Are you sure you want to delete this note?")) {

        notes.splice(index, 1);

        localStorage.setItem("learningNotes", JSON.stringify(notes));

        displayNotes();
    }
}

// Display notes when the website opens
displayNotes();