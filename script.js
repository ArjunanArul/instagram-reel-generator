/**
 * Instagram Reel Title Generator
 * Generates controversial, hooky, and catchy titles for Instagram reels
 * based on video briefs and creates downloadable variations
 */

class ReelTitleGenerator {
    constructor() {
        this.videoFile = null;
        this.videoElement = null;
        this.brief = '';
        this.generatedTitles = [];
        this.selectedTitles = [];
        
        this.initializeEventListeners();
    }

    /**
     * Initialize all event listeners for the application
     */
    initializeEventListeners() {
        // Video upload handling
        const uploadArea = document.getElementById('uploadArea');
        const videoInput = document.getElementById('videoInput');

        uploadArea.addEventListener('dragover', this.handleDragOver.bind(this));
        uploadArea.addEventListener('drop', this.handleDrop.bind(this));
        uploadArea.addEventListener('click', () => videoInput.click());
        videoInput.addEventListener('change', this.handleVideoSelect.bind(this));

        // Brief input handling
        const briefInput = document.getElementById('briefInput');
        briefInput.addEventListener('input', (e) => {
            this.brief = e.target.value;
        });
    }

    /**
     * Handle drag and drop events for video upload
     */
    handleDragOver(e) {
        e.preventDefault();
        e.currentTarget.classList.add('dragover');
    }

