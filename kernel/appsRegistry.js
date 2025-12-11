import notes from "../apps/notes/index.js";
const installedApps = new Map([
    ['notes' ,{
        id: 'notes',
        name: 'Notes',
        icon: 'apps/notes/assets/icons/notes.png',
        entry: 'apps/notes/index.js', // optional, for dynamic loading
        width: 200, height: 200
    }],
     ['calculator' ,{
        id: 'calculator',
        name: 'Calculator',
        icon: 'apps/calculator/assets/icons/notes.png',
        entry: 'apps/calculator/index.js', // optional, for dynamic loading
        width: 300, height: 200
    }],
     ['browser' ,{
        id: 'browser',
        name: 'Browser',
        icon: 'apps/Browser/assets/icons/notes.png',
        entry: 'apps/Browser/index.js', // optional, for dynamic loading
        width: 300, height: 300
    }],
     ['fileExplorer' ,{
        id: 'fileExplorer',
        name: 'File Explorer',
        icon: 'apps/fileExplorer/assets/icons/notes.png',
        entry: 'apps/fileExplorer/index.js', // optional, for dynamic loading
        width: 500, height: 300
    }]
],
    
);
export default installedApps;