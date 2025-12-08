export default class notes{
    constructor (){
        this.name = 'Browser';
        this.url = "prajenrajshakya.com.np";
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
         this.notes.forEach((element, index) => {
            let note = document.createElement("div");
            note.setAttribute('id',"note_"+index);
            let message = document.createElement('p');
            message.innerHTML = element;
            let deleteBtn = document.createElement('div');
            deleteBtn.setAttribute('note_index',index);
            deleteBtn.innerHTML = "X";
            deleteBtn.addEventListener('click',(e)=>{
                let note_index = e.target.getAttribute('note_index');
                console.log(note_index);
                this.notes.splice(index,1);
                this.rebuild();
                
            });
            note.appendChild(message);
            note.appendChild(deleteBtn);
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