import installedApps from "../../../kernel/appsRegistry.js";
import windowManager from "../windowManager/index.js";
window.wm = new windowManager();
import Docker from "./components/docker.js";
import menuBar from "./components/menuBar.js";
export default class desktopManager {
    constructor() {
        this.wallpaper = "../assets/wallpapers/jiraya.webp";
        // this.wallpaper = "../assets/wallpapers/jiraya.jpegwebp;
    }
    init() {
        console.log("Desktop Iwebp");
        // console.log("Desktop Inwebp;

// 
        // Creating the main div
        let body = document.body;
        let desktop = document.createElement('div');
        desktop.id = "desktop";
        desktop.style.backgroundImage = "url(" + this.wallpaper + ")";

        //Creating menubar,main area, docker
        let menubar = new menuBar;
        desktop.innerHTML += menubar.render();
        let docker = new Docker;
        desktop.innerHTML += docker.render();
        //apend menubar
        // desktop.appendChild(menubar);
        body.appendChild(desktop);

        let menus = document.querySelectorAll('.nav-item');
        console.log(menus);
        
        menus.forEach(element => {
            element.addEventListener('click', (e) => {
                let dropdownMenus = document.querySelectorAll('.dropdown-menu');
                let target = element.getAttribute('data-target');
                dropdownMenus.forEach(dropdown =>{
                    if (dropdown !=  document.getElementById(target)) {
                        dropdown.classList.add("hidden-item");
                    }
                });
                document.getElementById(target).classList.toggle("hidden-item");
                console.log(target);
                // target.focus();
                // target.select();
            });
            element.addEventListener('blur',(e)=>{
                let dropdownMenus = document.querySelectorAll('.dropdown-menu');
                dropdownMenus.forEach(dropdown =>{
                    dropdown.classList.add("hidden-item");
                });
            })
        });
         let dockerIcons = document.querySelectorAll('.dock-icon');
         dockerIcons.forEach(dockerIcon => {
            dockerIcon.addEventListener('click',(e)=>{
                let app = dockerIcon.getAttribute('app');
                wm.openApp(app);
            });
         })
    }
}