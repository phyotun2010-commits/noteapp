let newnote = document.querySelector('.newnote');
let appContainer = document.querySelector('.app');

// let notes = [];

getNotes().forEach((note) => {
    const noteEl = creatnote(note.id,note.content);
    appContainer.insertBefore(noteEl,newnote);
});


function deleteNote(id,element){
    notes = getNotes().filter((note)=> note.id!=id)
    console.log("Deleted that note!");
    appContainer.removeChild(element)
    console.log(notes);
    saveNotes(notes)
    
}

function updateNote(id,content){
    notes = getNotes()
    console.log(content);
    // console.log(notes);
    const target = notes.filter((note)=> note.id==id)[0];
    target.content = content;
    console.log(notes);
    saveNotes(notes)
    
}


function creatnote(id,content) {
    let element = document.createElement('textarea');
    element.classList.add('note');
    element.placeholder="Empty Note ... ";
    element.value=content;
    element.addEventListener('dblclick',()=>{
        let warning = confirm("Are you sure delete this note?")
        if (warning) {
            deleteNote(id,element)
        }
    });
    element.addEventListener('input',()=>{
        updateNote(id,element.value)
    })

    return element;
}


function pLUS() {
    //id content
    let notes = []
    console.log("Plus Click");

    const noteObj = {
        id : Math.floor(Math.random() * 1000),
        content : ""
    }

    notes.push(noteObj)

    let noteEl = creatnote(noteObj.id,noteObj.content)
    appContainer.insertBefore(noteEl,newnote)
    console.log(notes);
    saveNotes(notes)
    
    
}

function saveNotes(notes) {
    localStorage.setItem("note-app",JSON.stringify(notes));
}

function getNotes() {
    return JSON.parse(localStorage.getItem('note-app') || "[]");
}

newnote.addEventListener('click',pLUS)