import installedApps from "../../../../kernel/appsRegistry.js";
export default class Docker {
    constructor() {
        // any setup here if needed later
    }

    render() {
        let appsMenu = '';
        let count = 1;
        for (const [key, value] of installedApps) {
            appsMenu += `<a href="#" id= icon_`+count+` data-app="safari-window" class="dock-icon relative" app = `+key+`><img src="`+value.icon+`"
                        class="w-10 h-10 sm:w-12 sm:h-12">
                    <div class="active-indicator"></div>
                </a>`;
                count++;
        }
        return `
       <footer id="docker" class="fixed bottom-0 left-0 right-0 h-28 flex justify-center items-end z-40 p-2 pointer-events-none">
            <div id="dock-container"
                class="simple-glass p-2 rounded-2xl flex items-end space-x-1 sm:space-x-2 pointer-events-auto">
                `+appsMenu+`
            </div>
        </footer>
        `;
    }
}
