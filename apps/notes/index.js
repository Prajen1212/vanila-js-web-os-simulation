class note {
    constructor(title, description) {
        this.title = title;
        this.description = description;
    }
}
export default class notes {
    constructor() {
        this.name = 'Notes';
        this.notes = [];
    }
    content() {
        let container = document.createElement('div');
        container.setAttribute('id', 'notesBody');
        let form = document.createElement('form');
        container.appendChild(form);
        let input = document.createElement('input');
        input.required = true;
        input.type = 'text';
        input.id = 'title';
        input.placeholder = 'Title';
        form.appendChild(input);
        let textarea = document.createElement('textarea');
        textarea.setAttribute('id', 'notesTextarea');
        form.appendChild(textarea);
        let button = document.createElement('button');
        button.innerHTML = "Add Note"
        button.setAttribute('type', 'submit');
        form.appendChild(button);

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            e.stopPropagation();
            let newNote = new note(input.value, textarea.value);
            this.notes.push(newNote);
            input.value = textarea.value = '';
            this.rebuild();
        })
        let notesBody = document.createElement("div");
        notesBody.id = "allNotes";
        container.appendChild(notesBody);
        return container;

    }

    rebuild() {
        let notesBody = document.getElementById('allNotes');
        notesBody.innerHTML = '';
        this.notes.forEach((note, index) => {
            let noteBody = document.createElement("div");
            noteBody.setAttribute('id', "note_" + index);
            noteBody.classList.add('noteBody');
            let title = document.createElement('h1');
            title.innerHTML = note.title;
            let message = document.createElement('p');
            message.innerHTML = note.description;
            let deleteBtn = document.createElement('div');
            deleteBtn.classList.add('delete');
            // deleteBtn.innerHTML= 'x';
            deleteBtn.setAttribute('note_index', index);
            deleteBtn.classList.add('w-3','h-3','bg-red-500','rounded-full','hover:bg-red-400')

            deleteBtn.addEventListener('click', (e) => {
                let note_index = e.target.getAttribute('note_index');
                console.log(note_index);
                this.notes.splice(index, 1);
                console.log(this.notes);
                this.rebuild();
            });
            noteBody.appendChild(title);
            noteBody.appendChild(message);
            noteBody.appendChild(deleteBtn);
            notesBody.appendChild(noteBody);

            
        });

       
    }
}