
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
        this.root = new folder('/','root',[]);
        this.currentDir = this.root;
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
        backBtn.addEventListener('click',()=>{
            this.back();
        });
        container.appendChild(backBtn);
         let innerBody = document.createElement('div');
         innerBody.id = "innerBodyFileExplorer";
        this.root.content.forEach((item)=>{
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
        container.appendChild(innerBody);
        return container;

    }
    back(){
        if (this.currentDir.parent != '/') {
            console.log('going back');
            
            this.currentDir = this.currentDir.parent;
            this.rebuild(); 
        }
    }
    rebuild() {
        let innerBody = document.getElementById('innerBodyFileExplorer');
        innerBody.innerHTML = "";
        if (this.currentDir.content.length === 0) {
            innerBody.innerHTML = "nth here";
        }
         this.currentDir.content.forEach((item)=>{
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
    }
}

