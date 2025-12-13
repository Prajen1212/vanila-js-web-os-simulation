import notes from "../apps/notes/index.js";
const installedApps = new Map([
    ['notes' ,{
        id: 'notes',
        name: 'Notes',
        icon: 'apps/notes/assets/icons/appicon.png',
        entry: 'apps/notes/index.js', // optional, for dynamic loading
        width: 500, height: 200
    }],
     ['calculator' ,{
        id: 'calculator',
        name: 'Calculator',
        icon: 'apps/calculator/assets/icons/appicon.png',
        entry: 'apps/calculator/index.js', // optional, for dynamic loading
        width: 300, height: 400
    }],
     ['browser' ,{
        id: 'browser',
        name: 'Browser',
        icon: 'apps/browser/assets/icons/appicon.png',
        entry: 'apps/Browser/index.js', // optional, for dynamic loading
        width: 500, height: 300
    }],
     ['fileExplorer' ,{
        id: 'fileExplorer',
        name: 'File Explorer',
        icon: 'apps/fileExplorer/assets/icons/appicon.png',
        entry: 'apps/fileExplorer/index.js', // optional, for dynamic loading
        width: 500, height: 300
    }],
     ['setting' ,{
        id: 'setting',
        name: 'Settings',
        icon: 'apps/setting/assets/icons/appicon.png',
        entry: 'apps/setting/index.js', // optional, for dynamic loading
        width: 600, height: 300
    }],
     ['about' ,{
        id: 'about',
        name: 'About',
        icon: 'apps/about/assets/icons/jiraya.png',
        entry: 'apps/about/index.js', // optional, for dynamic loading
        width: 500, height: 300
    }]
],
    
);
export default installedApps;