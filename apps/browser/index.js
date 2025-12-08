export default class notes {
    constructor() {
        this.name = 'Browser';
        this.url = "https://www.simplesolutions.newaart.com/";
    }
    content() {
        let container = document.createElement('div');
        container.id='browserBody';
        container.style.height = "100%";
        container.style.width = "100%";
        let message = document.createElement('p');
        message.innerHTML="not all websites will work, CORS BLOCKED."
        container.appendChild(message);
        let searchbar = document.createElement('input');
        container.appendChild(searchbar);
        searchbar.addEventListener('keydown',(e)=>{
            if (e.key == "Enter") {
                this.url = searchbar.value;
                this.rebuild()
            }
        });
        let iframe = document.createElement('iframe');
        iframe.id = 'iframe';
        iframe.src = this.url;
        iframe.height = "100%";
        iframe.width = "100%";

        container.appendChild(iframe);

        return container;

    }
    rebuild() {
        let iframe = document.getElementById('iframe');
        iframe.src = 'https://'+ this.url;
    }
}