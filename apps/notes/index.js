export default class notes{
    constructor (){
        this.name = 'Notes';
        this.notes = [];
    }
    content(){
        let container = document.createElement('div');
        container.setAttribute('id','notesBody');
        let form = document.createElement('form');
        container.appendChild(form);
        let textarea = document.createElement('textarea');
        textarea.setAttribute('id','notesTextarea');
        form.appendChild(textarea);
        let button = document.createElement('button');
        button.innerHTML = "Add Note"
        button.setAttribute('type','submit');
        form.appendChild(button);

        form.addEventListener('submit',(e)=>{
            e.preventDefault();
            e.stopPropagation();
            console.log('gotsth');
            this.addNote(textarea.value);
        })
        return container;

    }
    addNote(message){
        this.notes.push( message);
        this.rebuild();
    }
    rebuild(){
         let container = document.getElementById('notesBody');
         container.innerHTML= '';
         this.notes.forEach(element => {
            let note = document.createElement("div");
            note.innerHTML = element;
            container.appendChild(note);
         });
        let form = document.createElement('form');
        container.appendChild(form);
        let textarea = document.createElement('textarea');
        textarea.setAttribute('id','notesTextarea');
        form.appendChild(textarea);
        let button = document.createElement('button');
        button.innerHTML = "Add Note"
        button.setAttribute('type','submit');
        form.appendChild(button);

        form.addEventListener('submit',(e)=>{
            e.preventDefault();
            e.stopPropagation();
            console.log('gotsth');
            this.addNote(textarea.value);
        })
    }
}