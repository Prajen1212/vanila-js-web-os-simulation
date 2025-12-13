// notes.js
export default class notes {
    constructor() {
        this.name = 'Browser';
        this.url = "https://www.simplesolutions.newaart.com/";
    }
    
    content() {
        let container = document.createElement('div');
        container.id = 'browserBody';
        container.className = 'safari-browser';
        
        // Create toolbar
        let toolbar = document.createElement('div');
        toolbar.className = 'safari-toolbar';
        
        // Navigation buttons
        let navButtons = document.createElement('div');
        navButtons.className = 'nav-buttons';
        
        let backBtn = document.createElement('button');
        backBtn.className = 'nav-btn';
        backBtn.innerHTML = '&#8249;';
        backBtn.title = 'Back';
        
        let forwardBtn = document.createElement('button');
        forwardBtn.className = 'nav-btn';
        forwardBtn.innerHTML = '&#8250;';
        forwardBtn.title = 'Forward';
        
        navButtons.appendChild(backBtn);
        navButtons.appendChild(forwardBtn);
        toolbar.appendChild(navButtons);
        
        // Search bar container
        let searchContainer = document.createElement('div');
        searchContainer.className = 'search-container';
        
        let lockIcon = document.createElement('span');
        lockIcon.className = 'lock-icon';
        lockIcon.innerHTML = '🔒';
        
        let searchbar = document.createElement('input');
        searchbar.className = 'safari-searchbar';
        searchbar.type = 'text';
        searchbar.placeholder = 'Search or enter website name';
        searchbar.value = this.url;
        
        let refreshBtn = document.createElement('button');
        refreshBtn.className = 'refresh-btn';
        refreshBtn.innerHTML = '↻';
        refreshBtn.title = 'Reload';
        refreshBtn.addEventListener('click', () => {
            this.rebuild();
        });
        
        searchContainer.appendChild(lockIcon);
        searchContainer.appendChild(searchbar);
        searchContainer.appendChild(refreshBtn);
        toolbar.appendChild(searchContainer);
        
        // Action buttons
        let actionButtons = document.createElement('div');
        actionButtons.className = 'action-buttons';
        
        let shareBtn = document.createElement('button');
        shareBtn.className = 'action-btn';
        shareBtn.innerHTML = '⎙';
        shareBtn.title = 'Share';
        
        let tabsBtn = document.createElement('button');
        tabsBtn.className = 'action-btn';
        tabsBtn.innerHTML = '☰';
        tabsBtn.title = 'Show Tabs';
        
        actionButtons.appendChild(shareBtn);
        actionButtons.appendChild(tabsBtn);
        toolbar.appendChild(actionButtons);
        
        container.appendChild(toolbar);
        
        // CORS warning message
        let message = document.createElement('div');
        message.className = 'cors-warning';
        message.innerHTML = '⚠️ Not all websites will work due to CORS restrictions';
        container.appendChild(message);
        
        // Event listener for search
        searchbar.addEventListener('keydown', (e) => {
            if (e.key === "Enter") {
                this.url = searchbar.value;
                this.rebuild();
            }
        });
        
        // Create iframe
        let iframe = document.createElement('iframe');
        iframe.id = 'iframe';
        iframe.className = 'safari-iframe';
        iframe.src = this.url;
        
        container.appendChild(iframe);
        
        return container;
    }
    
    rebuild() {
        let iframe = document.getElementById('iframe');
        let url = this.url;
        
        // Add https:// if not present
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            url = 'https://' + url;
        }
        
        iframe.src = url;
    }
}