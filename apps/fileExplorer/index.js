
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
        container.style.height = "100%";
        container.style.width = "100%";
        this.root.content.push(new file(this.root, 'file1', 'Content'));
        this.root.content.push(new folder(this.root, 'Folder1', []));

        let backBtn = document.createElement('div');
        backBtn.innerHTML = "Back";
        backBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.back();
        });
        container.appendChild(backBtn);


        let innerBody = document.createElement('div');
        innerBody.id = "innerBodyFileExplorer";
        this.root.content.forEach((item) => {
            let icon = document.createElement('div');
            icon.innerHTML = item.name;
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
            })
        });
        let fileExplorerMenu = document.createElement('div');
        fileExplorerMenu.id = 'fileExplorerMenu';
        fileExplorerMenu.classList.add('d-none');
        fileExplorerMenu.classList.add('fileExplorerMenu');

        let fileExplorerMenuCreateFile = document.createElement('div');
        fileExplorerMenuCreateFile.id = 'fileExplorerMenuCreateFile';
        fileExplorerMenuCreateFile.innerHTML = "Create File";
        fileExplorerMenuCreateFile.addEventListener('click', (e) => {
            if (!this.creating) {
                this.creating = true;
                fileExplorerMenu.classList.add('d-none');

                let newfile = document.createElement('input');
                innerBody.appendChild(newfile);newfile.focus();newfile.select();
                newfile.addEventListener('keydown', (e) => {
                    if (e.key == "Enter") {
                        this.currentDir.content.push(new file(this.currentDir, newfile.value, ""));
                        this.rebuild()
                    }
                });
            }
        });

        let fileExplorerMenuCreateFolder = document.createElement('div');
        fileExplorerMenuCreateFolder.id = 'fileExplorerCreateFolder';
        fileExplorerMenuCreateFolder.innerHTML = "Create Folder";
        fileExplorerMenuCreateFolder.addEventListener('click', (e) => {
            if (!this.creating) {
                this.creating = true;
                fileExplorerMenu.classList.add('d-none');

                let newfile = document.createElement('input');
                innerBody.appendChild(newfile);newfile.focus();newfile.select();
                newfile.addEventListener('keydown', (e) => {
                    if (e.key == "Enter") {
                        this.currentDir.content.push(new folder(this.currentDir, newfile.value, []));
                        this.rebuild()
                    }
                });
            }
        });

        fileExplorerMenu.append(fileExplorerMenuCreateFolder);
        fileExplorerMenu.append(fileExplorerMenuCreateFile);
        innerBody.append(fileExplorerMenu)

        innerBody.addEventListener('contextmenu', (e) => {
            console.log("rightp");
            e.preventDefault();
            e.stopPropagation();
            document.getElementById("fileExplorerMenu").classList.toggle('d-none');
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
        this.creating= false;
        let innerBody = document.getElementById('innerBodyFileExplorer');
        innerBody.innerHTML = "";
        if (this.currentDir.content.length === 0) {
            innerBody.innerHTML = "nth here";
        }
        this.currentDir.content.forEach((item) => {
            let icon = document.createElement('div');
            icon.innerHTML = item.name;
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
            })
        });
        let fileExplorerMenu = document.createElement('div');
        fileExplorerMenu.id = 'fileExplorerMenu';
        fileExplorerMenu.classList.add('d-none');
        fileExplorerMenu.classList.add('fileExplorerMenu');

        let fileExplorerMenuCreateFile = document.createElement('div');
        fileExplorerMenuCreateFile.id = 'fileExplorerMenuCreateFile';
        fileExplorerMenuCreateFile.innerHTML = "Create File";
        fileExplorerMenuCreateFile.addEventListener('click', (e) => {
            if (!this.creating) {
                this.creating = true;
                fileExplorerMenu.classList.add('d-none');

                let newfile = document.createElement('input');
                innerBody.appendChild(newfile);newfile.focus();newfile.select();
                newfile.addEventListener('keydown', (e) => {
                    if (e.key == "Enter") {
                        this.currentDir.content.push(new file(this.currentDir, newfile.value, ""));
                        this.rebuild()
                    }
                });
            }
        });

        let fileExplorerMenuCreateFolder = document.createElement('div');
        fileExplorerMenuCreateFolder.id = 'fileExplorerCreateFolder';
        fileExplorerMenuCreateFolder.innerHTML = "Create Folder";
        fileExplorerMenuCreateFolder.addEventListener('click', (e) => {
            if (!this.creating) {
                this.creating = true;
                fileExplorerMenu.classList.add('d-none');

                let newfile = document.createElement('input');
                innerBody.appendChild(newfile);newfile.focus();newfile.select();
                newfile.addEventListener('keydown', (e) => {
                    if (e.key == "Enter") {
                        this.currentDir.content.push(new folder(this.currentDir, newfile.value, []));
                        this.rebuild()
                    }
                });
            }
        });

        fileExplorerMenu.append(fileExplorerMenuCreateFolder);
        fileExplorerMenu.append(fileExplorerMenuCreateFile);
        innerBody.append(fileExplorerMenu)

    }
}

