import runningApps from "../../../kernel/runningApps.js";
import installedApps from "../../../kernel/appsRegistry.js";
import appManager from "../appManager.js";

const am = new appManager();

export default class windowManager {
    constructor(parameters) {
        this.top_index = 0;
        this.runningApps = runningApps;
        this.defaultAppData = {
            id: "name",
            status: "running",
            // status: "running|minimized|closed",
            memory: 20, // simulated memory
            windowRef: document.body,
            appIcon: document.body
        }
    }

    async openApp(app) {
        if (!installedApps.has(app)) {
            console.log(app + " doesnot exists");
            return;
        }

        let desktop = document.getElementById('desktop');
        console.log('opening ' + app);
        console.log(this.runningApps);


        if (this.runningApps.has(app)) {
            console.log(app + ' is already open');

            if (this.runningApps.get(app).status == 'minimized') {
                console.log(app + ' is in miminized state');
                this.minimizeApp(app);
                console.log(app + ' unminimized');

            } else {
                console.log(app + ' is not in miminized state. Need to up the Z index.');
                this.top_index++;
                this.runningApps.get(app).windowRef.style.zIndex = this.top_index;
                let activeAppIcons = document.querySelectorAll('.activeApp');

                activeAppIcons.forEach(element => {
                    element.classList.remove('activeApp');
                    element.classList.add('minimized');
                });

                this.runningApps.get(app).appIcon.classList.add('activeApp');
                this.runningApps.get(app).appIcon.classList.remove('minimized');
            }

        } else {
            console.log(app + ' is not running. Preparing to run.');
            let window = document.createElement('div');
            window.classList.add('appWindow', 'app-window', 'liquid-glass');
            window.style.height = installedApps.get(app).height + "px";
            window.style.width = installedApps.get(app).width + "px";



            let titleBar = document.createElement('div');
            titleBar.classList.add('titleBar');

            // let title = document.createElement('div');
            // title.classList.add('appTitle');
            // title.innerHTML = app;
            // titleBar.appendChild(title);

            let closeBtn = document.createElement('div');
            closeBtn.classList.add('closeBtn', 'close-btn', 'w-3', 'h-3', 'bg-red-500', 'rounded-full', 'hover:bg-red-400');
            // closeBtn.innerHTML = 'close';
            titleBar.appendChild(closeBtn);
            closeBtn.addEventListener('click', () => { this.closeApp(app) });


            let minBtn = document.createElement('div');
            minBtn.classList.add('minBtn');
            minBtn.classList.add('w-3', 'h-3', 'bg-yellow-500', 'rounded-full', 'hover:bg-yellow-400');
            minBtn.addEventListener('click', (e) => { this.minimizeApp(app) });


            // minBtn.innerHTML = 'min';
            titleBar.appendChild(minBtn);

            let maxBtn = document.createElement('div');
            maxBtn.classList.add('w-3', 'h-3', 'bg-green-500', 'rounded-full', 'hover:bg-green-400');
            titleBar.appendChild(maxBtn);
            maxBtn.addEventListener('click', (e) => { this.maximizeApp(app, e) });


            window.appendChild(titleBar);




            let resizeTriggerRight = document.createElement('div');
            resizeTriggerRight.classList.add('resizeTrigger');
            resizeTriggerRight.classList.add('right');
            window.appendChild(resizeTriggerRight);

            let resizeTriggerLeft = document.createElement('div');
            resizeTriggerLeft.classList.add('resizeTrigger');
            resizeTriggerLeft.classList.add('left');
            window.appendChild(resizeTriggerLeft);

            let resizeTriggerBottom = document.createElement('div');
            resizeTriggerBottom.classList.add('resizeTrigger');
            resizeTriggerBottom.classList.add('bottom');
            window.appendChild(resizeTriggerBottom);

            let resizeTriggerTop = document.createElement('div');
            resizeTriggerTop.classList.add('resizeTrigger');
            resizeTriggerTop.classList.add('top');
            window.appendChild(resizeTriggerTop);

            this.top_index++;
            window.style.zIndex = this.top_index;
            window.setAttribute('id', app);

            let appData = { ...installedApps.get(app) };
            appData.status = "running";
            appData.windowRef = window;
            appData.appIcon = event.target;

            let activeAppIcons = document.querySelectorAll('.activeApp');

            activeAppIcons.forEach(element => {
                element.classList.remove('activeApp');
                element.classList.add('minimized');
            });
            event.target.classList.add('activeApp');


            this.runningApps.set(app, appData);

            //this content will be provided by app manager calling the openapp()
            // let appBody = document.createElement('div');
            // appBody.classList.add('appBody');
            // appBody.innerHTML = app;
            let instance = await am.launch(app);
            let appBody = await instance.content();
            appBody.classList.add('appBody');
            window.appendChild(appBody);
            console.log(instance);
            console.log('object');



            window.addEventListener('click', () => { this.openApp(app) });
            desktop.appendChild(window);

            console.log(this.runningApps);
            console.log(app + 'is now running.');

            // titleBar.addEventListener('mousedown',(e)=>{e.preventDefault();e.stopPropagation(); console.log('test');makeDraggable(window,titleBar);
            // })

            let glassEffect = document.createElement('div');
            glassEffect.classList.add('glass-effect', 'rounded-xl');
            window.appendChild(glassEffect);
            let glassTint = document.createElement('div');
            glassTint.classList.add('glass-tint', 'rounded-xl');
            window.appendChild(glassTint);
            let glassShine = document.createElement('div');
            glassShine.classList.add('glass-shine', 'rounded-xl');
            window.appendChild(glassShine);

            this.makeDraggable(window, titleBar);
            this.makeResizable(window, resizeTriggerTop, appData);
            this.makeResizable(window, resizeTriggerBottom, appData);
            this.makeResizable(window, resizeTriggerRight, appData);
            this.makeResizable(window, resizeTriggerLeft, appData);
        }
    }
    closeApp(app) {
        console.log('closing ' + app);
        console.log(this.runningApps);


        event.preventDefault();
        event.stopPropagation();

        // desktop.remove(this.runningApps.get(app).appWindow);
        this.runningApps.get(app).appIcon.classList.remove('activeApp');
        this.runningApps.get(app).appIcon.classList.remove('minimized');
        this.runningApps.get(app).windowRef.remove();
        this.runningApps.delete(app);
        console.log(this.runningApps);
        document.getElementById('docker').classList.remove('bottom-out');

        console.log('closing ' + app);
    }
    minimizeApp(app) {
        console.log('miinimizing ' + app);
        console.log(this.runningApps);

        event.preventDefault();
        event.stopPropagation();

        // desktop.remove(this.runningApps.get(app).appWindow);
        if (this.runningApps.get(app).status == 'minimized') {
            let activeAppIcons = document.querySelectorAll('.activeApp');

            activeAppIcons.forEach(element => {
                element.classList.remove('activeApp');
                element.classList.add('minimized');
            });
            this.runningApps.get(app).status = 'running';
        } else {
            this.runningApps.get(app).status = 'minimized';
        }
        document.getElementById('docker').classList.remove('bottom-out')
        this.runningApps.get(app).windowRef.classList.toggle('minimized');
        this.runningApps.get(app).appIcon.classList.toggle('activeApp');
        this.runningApps.get(app).appIcon.classList.toggle('minimized');
        this.runningApps.get(app).windowRef.style.bottom = "";
        this.runningApps.get(app).windowRef.classList.toggle('bottom-0');
        console.log('offset');
        // let iconOffsetX = this.runningApps.get(app).appIcon.getBoundingClientRect();
        let iconBound = this.runningApps.get(app).appIcon.getBoundingClientRect();
        let windowBound = this.runningApps.get(app).windowRef.getBoundingClientRect();
        console.log(iconBound.left, windowBound.left);

        if (this.runningApps.get(app).windowRef.style.transform) {
            this.runningApps.get(app).windowRef.style.removeProperty('transform');
        } else {
            this.runningApps.get(app).windowRef.style.removeProperty('transform');

            this.runningApps.get(app).windowRef.style.transform = `translate(${iconBound.left}px, ${iconBound.top}px) scale(0.2)`;
            // this.runningApps.get(app).windowRef.style.left = iconOffsetX+"px";
        }
        console.log(this.runningApps);
        console.log('minimized ' + app);
    }
    maximizeApp(app, event) {

        event.preventDefault();
        event.stopPropagation();

        let parent = this.runningApps.get(app).windowRef.parentElement;
        let window = this.runningApps.get(app).windowRef;
        let docker = document.getElementById('docker');
        console.log(docker);

        if (window.offsetHeight == parent.offsetHeight && window.offsetWidth == parent.offsetWidth) {
            window.classList.remove('top-0');
            window.classList.remove('left-0');
            docker.classList.remove('bottom-out');
            console.log(docker);

            window.style.height = this.runningApps.get(app).height + "px";
            window.style.width = this.runningApps.get(app).width + "px";
            console.log('making max ' + app);
        } else {
            docker.classList.add('bottom-out');
            console.log(docker);
            window.style.left = '';
            window.style.top = '';
            window.classList.add('top-0');
            window.classList.add('left-0');
            window.style.height = parent.offsetHeight + "px";
            window.style.width = parent.offsetWidth + "px";
            console.log('making biggger ' + app);
        }
        console.log(window);




    }
    // Drag functionality
    makeDraggable(el, handle) {

        let offsetX = 0, offsetY = 0, startX = 0, startY = 0;
        console.log(el);
        console.log(handle);




        handle.addEventListener('mousedown', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log("mousedown");

            let parent = el.parentNode;


            startX = e.clientX;
            startY = e.clientY;
            offsetX = el.offsetLeft;
            offsetY = el.offsetTop;
            console.log("was here" + startX + " " + startY);


            function onMouseMove(e) {

                let dx = e.clientX - startX;
                let dy = e.clientY - startY;

                let newx = offsetX + dx;
                let newy = offsetY + dy;



                if (newx > parent.offsetWidth - el.offsetWidth) {
                    newx = parent.offsetWidth - el.offsetWidth;
                    //prevents putting the window outside of desktop
                } else if (newx < 0) {
                    newx = 0;
                }
                if (newy > parent.offsetHeight - el.offsetHeight) {
                    newy = parent.offsetHeight - el.offsetHeight;
                    //prevents putting the window outside of desktop
                } else if (newy < 0) {
                    newy = 0;
                }
                el.style.left = newx + 'px';
                el.style.top = newy + 'px';
            }

            function onMouseUp() {
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
            }

            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
        });
    }

    // Resize functionality
    makeResizable(el, handle, appData) {
        let startX = 0, startY = 0, startWidth = 0, startHeight = 0;
        let parent = el.parentNode;


        handle.addEventListener('mousedown', (e) => {
            e.preventDefault();
            startX = e.clientX;
            startY = e.clientY;
            startWidth = el.offsetWidth;
            startHeight = el.offsetHeight;

            function onMouseMove(e) {
                const dx = e.clientX - startX;
                const dy = e.clientY - startY;

                let newWidth = startWidth + dx;
                let newHeight = startHeight + dy;

                console.log('i want this');
                console.log(appData);



                if (newWidth >= (parent.offsetWidth)) {
                    newWidth = (parent.offsetWidth);
                    //prevents putting the window outside of desktop
                } else if (newWidth < appData.width) {
                    newWidth = appData.width;
                }
                if (newHeight >= (parent.offsetHeight)) {
                    newHeight = (parent.offsetHeight);
                    //prevents putting the window outside of desktop
                } else if (newHeight < appData.height) {
                    newHeight = appData.height;
                }
                el.style.width = newWidth + 'px';
                el.style.height = newHeight + 'px';
            }

            function onMouseUp() {
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
            }

            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
        });
    }
}