    /**
     * Handle video file drop
     */
    handleDrop(e) {
        e.preventDefault();
        e.currentTarget.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0 && files[0].type.startsWith('video/')) {
            this.handleVideoFile(files[0]);
        }
    }

    /**
     * Handle video file selection from input
     */
    handleVideoSelect(e) {
        const file = e.target.files[0];
        if (file && file.type.startsWith('video/')) {
            this.handleVideoFile(file);
        }
    }

    /**
     * Process the selected video file
     */
    handleVideoFile(file) {
        this.videoFile = file;
        
        // Create video preview
        const videoPreview = document.getElementById('videoPreview');
        const uploadArea = document.getElementById('uploadArea');
        const briefSection = document.getElementById('briefSection');
        
        this.videoElement = document.getElementById('videoElement');
        this.videoElement.src = URL.createObjectURL(file);
        
        uploadArea.style.display = 'none';
        videoPreview.style.display = 'block';
        briefSection.style.display = 'block';
        
        // Reset previous results
        this.resetResults();
    }

    /**
     * Remove the uploaded video
     */
    removeVideo() {
        this.videoFile = null;
        this.videoElement = null;
        
        const videoPreview = document.getElementById('videoPreview');
        const uploadArea = document.getElementById('uploadArea');
        const briefSection = document.getElementById('briefSection');
        
        videoPreview.style.display = 'none';
        uploadArea.style.display = 'block';
        briefSection.style.display = 'none';
        
        this.resetResults();
    }

    /**
     * Reset all generated results
     */
    resetResults() {
        this.generatedTitles = [];
        this.selectedTitles = [];
        
        document.getElementById('titlesSection').style.display = 'none';
        document.getElementById('variationsSection').style.display = 'none';
    }

    /**
     * Generate titles based on the brief using OpenAI API
     */
    async generateTitles() {
        if (!this.brief.trim()) {
            alert('Please provide a brief description of your reel first.');
            return;
        }

        this.showLoading(true);
        
        try {
            // Try OpenAI API first
            const response = await fetch('/api/generate-titles', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    brief: this.brief,
                    videoType: 'trail'
                })
            });

            if (response.ok) {
                const data = await response.json();
                this.generatedTitles = data.titles;
                this.displayTitles();
            } else {
                // Fallback to local generation if API fails
                console.warn('OpenAI API failed, using fallback titles');
                this.generatedTitles = this.createTitles(this.brief);
                this.displayTitles();
            }
        } catch (error) {
            console.error('Error generating titles:', error);
            // Fallback to local generation
            this.generatedTitles = this.createTitles(this.brief);
            this.displayTitles();
        } finally {
            this.showLoading(false);
        }
    }

    /**
     * Create title variations based on the brief
     */
    createTitles(brief) {
        const titles = [];
        
        // Controversial titles (create drama/curiosity)
        const controversialTemplates = [
            "This Will SHOCK You",
            "You Won't BELIEVE This",
            "The TRUTH About...",
            "Why This Is WRONG",
            "This Changes EVERYTHING",
            "The Dark Side Of...",
            "What They Don't Tell You",
            "This Is INSANE",
            "The REAL Story",
            "Why This Matters NOW"
        ];

        // Hooky titles (create urgency/interest)
        const hookyTemplates = [
            "Stop What You're Doing",
            "You Need To See This",
            "This Is Life Changing",
            "Watch Before It's Gone",
            "The Secret Nobody Knows",
            "This Will Blow Your Mind",
            "The Hidden Truth",
            "Why Everyone's Talking",
            "The Game Changer",
            "This Is Revolutionary"
        ];

        // Catchy titles (relatable/fun)
        const catchyTemplates = [
            "When Life Gives You...",
            "The Perfect Solution",
            "This Is How You...",
            "The Ultimate Guide",
            "Transform Your Life",
            "The Magic Moment",
            "This Is Everything",
            "The Perfect Match",
            "This Is The Way",
            "The Best Kept Secret"
        ];

        // Generate variations based on brief keywords
        const keywords = this.extractKeywords(brief);
        
        // Controversial variation
        const controversialTitle = this.createVariation(controversialTemplates, keywords);
        titles.push({
            text: controversialTitle,
            type: 'controversial',
            id: 1
        });

        // Hooky variation
        const hookyTitle = this.createVariation(hookyTemplates, keywords);
        titles.push({
            text: hookyTitle,
            type: 'hooky',
            id: 2
        });

        // Catchy variation
        const catchyTitle = this.createVariation(catchyTemplates, keywords);
        titles.push({
            text: catchyTitle,
            type: 'catchy',
            id: 3
        });

        // Additional variation based on brief content
        const customTitle = this.createCustomTitle(brief, keywords);
        titles.push({
            text: customTitle,
            type: 'catchy',
            id: 4
        });

        return titles;
    }

    /**
     * Extract relevant keywords from the brief
     */
    extractKeywords(brief) {
        const words = brief.toLowerCase().split(' ');
        const keywords = words.filter(word => 
            word.length > 3 && 
            !['this', 'that', 'with', 'from', 'they', 'have', 'will', 'been', 'were', 'your', 'them', 'their'].includes(word)
        );
        return keywords.slice(0, 5);
    }

    /**
     * Create a title variation using templates and keywords
     */
    createVariation(templates, keywords) {
        const template = templates[Math.floor(Math.random() * templates.length)];
        const keyword = keywords[Math.floor(Math.random() * keywords.length)] || 'adventure';
        
        // Replace placeholders or add keywords
        if (template.includes('...')) {
            return template.replace('...', keyword.charAt(0).toUpperCase() + keyword.slice(1));
        } else if (template.includes('This')) {
            return template.replace('This', keyword.charAt(0).toUpperCase() + keyword.slice(1));
        } else {
            return template;
        }
    }

    /**
     * Create a custom title based on the brief content
     */
    createCustomTitle(brief, keywords) {
        const actionWords = ['discover', 'explore', 'experience', 'witness', 'uncover', 'reveal', 'master', 'conquer'];
        const action = actionWords[Math.floor(Math.random() * actionWords.length)];
        const keyword = keywords[Math.floor(Math.random() * keywords.length)] || 'adventure';
        
        return `${action.charAt(0).toUpperCase() + action.slice(1)} ${keyword.charAt(0).toUpperCase() + keyword.slice(1)}`;
    }

    /**
     * Display generated titles
     */
    displayTitles() {
        const titlesSection = document.getElementById('titlesSection');
        const titlesGrid = document.getElementById('titlesGrid');
        
        titlesGrid.innerHTML = '';
        
        this.generatedTitles.forEach(title => {
            const titleCard = document.createElement('div');
            titleCard.className = 'title-card';
            titleCard.onclick = () => this.toggleTitleSelection(title);
            
            titleCard.innerHTML = `
                <div class="title-text">${title.text}</div>
                <span class="title-type ${title.type}">${title.type}</span>
            `;
            
            titlesGrid.appendChild(titleCard);
        });
        
        titlesSection.style.display = 'block';
    }

    /**
     * Toggle title selection
     */
    toggleTitleSelection(title) {
        const titleCard = event.currentTarget;
        const isSelected = titleCard.classList.contains('selected');
        
        if (isSelected) {
            titleCard.classList.remove('selected');
            this.selectedTitles = this.selectedTitles.filter(t => t.id !== title.id);
        } else {
            titleCard.classList.add('selected');
            this.selectedTitles.push(title);
        }
        
        // Show variations section if titles are selected
        if (this.selectedTitles.length > 0) {
            this.createVideoVariations();
        } else {
            document.getElementById('variationsSection').style.display = 'none';
        }
    }

    /**
     * Create video variations with selected titles
     */
    createVideoVariations() {
        const variationsSection = document.getElementById('variationsSection');
        const variationsGrid = document.getElementById('variationsGrid');
        
        variationsGrid.innerHTML = '';
        
        this.selectedTitles.forEach(title => {
            const variationCard = document.createElement('div');
            variationCard.className = 'variation-card';
            
            variationCard.innerHTML = `
                <div class="variation-title">${title.text}</div>
                <button class="download-btn" onclick="titleGenerator.downloadVariation('${title.text}')">
                    📥 Download Video
                </button>
            `;
            
            variationsGrid.appendChild(variationCard);
        });
        
        variationsSection.style.display = 'block';
    }

    /**
     * Download video variation with title overlay
     */
    downloadVariation(titleText) {
        if (!this.videoElement) {
            alert('No video available for download.');
            return;
        }

        // Create canvas for video processing
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // Set canvas size to video dimensions
        canvas.width = this.videoElement.videoWidth || 1080;
        canvas.height = this.videoElement.videoHeight || 1920;
        
        // Draw video frame
        ctx.drawImage(this.videoElement, 0, 0, canvas.width, canvas.height);
        
        // Add title overlay
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, canvas.width, 150);
        
        ctx.fillStyle = 'white';
        ctx.font = 'bold 48px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Split title into multiple lines if needed
        const words = titleText.split(' ');
        const lines = [];
        let currentLine = '';
        
        words.forEach(word => {
            if (currentLine.length + word.length < 20) {
                currentLine += (currentLine ? ' ' : '') + word;
            } else {
                lines.push(currentLine);
                currentLine = word;
            }
        });
        if (currentLine) lines.push(currentLine);
        
        // Draw title lines
        lines.forEach((line, index) => {
            const y = 75 + (index - (lines.length - 1) / 2) * 60;
            ctx.fillText(line, canvas.width / 2, y);
        });
        
        // Convert to blob and download
        canvas.toBlob(blob => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `reel_${titleText.replace(/[^a-zA-Z0-9]/g, '_')}.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        });
    }

    /**
     * Generate trending hashtags for Instagram
     */
    async generateHashtags() {
        try {
            const response = await fetch('/api/trending-hashtags');
            if (response.ok) {
                const data = await response.json();
                this.displayHashtags(data.hashtags);
            } else {
                throw new Error('Failed to fetch hashtags');
            }
        } catch (error) {
            console.error('Error generating hashtags:', error);
            // Fallback hashtags
            this.displayHashtags('#trail #adventure #outdoors #explore #nature #hiking #mountain #biking #viral #trending');
        }
    }

    /**
     * Display generated hashtags
     */
    displayHashtags(hashtags) {
        const hashtagsContainer = document.getElementById('hashtagsContainer');
        const hashtagList = hashtags.split(' ').filter(tag => tag.startsWith('#'));
        
        let hashtagsHTML = '<div class="hashtags-list">';
        hashtagList.forEach(tag => {
            hashtagsHTML += `<span class="hashtag">${tag}</span>`;
        });
        hashtagsHTML += '</div>';
        hashtagsHTML += '<button class="copy-hashtags-btn" onclick="titleGenerator.copyHashtags()">📋 Copy All Hashtags</button>';
        
        hashtagsContainer.innerHTML = hashtagsHTML;
    }

    /**
     * Copy hashtags to clipboard
     */
    copyHashtags() {
        const hashtagsContainer = document.getElementById('hashtagsContainer');
        const hashtags = Array.from(hashtagsContainer.querySelectorAll('.hashtag'))
            .map(tag => tag.textContent)
            .join(' ');
        
        navigator.clipboard.writeText(hashtags).then(() => {
            const copyBtn = hashtagsContainer.querySelector('.copy-hashtags-btn');
            copyBtn.textContent = '✅ Copied!';
            setTimeout(() => {
                copyBtn.textContent = '📋 Copy All Hashtags';
            }, 2000);
        });
    }

    /**
     * Show/hide loading overlay
     */
    showLoading(show) {
        const loadingOverlay = document.getElementById('loadingOverlay');
        loadingOverlay.style.display = show ? 'flex' : 'none';
    }
}

// Initialize the application
const titleGenerator = new ReelTitleGenerator();

// Global functions for HTML onclick handlers
function removeVideo() {
    titleGenerator.removeVideo();
}

function generateTitles() {
    titleGenerator.generateTitles();
}
