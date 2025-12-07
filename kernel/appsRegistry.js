import notes from "../apps/notes/index.js";
const installedApps = new Map([
    ['notes' ,{
        id: 'notes',
        name: 'Notes',
        icon: 'apps/notes/assets/icons/notes.png',
        entry: 'apps/notes/index.js', // optional, for dynamic loading
        width: 300, height: 400
    }]]
);
export default installedApps;