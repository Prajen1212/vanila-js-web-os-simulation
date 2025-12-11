export default class menuBar {
    constructor() {
        // any setup here if needed later
    }

    render() {
        return `
        <svg style="position: absolute; width: 0; height: 0;">
        <filter id="glass-distortion">
            <feTurbulence type="fractalNoise" baseFrequency="0.05 0.05" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="8" />
        </filter>
    </svg>
        <header class="fixed top-0 left-0 right-0 z-[60] h-8 bg-black/30 backdrop-filter backdrop-blur-xl">
            <div class="mx-auto px-4 h-full flex items-center justify-between text-sm text-gray-200">
                <nav class="flex items-center space-x-1">
                    
                    <a href="#" class="nav-item p-1.5 rounded hover:bg-white/10" data-app="about-window">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-auto text-gray-100" viewBox="0 0 814 1000">
                            <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"
                                fill="currentColor"/>
                        </svg>
                    </a>

                    <a href="#" class="nav-item font-bold px-2 py-0.5" data-target="finder-menu">Finder</a>
                    <a href="#" class="nav-item hover:bg-white/10 rounded px-2 py-0.5" data-target="file-menu">File</a>
                    <a href="#" class="nav-item hover:bg-white/10 rounded px-2 py-0.5" data-target="edit-menu">Edit</a>

                </nav>

                <div class="flex items-center space-x-4 text-gray-300">
                    <span id="current-time" class="font-medium tracking-wide"></span>
                </div>
            </div>
        </header>
        <div id="finder-menu" class="dropdown-menu hidden-item liquid-glass rounded-lg w-56 text-gray-200 "
            style="top: 35px; left: 60px; z-index: 55;">
            <div class="glass-effect"></div>
            <div class="glass-tint rounded-lg"></div>
            <div class="glass-shine rounded-lg"></div>
            <div class="glass-content p-1"><a href="#"
                    class="block px-3 py-1 text-sm rounded hover:bg-blue-500 hover:text-white"
                    data-app="about-window">About This OS</a>
                <hr class="border-white/10 my-1"><a href="#"
                    class="block px-3 py-1 text-sm rounded hover:bg-blue-500 hover:text-white">Preferences...</a>
            </div>
        </div>
        <div id="file-menu" class="dropdown-menu hidden-item liquid-glass rounded-lg w-64 text-gray-200 "
            style="top: 35px; left: 120px; z-index: 55;">
            <div class="glass-effect"></div>
            <div class="glass-tint rounded-lg"></div>
            <div class="glass-shine rounded-lg"></div>
            <div class="glass-content p-1"><a href="#"
                    class="block px-3 py-1 text-sm rounded hover:bg-blue-500 hover:text-white">New Window</a><a href="#"
                    class="block px-3 py-1 text-sm rounded hover:bg-blue-500 hover:text-white">New Folder</a></div>
        </div>
        <div id="edit-menu" class="dropdown-menu hidden-item liquid-glass rounded-lg w-56 text-gray-200 "
            style="top: 35px; left: 170px; z-index: 55;">
            <div class="glass-effect"></div>
            <div class="glass-tint rounded-lg"></div>
            <div class="glass-shine rounded-lg"></div>
            <div class="glass-content p-1"><a href="#"
                    class="block px-3 py-1 text-sm rounded hover:bg-blue-500 hover:text-white">Cut</a><a href="#"
                    class="block px-3 py-1 text-sm rounded hover:bg-blue-500 hover:text-white">Copy</a><a href="#"
                    class="block px-3 py-1 text-sm rounded hover:bg-blue-500 hover:text-white">Paste</a></div>
        </div>
        <script>

        </script>
        `;
    }
}
