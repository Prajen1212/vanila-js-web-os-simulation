


class file {
    constructor(parent, name, content) {
        this.parent = parent;
        this.name = name;
        this.content = content;
    }
}
class folder {
    constructor(parent, name, content) {
        this.parent = parent;
        this.name = name;
        this.content = [];
    }
}

export default class fileExplorer {
    constructor() {
        this.root = new folder('/', 'root', []);
        this.currentDir = this.root;
        this.creating = false;
    }
    
    content() {
        let container = document.createElement('div');
        container.id = 'fileExplorerBody';
        container.className = 'finder-window';
        
        this.root.content.push(new file(this.root, 'file1', 'Content'));
        this.root.content.push(new folder(this.root, 'Folder1', []));

        // Header with back button and path
        let header = document.createElement('div');
        header.className = 'finder-header';
        
        let backBtn = document.createElement('button');
        backBtn.className = 'back-btn';
        backBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 12L6 8L10 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        backBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.back();
        });
        
        let pathDisplay = document.createElement('div');
        pathDisplay.className = 'path-display';
        pathDisplay.innerHTML = this.currentDir.name;
        
        header.appendChild(backBtn);
        header.appendChild(pathDisplay);
        container.appendChild(header);

        // Main content area
        let innerBody = document.createElement('div');
        innerBody.id = "innerBodyFileExplorer";
        innerBody.className = "finder-content";
        
        this.root.content.forEach((item) => {
            let icon = document.createElement('div');
            icon.className = 'finder-item';
            
            let iconSvg = document.createElement('div');
            iconSvg.className = 'item-icon';
            if (item instanceof folder) {
                iconSvg.innerHTML = `<svg width="48" height="48" viewBox="0 0 48 48" fill="none"><path d="M6 12C6 9.79086 7.79086 8 10 8H18L22 12H38C40.2091 12 42 13.7909 42 16V36C42 38.2091 40.2091 40 38 40H10C7.79086 40 6 38.2091 6 36V12Z" fill="#5CAFEB"/><path d="M6 12C6 9.79086 7.79086 8 10 8H18L22 12H38C40.2091 12 42 13.7909 42 16V18H6V12Z" fill="#4A9DD6"/></svg>`;
            } else {
                iconSvg.innerHTML = `<svg width="48" height="48" viewBox="0 0 48 48" fill="none"><path d="M10 6C8.89543 6 8 6.89543 8 8V40C8 41.1046 8.89543 42 10 42H38C39.1046 42 40 41.1046 40 40V16L28 6H10Z" fill="white" stroke="#CCC" stroke-width="2"/><path d="M28 6V14C28 15.1046 28.8954 16 30 16H40L28 6Z" fill="#E5E5E5"/><path d="M14 24H34M14 30H34M14 36H26" stroke="#999" stroke-width="2" stroke-linecap="round"/></svg>`;
            }
            
            let itemName = document.createElement('div');
            itemName.className = 'item-name';
            itemName.textContent = item.name;
            
            icon.appendChild(iconSvg);
            icon.appendChild(itemName);
            innerBody.appendChild(icon);
            
            icon.addEventListener('dblclick', (e) => {
                e.stopPropagation();
                if (item instanceof file) {
                    console.log(item.content);
                    console.log(this.root);
                } else if (item instanceof folder) {
                    console.log('am a folder');
                    this.currentDir = item;
                    this.rebuild();
                }
            });
            
            icon.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                document.querySelectorAll('.finder-item').forEach(i => i.classList.remove('selected'));
                icon.classList.add('selected');
            });
        });
        
        // Context menu
        let fileExplorerMenu = document.createElement('div');
        fileExplorerMenu.id = 'fileExplorerMenu';
        fileExplorerMenu.className = 'context-menu hidden';

        let fileExplorerMenuCreateFile = document.createElement('div');
        fileExplorerMenuCreateFile.className = 'context-menu-item';
        fileExplorerMenuCreateFile.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 3V13M3 8H13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>New File</span>`;
        fileExplorerMenuCreateFile.addEventListener('click', (e) => {
            if (!this.creating) {
                this.creating = true;
                fileExplorerMenu.classList.add('hidden');

                let newfile = document.createElement('input');
                newfile.className = 'new-item-input';
                innerBody.appendChild(newfile);
                newfile.focus();
                newfile.select();
                newfile.addEventListener('keydown', (e) => {
                    if (e.key == "Enter") {
                        this.currentDir.content.push(new file(this.currentDir, newfile.value, ""));
                        this.rebuild();
                    }
                });
            }
        });

        let fileExplorerMenuCreateFolder = document.createElement('div');
        fileExplorerMenuCreateFolder.className = 'context-menu-item';
        fileExplorerMenuCreateFolder.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 3V13M3 8H13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>New Folder</span>`;
        fileExplorerMenuCreateFolder.addEventListener('click', (e) => {
            if (!this.creating) {
                this.creating = true;
                fileExplorerMenu.classList.add('hidden');

                let newfile = document.createElement('input');
                newfile.className = 'new-item-input';
                innerBody.appendChild(newfile);
                newfile.focus();
                newfile.select();
                newfile.addEventListener('keydown', (e) => {
                    if (e.key == "Enter") {
                        this.currentDir.content.push(new folder(this.currentDir, newfile.value, []));
                        this.rebuild();
                    }
                });
            }
        });

        fileExplorerMenu.append(fileExplorerMenuCreateFolder);
        fileExplorerMenu.append(fileExplorerMenuCreateFile);
        container.append(fileExplorerMenu);

        innerBody.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            e.stopPropagation();
            fileExplorerMenu.style.left = e.clientX + 'px';
            fileExplorerMenu.style.top = e.clientY + 'px';
            fileExplorerMenu.classList.toggle('hidden');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', () => {
            fileExplorerMenu.classList.add('hidden');
        });
        
        container.appendChild(innerBody);
        return container;
    }
    
    back() {
        if (this.currentDir.parent != '/') {
            console.log('going back');
            this.currentDir = this.currentDir.parent;
            this.rebuild();
        }
    }
    
    rebuild() {
        this.creating = false;
        let innerBody = document.getElementById('innerBodyFileExplorer');
        innerBody.innerHTML = "";
        
        if (this.currentDir.content.length === 0) {
            let emptyState = document.createElement('div');
            emptyState.className = 'empty-state';
            emptyState.textContent = 'This folder is empty';
            innerBody.appendChild(emptyState);
        }
        
        // Update path display
        let pathDisplay = document.querySelector('.path-display');
        if (pathDisplay) {
            pathDisplay.textContent = this.currentDir.name;
        }
        
        this.currentDir.content.forEach((item) => {
            let icon = document.createElement('div');
            icon.className = 'finder-item';
            
            let iconSvg = document.createElement('div');
            iconSvg.className = 'item-icon';
            if (item instanceof folder) {
                iconSvg.innerHTML = `<svg width="48" height="48" viewBox="0 0 48 48" fill="none"><path d="M6 12C6 9.79086 7.79086 8 10 8H18L22 12H38C40.2091 12 42 13.7909 42 16V36C42 38.2091 40.2091 40 38 40H10C7.79086 40 6 38.2091 6 36V12Z" fill="#5CAFEB"/><path d="M6 12C6 9.79086 7.79086 8 10 8H18L22 12H38C40.2091 12 42 13.7909 42 16V18H6V12Z" fill="#4A9DD6"/></svg>`;
            } else {
                iconSvg.innerHTML = `<svg width="48" height="48" viewBox="0 0 48 48" fill="none"><path d="M10 6C8.89543 6 8 6.89543 8 8V40C8 41.1046 8.89543 42 10 42H38C39.1046 42 40 41.1046 40 40V16L28 6H10Z" fill="white" stroke="#CCC" stroke-width="2"/><path d="M28 6V14C28 15.1046 28.8954 16 30 16H40L28 6Z" fill="#E5E5E5"/><path d="M14 24H34M14 30H34M14 36H26" stroke="#999" stroke-width="2" stroke-linecap="round"/></svg>`;
            }
            
            let itemName = document.createElement('div');
            itemName.className = 'item-name';
            itemName.textContent = item.name;
            
            icon.appendChild(iconSvg);
            icon.appendChild(itemName);
            innerBody.appendChild(icon);
            
            icon.addEventListener('dblclick', (e) => {
                e.stopPropagation();
                if (item instanceof file) {
                    console.log(item.content);
                    console.log(this.root);
                } else if (item instanceof folder) {
                    console.log('am a folder');
                    this.currentDir = item;
                    this.rebuild();
                }
            });
            
            icon.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                document.querySelectorAll('.finder-item').forEach(i => i.classList.remove('selected'));
                icon.classList.add('selected');
            });
        });
        
        let fileExplorerMenu = document.getElementById('fileExplorerMenu');
        if (!fileExplorerMenu) {
            fileExplorerMenu = document.createElement('div');
            fileExplorerMenu.id = 'fileExplorerMenu';
            fileExplorerMenu.className = 'context-menu hidden';

            let fileExplorerMenuCreateFile = document.createElement('div');
            fileExplorerMenuCreateFile.className = 'context-menu-item';
            fileExplorerMenuCreateFile.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 3V13M3 8H13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>New File</span>`;
            fileExplorerMenuCreateFile.addEventListener('click', (e) => {
                if (!this.creating) {
                    this.creating = true;
                    fileExplorerMenu.classList.add('hidden');

                    let newfile = document.createElement('input');
                    newfile.className = 'new-item-input';
                    innerBody.appendChild(newfile);
                    newfile.focus();
                    newfile.select();
                    newfile.addEventListener('keydown', (e) => {
                        if (e.key == "Enter") {
                            this.currentDir.content.push(new file(this.currentDir, newfile.value, ""));
                            this.rebuild();
                        }
                    });
                }
            });

            let fileExplorerMenuCreateFolder = document.createElement('div');
            fileExplorerMenuCreateFolder.className = 'context-menu-item';
            fileExplorerMenuCreateFolder.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 3V13M3 8H13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>New Folder</span>`;
            fileExplorerMenuCreateFolder.addEventListener('click', (e) => {
                if (!this.creating) {
                    this.creating = true;
                    fileExplorerMenu.classList.add('hidden');

                    let newfile = document.createElement('input');
                    newfile.className = 'new-item-input';
                    innerBody.appendChild(newfile);
                    newfile.focus();
                    newfile.select();
                    newfile.addEventListener('keydown', (e) => {
                        if (e.key == "Enter") {
                            this.currentDir.content.push(new folder(this.currentDir, newfile.value, []));
                            this.rebuild();
                        }
                    });
                }
            });

            fileExplorerMenu.append(fileExplorerMenuCreateFolder);
            fileExplorerMenu.append(fileExplorerMenuCreateFile);
            document.querySelector('.finder-window').append(fileExplorerMenu);
        }
    }
}
