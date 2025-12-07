import installedApps from "../kernel/appsRegistry.js";
import runningApps from "../kernel/runningApps.js";

export default class appManager {
    constructor(parameters) {

    }
    async launch(app) {
        if (!installedApps.has(app)) {
            console.log(app + " doesnot exists");
            return;
        }

        const module = await import(`../${installedApps.get(app).entry}`);
        const AppClass = module.default; // default export
        const appInstance = new AppClass();
        
        runningApps.get(app).instance=appInstance;
        return appInstance;
        // console.log('appinstance');
        
        // console.log(appInstance);
        

    }
}