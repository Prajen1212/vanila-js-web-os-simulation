export default class About {
    constructor() {
        this.name = 'About PrajenOS';
        this.currentTab = 'overview';
        this.tabs = [
            { id: 'overview', icon: '🖥️', name: 'System Overview' },
            { id: 'developer', icon: '👨‍💻', name: 'Developer' },
            { id: 'opensource', icon: '💻', name: 'Open Source' },
            { id: 'what-is', icon: '❓', name: 'What This Is' },
            { id: 'limitations', icon: '⚠️', name: 'Limitations' },
            { id: 'tech', icon: '⚙️', name: 'Technologies' },
            { id: 'learning', icon: '🧠', name: 'What I Learned' },
            { id: 'fun-facts', icon: '🎉', name: 'Fun Facts' },
        ];
    }

    content() {
        let container = document.createElement('div');
        container.setAttribute('id', 'aboutBody');
        container.className = 'about-window';

        // Main container
        let mainContainer = document.createElement('div');
        mainContainer.className = 'about-main';

        // Sidebar
        let sidebar = document.createElement('div');
        sidebar.className = 'about-sidebar';

        // Tab items
        this.tabs.forEach(tab => {
            let tabItem = document.createElement('div');
            tabItem.className = 'tab-item' + (tab.id === this.currentTab ? ' active' : '');
            tabItem.innerHTML = `
                <span class="tab-icon">${tab.icon}</span>
                <span class="tab-label">${tab.name}</span>
            `;
            tabItem.addEventListener('click', () => {
                this.currentTab = tab.id;
                this.rebuild();
            });
            sidebar.appendChild(tabItem);
        });

        mainContainer.appendChild(sidebar);

        // Content area
        let contentArea = document.createElement('div');
        contentArea.className = 'about-content';
        contentArea.id = 'aboutContentArea';

        // Render current tab content
        contentArea.appendChild(this.renderTabContent(this.currentTab));

        mainContainer.appendChild(contentArea);
        container.appendChild(mainContainer);

        return container;
    }

    renderTabContent(tabId) {
        let content = document.createElement('div');
        content.className = 'tab-content';

        switch(tabId) {
            case 'overview':
                content.innerHTML = `
                    <h1>🖥️ About PrajenOS</h1>
                    <div class="info-grid">
                        <div class="info-item">
                            <div class="info-label">OS Name</div>
                            <div class="info-value">PrajenOS</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Version</div>
                            <div class="info-value">1.0 (Beta)</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Type</div>
                            <div class="info-value">Web-based OS Simulator</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Execution Environment</div>
                            <div class="info-value">Web Browser</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Architecture Style</div>
                            <div class="info-value">Object-Oriented, Modular</div>
                        </div>
                    </div>
                    <p class="description">PrajenOS is a browser-based operating system simulation built using core web technologies. It mimics the behavior and structure of a desktop operating system while running entirely inside the browser.</p>
                `;
                break;

            case 'what-is':
                content.innerHTML = `
                    <h1>❓ What This System Is (and Is Not)</h1>
                    
                    <div class="section-block positive">
                        <h2>✅ What it is:</h2>
                        <ul>
                            <li>A simulation of an operating system</li>
                            <li>A learning and experimentation platform</li>
                            <li>A modular desktop environment</li>
                        </ul>
                    </div>

                    <div class="section-block negative">
                        <h2>❌ What it is not:</h2>
                        <ul>
                            <li>A real operating system</li>
                            <li>It does not access hardware</li>
                            <li>It does not replace your OS</li>
                        </ul>
                    </div>

                    <p class="note">This project focuses on understanding concepts, not controlling real system resources.</p>
                `;
                break;
            case 'tech':
                content.innerHTML = `
                    <h1>⚙️ Technologies Used</h1>
                    <p class="subtitle">This project is built without frameworks to understand fundamentals.</p>

                    <h2>Tech Stack:</h2>
                    <div class="tech-list">
                        <div class="tech-item">
                            <span class="tech-badge">HTML5</span>
                            <span class="tech-desc">Structure</span>
                        </div>
                        <div class="tech-item">
                            <span class="tech-badge">CSS3 / Tailwind</span>
                            <span class="tech-desc">Styling</span>
                        </div>
                        <div class="tech-item">
                            <span class="tech-badge">Vanilla JavaScript</span>
                            <span class="tech-desc">ES6+</span>
                        </div>
                        <div class="tech-item">
                            <span class="tech-badge">DOM Manipulation</span>
                            <span class="tech-desc">Direct browser API</span>
                        </div>
                        <div class="tech-item">
                            <span class="tech-badge">ES Modules</span>
                            <span class="tech-desc">Modular architecture</span>
                        </div>
                        <div class="tech-item">
                            <span class="tech-badge">OOP</span>
                            <span class="tech-desc">Object-Oriented Programming</span>
                        </div>
                    </div>

                    <div class="highlight-box">
                        <p><strong>No backend. No database. No full frameworks.</strong></p>
                        <p>Some CASE tools were used to automate repetitive parts of the UI</p>
                    </div>
                `;
                break;

            case 'learning':
                content.innerHTML = `
                    <h1>🧠 What I Learned From This Project</h1>
                    <p class="subtitle">This project significantly improved my understanding of programming and OS concepts.</p>

                    <h2>🧠 Concepts Learned</h2>
                    <ul class="learning-list">
                        <li>Difference between simulation and stimulation</li>
                        <li>How operating systems are architected</li>
                        <li>Event-driven programming</li>
                        <li>Window focus vs hover behavior</li>
                        <li>State handling without frameworks</li>
                        <li>App lifecycle management</li>
                        <li>Programming is vast — mastering the basics is crucial</li>
                        <li>After mastering basics, you can use CASE tools and AI to automate repetitive work</li>
                    </ul>

                    <h2>🧩 Web Development Skills Enhanced</h2>
                    <ul class="learning-list">
                        <li>Advanced DOM manipulation</li>
                        <li>Custom event handling</li>
                        <li>Modular JavaScript architecture</li>
                        <li>Clean separation of concerns</li>
                        <li>Managing UI state manually</li>
                    </ul>

                    <h2>⚛️ Understanding Frameworks Better</h2>
                    <p>By building everything manually, I gained clarity on:</p>
                    <ul class="learning-list">
                        <li>How frameworks like React manage state</li>
                        <li>Why re-rendering happens</li>
                        <li>Component-based thinking</li>
                        <li>Virtual vs real DOM concepts (conceptually)</li>
                    </ul>

                    <h2>🤖 Using AI & Automation</h2>
                    <ul class="learning-list">
                        <li>Used large language models to assist in coding repetitive parts</li>
                        <li>Automated UI and some app management tasks</li>
                        <li>Learned how to combine manual coding + automation effectively</li>
                    </ul>
                `;
                break;

            case 'fun-facts':
                content.innerHTML = `
                    <h1>🎉 Fun Facts About This Project</h1>
                    
                    <div class="fun-fact">
                        <div class="fact-number">1</div>
                        <div class="fact-text">The project started as a fun experiment</div>
                    </div>

                    <div class="fun-fact">
                        <div class="fact-number">2</div>
                        <div class="fact-text">I initially confused simulation with stimulation 😅</div>
                    </div>

                    <div class="fun-fact">
                        <div class="fact-number">3</div>
                        <div class="fact-text">Building everything from scratch made learning enjoyable</div>
                    </div>

                    <div class="fun-fact">
                        <div class="fact-number">4</div>
                        <div class="fact-text">Writing pure JavaScript made me respect frameworks more</div>
                    </div>

                    <div class="fun-fact">
                        <div class="fact-number">5</div>
                        <div class="fact-text">The desktop manager, window manager, and apps were manually coded first, then automated with tools</div>
                    </div>

                    <div class="disclaimer">
                        <strong>Disclaimer:</strong> Let's not focus on code quality 😄 — it works, but it's not professional-grade code. This was meant to be fun!
                    </div>
                `;
                break;

            case 'limitations':
                content.innerHTML = `
                    <h1>⚠️ Limitations</h1>
                    
                    <div class="limitations-list">
                        <div class="limitation-item">
                            <span class="limit-icon">🌐</span>
                            <span class="limit-text">Runs entirely in the browser</span>
                        </div>
                        <div class="limitation-item">
                            <span class="limit-icon">🔌</span>
                            <span class="limit-text">No real hardware access</span>
                        </div>
                        <div class="limitation-item">
                            <span class="limit-icon">🔒</span>
                            <span class="limit-text">No process isolation</span>
                        </div>
                        <div class="limitation-item">
                            <span class="limit-icon">🔄</span>
                            <span class="limit-text">Data may reset on refresh</span>
                        </div>
                        <div class="limitation-item">
                            <span class="limit-icon">⚡</span>
                            <span class="limit-text">Performance depends on the browser</span>
                        </div>
                    </div>
                `;
                break;

            case 'opensource':
                content.innerHTML = `
                    <h1>💻 Open Source & Contributions</h1>
                    <p class="subtitle">This project is open-source and open to contributions.</p>

                    <h2>📂 Repository</h2>
                    <div class="repo-links">
                        <div class="repo-card">
                            <div class="repo-icon">📦</div>
                            <div class="repo-info">
                                <div class="repo-title">Main Repository</div>
                                <a href="https://github.com/your-username/your-repo" target="_blank" class="repo-link">
                                    👉 https://github.com/your-username/your-repo
                                </a>
                            </div>
                        </div>
                        <div class="repo-card">
                            <div class="repo-icon">🧪</div>
                            <div class="repo-info">
                                <div class="repo-title">Lab / Experimental Repo</div>
                                <a href="https://github.com/your-username/your-lab-repo" target="_blank" class="repo-link">
                                    👉 https://github.com/your-username/your-lab-repo
                                </a>
                            </div>
                        </div>
                    </div>

                    <h2>Contributions are welcome:</h2>
                    <ul class="contribution-list">
                        <li>🐛 Bug fixes</li>
                        <li>🎨 UI improvements</li>
                        <li>📱 New apps</li>
                        <li>⚡ Performance optimizations</li>
                        <li>🏗️ Architecture ideas</li>
                    </ul>

                    <p class="cta">If you're interested, feel free to fork, experiment, and submit pull requests. Let's keep growing this project together 🚀</p>
                `;
                break;

            case 'developer':
                content.innerHTML = `
                    <h1>👨‍💻 Developer Information</h1>
                    
                    <div class="developer-card">
                        <div class="developer-avatar">👨‍💻</div>
                        <div class="developer-info">
                            <h2>Prajen Raj Shakya</h2>
                            <p class="developer-title">Full Stack Developer & Creator of PrajenOS</p>
                        </div>
                    </div>

                    <h2>🔗 Connect with me:</h2>
                    <div class="contact-list">
                        <div class="contact-item">
                            <span class="contact-icon">🐙</span>
                            <div class="contact-info">
                                <div class="contact-label">GitHub</div>
                                <a href="https://gitlab.com/shakyaprajen" target="_blank" class="contact-link">
                                    👉 https://gitlab.com/shakyaprajen
                                </a>
                            </div>
                        </div>
                        <div class="contact-item">
                            <span class="contact-icon">📧</span>
                            <div class="contact-info">
                                <div class="contact-label">Email</div>
                                <a href="mailto:shakyaprajen@gmail.com" class="contact-link">
                                    👉 shakyaprajen@gmail.com
                                </a>
                            </div>
                        </div>
                    </div>

                    <div class="closing-note">
                        <h2>🔚 Closing Note</h2>
                        <p><strong>PrajenOS is not just a project —</strong><br>
                        it's a learning journey, an experiment, and a playground for ideas.</p>
                        <p class="signature">Built with curiosity, patience, a little experimentation, and a lot of JavaScript.</p>
                    </div>
                `;
                break;
        }

        return content;
    }

    rebuild() {
        let aboutBody = document.getElementById('aboutBody');
        if (aboutBody) {
            let newContent = this.content();
            aboutBody.parentNode.replaceChild(newContent, aboutBody);
        }
    }
}