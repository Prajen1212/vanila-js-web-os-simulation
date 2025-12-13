export default class Setting {
    constructor() {
        this.name = 'Settings';
        this.currentPanel = 'wallpaper';
        this.wallpapers = [
            { name: "Prazeeen's Favourite", url: '../assets/wallpapers/jiraya.jpeg', type: 'dynamic' },
            { name: 'Macintosh', url: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809', type: 'dynamic' },
            { name: 'Sonoma', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4', type: 'dynamic' },
            { name: 'Ventura', url: 'https://images.unsplash.com/photo-1511149755252-35875b273fd6', type: 'dynamic' },
            { name: 'Monterey', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b', type: 'dynamic' }
        ];
        this.selectedWallpaper = this.wallpapers[0];
        this.showAsScreenSaver = true;
        this.showOnAllSpaces = true;
    }

    content() {
        let container = document.createElement('div');
        container.setAttribute('id', 'settingBody');
        container.className = 'settings-window';

        // Main container
        let mainContainer = document.createElement('div');
        mainContainer.className = 'settings-main';

        // Sidebar
        let sidebar = document.createElement('div');
        sidebar.className = 'settings-sidebar';

        // Search bar
        let searchBar = document.createElement('div');
        searchBar.className = 'search-bar';
        searchBar.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="7" cy="7" r="5" stroke="currentColor" stroke-width="1.5"/>
                <path d="M11 11L14 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            <span>Search</span>
        `;
        sidebar.appendChild(searchBar);

        // Menu items
        let menuItems = [
            { icon: '⚙️', name: 'General' },
            { icon: '♿', name: 'Accessibility' },
            { icon: '🎨', name: 'Appearance' },
            { icon: '🤖', name: 'Apple Intelligence & Siri' },
            { icon: '🎛️', name: 'Control Center' },
            { icon: '🖥️', name: 'Desktop & Dock' },
            { icon: '☀️', name: 'Displays' },
            { icon: '🖼️', name: 'Screen Saver' },
            { icon: '🔍', name: 'Spotlight' },
            { icon: '🌄', name: 'Wallpaper', active: true },
            { icon: '🔔', name: 'Notifications' },
            { icon: '🔊', name: 'Sound' },
            { icon: '🌙', name: 'Focus' },
            { icon: '⏱️', name: 'Screen Time' }
        ];

        menuItems.forEach(item => {
            let menuItem = document.createElement('div');
            menuItem.className = 'menu-item' + (item.active ? ' active' : '');
            menuItem.innerHTML = `
                <span class="menu-icon">${item.icon}</span>
                <span class="menu-label">${item.name}</span>
            `;
            menuItem.addEventListener('click', () => {
                document.querySelectorAll('.menu-item').forEach(el => el.classList.remove('active'));
                menuItem.classList.add('active');
                this.currentPanel = item.name.toLowerCase().replace(/ /g, '-');
            });
            sidebar.appendChild(menuItem);
        });

        mainContainer.appendChild(sidebar);

        // Content area
        let contentArea = document.createElement('div');
        contentArea.className = 'settings-content';

        // Header
        let header = document.createElement('div');
        header.className = 'content-header';
        header.innerHTML = `
            <button class="nav-btn">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M10 12L6 8L10 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
            </button>
            <button class="nav-btn">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M6 4L10 8L6 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
            </button>
            <h1 class="content-title">Wallpaper</h1>
        `;
        contentArea.appendChild(header);

        // Wallpaper preview section
        let previewSection = document.createElement('div');
        previewSection.className = 'wallpaper-preview-section';

        let previewContainer = document.createElement('div');
        previewContainer.className = 'wallpaper-preview';
        let previewImg = document.createElement('img');
        previewImg.src = this.selectedWallpaper.url;
        previewImg.alt = this.selectedWallpaper.name;
        previewContainer.appendChild(previewImg);

        let previewControls = document.createElement('div');
        previewControls.className = 'preview-controls';

        let wallpaperName = document.createElement('div');
        wallpaperName.className = 'wallpaper-name';
        wallpaperName.textContent = this.selectedWallpaper.name;

        let automaticDropdown = document.createElement('div');
        automaticDropdown.className = 'dropdown-button';
        automaticDropdown.innerHTML = 'Automatic <svg width="12" height="12" viewBox="0 0 12 12"><path d="M3 5L6 8L9 5" stroke="currentColor" fill="none" stroke-width="1.5"/></svg>';

        let toggleRow1 = document.createElement('div');
        toggleRow1.className = 'toggle-row';
        toggleRow1.innerHTML = `
            <span>Show as screen saver</span>
            <label class="toggle">
                <input type="checkbox" ${this.showAsScreenSaver ? 'checked' : ''}>
                <span class="toggle-slider"></span>
            </label>
        `;

        let toggleRow2 = document.createElement('div');
        toggleRow2.className = 'toggle-row';
        toggleRow2.innerHTML = `
            <span>Show on all Spaces</span>
            <label class="toggle">
                <input type="checkbox" ${this.showOnAllSpaces ? 'checked' : ''}>
                <span class="toggle-slider"></span>
            </label>
        `;

        // let actionButtons = document.createElement('div');
        // actionButtons.className = 'action-buttons';
        // actionButtons.innerHTML = `
        //     <button class="action-btn">Add Photo <svg width="12" height="12" viewBox="0 0 12 12"><path d="M3 5L6 8L9 5" stroke="currentColor" fill="none" stroke-width="1.5"/></svg></button>
        //     <button class="action-btn">Add Folder or Album <svg width="12" height="12" viewBox="0 0 12 12"><path d="M3 5L6 8L9 5" stroke="currentColor" fill="none" stroke-width="1.5"/></svg></button>
        // `;

        previewControls.appendChild(wallpaperName);
        previewControls.appendChild(automaticDropdown);
        previewControls.appendChild(toggleRow1);
        previewControls.appendChild(toggleRow2);
        // previewControls.appendChild(actionButtons);

        previewSection.appendChild(previewContainer);
        previewSection.appendChild(previewControls);
        contentArea.appendChild(previewSection);

        // Dynamic Wallpapers section
        let dynamicSection = document.createElement('div');
        dynamicSection.className = 'wallpaper-section';

        let sectionHeader = document.createElement('div');
        sectionHeader.className = 'section-header';
        sectionHeader.innerHTML = `
            <h2>Dynamic Wallpapers</h2>
            <a href="#" class="show-all">Show All (${this.wallpapers.length})</a>
        `;
        dynamicSection.appendChild(sectionHeader);

        let wallpaperGrid = document.createElement('div');
        wallpaperGrid.className = 'wallpaper-grid';

        this.wallpapers.forEach(wallpaper => {
            let wallpaperCard = document.createElement('div');
            wallpaperCard.className = 'wallpaper-card';
            if (wallpaper.name === this.selectedWallpaper.name) {
                wallpaperCard.classList.add('selected');
            }

            let cardImg = document.createElement('img');
            cardImg.src = wallpaper.url;
            cardImg.alt = wallpaper.name;

            let cardOverlay = document.createElement('div');
            cardOverlay.className = 'card-overlay';
            cardOverlay.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <circle cx="10" cy="10" r="9" fill="white" stroke="white" stroke-width="2"/>
                    <circle cx="10" cy="10" r="4" fill="#007AFF"/>
                </svg>
            `;

            let cardName = document.createElement('div');
            cardName.className = 'card-name';
            cardName.textContent = wallpaper.name;

            wallpaperCard.appendChild(cardImg);
            wallpaperCard.appendChild(cardOverlay);
            wallpaperCard.appendChild(cardName);

            wallpaperCard.addEventListener('click', () => {
                this.selectedWallpaper = wallpaper;
                let desktop = document.getElementById('desktop');
                desktop.style.backgroundImage = "url(" + wallpaper.url + ")";

                this.rebuild();
            });

            wallpaperGrid.appendChild(wallpaperCard);
        });

        dynamicSection.appendChild(wallpaperGrid);
        contentArea.appendChild(dynamicSection);

        mainContainer.appendChild(contentArea);
        container.appendChild(mainContainer);

        return container;
    }

    rebuild() {
        let settingBody = document.getElementById('settingBody');
        if (settingBody) {
            let newContent = this.content();
            settingBody.parentNode.replaceChild(newContent, settingBody);
        }
    }
}