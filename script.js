// Website Audit Tool - Frontend JavaScript
class WebsiteAuditTool {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.init3DAnimations();
        this.setupMobileMenu();
        this.initScrollAnimations();
    }

    setupEventListeners() {
        // Audit form submission
        const auditForm = document.getElementById('audit-form');
        if (auditForm) {
            auditForm.addEventListener('submit', (e) => this.handleAuditSubmission(e));
        }

        // Start audit button
        const startAuditBtn = document.getElementById('start-audit-btn');
        if (startAuditBtn) {
            startAuditBtn.addEventListener('click', () => this.scrollToAuditForm());
        }

        // Download PDF button
        const downloadPdfBtn = document.getElementById('download-pdf');
        if (downloadPdfBtn) {
            downloadPdfBtn.addEventListener('click', () => this.downloadPDF());
        }

        // Share results button
        const shareResultsBtn = document.getElementById('share-results');
        if (shareResultsBtn) {
            shareResultsBtn.addEventListener('click', () => this.shareResults());
        }

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    init3DAnimations() {
        // 3D Card Tilt Effect
        const cards = document.querySelectorAll('.feature-card, .result-card');
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => this.handle3DTilt(e, card));
            card.addEventListener('mouseleave', () => this.reset3DTilt(card));
        });

        // Floating cards animation enhancement
        const floatingCards = document.querySelectorAll('.floating-cards .card');
        floatingCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 1.5}s`;
            this.addParallaxEffect(card);
        });

        // 3D Form perspective effect
        const auditForm = document.querySelector('.audit-form');
        if (auditForm) {
            this.addForm3DEffect(auditForm);
        }
    }

    handle3DTilt(e, card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        card.style.transition = 'transform 0.1s ease';
    }

    reset3DTilt(card) {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        card.style.transition = 'transform 0.5s ease';
    }

    addParallaxEffect(card) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            card.style.transform = `translateY(${rate}px)`;
        });
    }

    addForm3DEffect(form) {
        form.addEventListener('mousemove', (e) => {
            const rect = form.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 50;
            const rotateY = (centerX - x) / 50;
            
            form.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        form.addEventListener('mouseleave', () => {
            form.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        });
    }

    setupMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });
        }
    }

    initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.feature-card, .result-card, .audit-form-container').forEach(el => {
            observer.observe(el);
        });
    }

    scrollToAuditForm() {
        const auditForm = document.querySelector('.audit-form-section');
        if (auditForm) {
            auditForm.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    async handleAuditSubmission(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const websiteUrl = formData.get('website-url') || document.getElementById('website-url').value;
        
        if (!websiteUrl) {
            this.showNotification('Please enter a valid website URL', 'error');
            return;
        }

        // Validate URL format
        if (!this.isValidUrl(websiteUrl)) {
            this.showNotification('Please enter a valid URL (e.g., https://example.com)', 'error');
            return;
        }

        // Get selected audit options
        const auditOptions = {
            security: document.getElementById('security-check').checked,
            performance: document.getElementById('performance-check').checked,
            seo: document.getElementById('seo-check').checked,
            accessibility: document.getElementById('accessibility-check').checked
        };

        // Show loading overlay
        this.showLoadingOverlay();

        try {
            // Simulate audit process (replace with actual API call)
            const auditResults = await this.runWebsiteAudit(websiteUrl, auditOptions);
            
            // Hide loading overlay
            this.hideLoadingOverlay();
            
            // Display results
            this.displayAuditResults(auditResults);
            
            // Show results section
            this.showResultsSection();
            
            // Scroll to results
            document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
            
        } catch (error) {
            this.hideLoadingOverlay();
            this.showNotification('An error occurred during the audit. Please try again.', 'error');
            console.error('Audit error:', error);
        }
    }

    isValidUrl(string) {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    }

    async runWebsiteAudit(websiteUrl, options) {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Generate mock audit results based on options
        const results = {
            url: websiteUrl,
            timestamp: new Date().toISOString(),
            security: options.security ? this.generateSecurityResults() : null,
            performance: options.performance ? this.generatePerformanceResults() : null,
            seo: options.seo ? this.generateSEOResults() : null,
            accessibility: options.accessibility ? this.generateAccessibilityResults() : null
        };

        return results;
    }

    generateSecurityResults() {
        const score = Math.floor(Math.random() * 40) + 60; // 60-100
        return {
            score: score,
            grade: this.getGrade(score),
            vulnerabilities: [
                {
                    type: 'XSS',
                    severity: 'Medium',
                    description: 'Potential Cross-Site Scripting vulnerability detected',
                    recommendation: 'Implement proper input validation and output encoding'
                },
                {
                    type: 'HTTPS',
                    severity: 'Low',
                    description: 'Website is not using HTTPS',
                    recommendation: 'Enable SSL/TLS certificate and redirect HTTP to HTTPS'
                }
            ],
            headers: {
                'X-Frame-Options': 'Missing',
                'X-Content-Type-Options': 'Missing',
                'Strict-Transport-Security': 'Missing'
            }
        };
    }

    generatePerformanceResults() {
        const score = Math.floor(Math.random() * 30) + 70; // 70-100
        return {
            score: score,
            grade: this.getGrade(score),
            metrics: {
                'First Contentful Paint': '1.2s',
                'Largest Contentful Paint': '2.1s',
                'First Input Delay': '45ms',
                'Cumulative Layout Shift': '0.05'
            },
            recommendations: [
                'Optimize image sizes and use WebP format',
                'Minify CSS and JavaScript files',
                'Enable browser caching',
                'Use a CDN for static assets'
            ]
        };
    }

    generateSEOResults() {
        const score = Math.floor(Math.random() * 35) + 65; // 65-100
        return {
            score: score,
            grade: this.getGrade(score),
            issues: [
                {
                    type: 'Meta Tags',
                    severity: 'Medium',
                    description: 'Missing meta description tag',
                    recommendation: 'Add unique meta description for each page'
                },
                {
                    type: 'Heading Structure',
                    severity: 'Low',
                    description: 'Improper heading hierarchy (H1 → H3)',
                    recommendation: 'Use proper heading structure (H1 → H2 → H3)'
                }
            ],
            suggestions: [
                'Add structured data markup',
                'Optimize page titles',
                'Improve internal linking structure'
            ]
        };
    }

    generateAccessibilityResults() {
        const score = Math.floor(Math.random() * 40) + 60; // 60-100
        return {
            score: score,
            grade: this.getGrade(score),
            issues: [
                {
                    type: 'Alt Text',
                    severity: 'Medium',
                    description: 'Images missing alt text',
                    recommendation: 'Add descriptive alt text for all images'
                },
                {
                    type: 'Color Contrast',
                    severity: 'Low',
                    description: 'Some text has insufficient color contrast',
                    recommendation: 'Ensure text meets WCAG contrast requirements'
                }
            ],
            compliance: {
                'WCAG 2.1 AA': 'Partially Compliant',
                'Screen Reader': 'Good',
                'Keyboard Navigation': 'Good'
            }
        };
    }

    getGrade(score) {
        if (score >= 90) return 'A';
        if (score >= 80) return 'B';
        if (score >= 70) return 'C';
        if (score >= 60) return 'D';
        return 'F';
    }

    displayAuditResults(results) {
        // Display security results
        if (results.security) {
            this.displaySecurityResults(results.security);
        }

        // Display performance results
        if (results.performance) {
            this.displayPerformanceResults(results.performance);
        }

        // Display SEO results
        if (results.seo) {
            this.displaySEOResults(results.seo);
        }

        // Display accessibility results
        if (results.accessibility) {
            this.displayAccessibilityResults(results.accessibility);
        }
    }

    displaySecurityResults(security) {
        const scoreElement = document.getElementById('security-score');
        const contentElement = document.getElementById('security-content');
        
        if (scoreElement && contentElement) {
            scoreElement.textContent = security.score;
            scoreElement.className = `score ${this.getScoreClass(security.score)}`;
            
            let html = `
                <div class="result-summary">
                    <div class="grade-badge ${this.getScoreClass(security.score)}">${security.grade}</div>
                    <p>Security Score: ${security.score}/100</p>
                </div>
                <div class="vulnerabilities">
                    <h4>Vulnerabilities Found:</h4>
                    <ul>`;
            
            security.vulnerabilities.forEach(vuln => {
                html += `
                    <li class="vulnerability ${vuln.severity.toLowerCase()}">
                        <strong>${vuln.type}</strong> (${vuln.severity})
                        <p>${vuln.description}</p>
                        <small><strong>Recommendation:</strong> ${vuln.recommendation}</small>
                    </li>`;
            });
            
            html += `
                    </ul>
                </div>`;
            
            contentElement.innerHTML = html;
        }
    }

    displayPerformanceResults(performance) {
        const scoreElement = document.getElementById('performance-score');
        const contentElement = document.getElementById('performance-content');
        
        if (scoreElement && contentElement) {
            scoreElement.textContent = performance.score;
            scoreElement.className = `score ${this.getScoreClass(performance.score)}`;
            
            let html = `
                <div class="result-summary">
                    <div class="grade-badge ${this.getScoreClass(performance.score)}">${performance.grade}</div>
                    <p>Performance Score: ${performance.score}/100</p>
                </div>
                <div class="metrics">
                    <h4>Core Web Vitals:</h4>
                    <div class="metrics-grid">`;
            
            Object.entries(performance.metrics).forEach(([metric, value]) => {
                html += `
                    <div class="metric">
                        <span class="metric-name">${metric}</span>
                        <span class="metric-value">${value}</span>
                    </div>`;
            });
            
            html += `
                    </div>
                    <h4>Recommendations:</h4>
                    <ul>`;
            
            performance.recommendations.forEach(rec => {
                html += `<li>${rec}</li>`;
            });
            
            html += `
                    </ul>
                </div>`;
            
            contentElement.innerHTML = html;
        }
    }

    displaySEOResults(seo) {
        const scoreElement = document.getElementById('seo-score');
        const contentElement = document.getElementById('seo-content');
        
        if (scoreElement && contentElement) {
            scoreElement.textContent = seo.score;
            scoreElement.className = `score ${this.getScoreClass(seo.score)}`;
            
            let html = `
                <div class="result-summary">
                    <div class="grade-badge ${this.getScoreClass(seo.score)}">${seo.grade}</div>
                    <p>SEO Score: ${seo.score}/100</p>
                </div>
                <div class="seo-issues">
                    <h4>Issues Found:</h4>
                    <ul>`;
            
            seo.issues.forEach(issue => {
                html += `
                    <li class="issue ${issue.severity.toLowerCase()}">
                        <strong>${issue.type}</strong> (${issue.severity})
                        <p>${issue.description}</p>
                        <small><strong>Recommendation:</strong> ${issue.recommendation}</small>
                    </li>`;
            });
            
            html += `
                    </ul>
                    <h4>Suggestions:</h4>
                    <ul>`;
            
            seo.suggestions.forEach(suggestion => {
                html += `<li>${suggestion}</li>`;
            });
            
            html += `
                    </ul>
                </div>`;
            
            contentElement.innerHTML = html;
        }
    }

    displayAccessibilityResults(accessibility) {
        const scoreElement = document.getElementById('accessibility-score');
        const contentElement = document.getElementById('accessibility-content');
        
        if (scoreElement && contentElement) {
            scoreElement.textContent = accessibility.score;
            scoreElement.className = `score ${this.getScoreClass(accessibility.score)}`;
            
            let html = `
                <div class="result-summary">
                    <div class="grade-badge ${this.getScoreClass(accessibility.score)}">${accessibility.grade}</div>
                    <p>Accessibility Score: ${accessibility.score}/100</p>
                </div>
                <div class="accessibility-issues">
                    <h4>Issues Found:</h4>
                    <ul>`;
            
            accessibility.issues.forEach(issue => {
                html += `
                    <li class="issue ${issue.severity.toLowerCase()}">
                        <strong>${issue.type}</strong> (${issue.severity})
                        <p>${issue.description}</p>
                        <small><strong>Recommendation:</strong> ${issue.recommendation}</small>
                    </li>`;
            });
            
            html += `
                    </ul>
                    <h4>Compliance Status:</h4>
                    <div class="compliance-grid">`;
            
            Object.entries(accessibility.compliance).forEach(([standard, status]) => {
                html += `
                    <div class="compliance-item">
                        <span class="standard">${standard}</span>
                        <span class="status ${status.toLowerCase().replace(' ', '-')}">${status}</span>
                    </div>`;
            });
            
            html += `
                    </div>
                </div>`;
            
            contentElement.innerHTML = html;
        }
    }

    getScoreClass(score) {
        if (score >= 90) return 'excellent';
        if (score >= 80) return 'good';
        if (score >= 70) return 'fair';
        if (score >= 60) return 'poor';
        return 'critical';
    }

    showLoadingOverlay() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.style.display = 'flex';
        }
    }

    hideLoadingOverlay() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.style.display = 'none';
        }
    }

    showResultsSection() {
        const resultsSection = document.getElementById('results');
        if (resultsSection) {
            resultsSection.style.display = 'block';
        }
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="close-btn">&times;</button>
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.close-btn');
        closeBtn.addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        });
    }

    async downloadPDF() {
        this.showNotification('Generating PDF report...', 'info');
        
        try {
            // Simulate PDF generation
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Create a mock download
            const link = document.createElement('a');
            link.href = 'data:text/plain;charset=utf-8,Website Audit Report';
            link.download = 'website-audit-report.pdf';
            link.click();
            
            this.showNotification('PDF report downloaded successfully!', 'success');
        } catch (error) {
            this.showNotification('Failed to generate PDF report', 'error');
        }
    }

    shareResults() {
        if (navigator.share) {
            navigator.share({
                title: 'Website Audit Results',
                text: 'Check out my website audit results from AuditPro!',
                url: window.location.href
            });
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(window.location.href).then(() => {
                this.showNotification('Link copied to clipboard!', 'success');
            }).catch(() => {
                this.showNotification('Failed to copy link', 'error');
            });
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WebsiteAuditTool();
});

// Add CSS for notifications
const notificationStyles = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        border-radius: 8px;
        padding: 1rem 1.5rem;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
        border-left: 4px solid #6366f1;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification.error {
        border-left-color: #ef4444;
    }
    
    .notification.success {
        border-left-color: #10b981;
    }
    
    .notification i {
        font-size: 1.2rem;
        color: #6366f1;
    }
    
    .notification.error i {
        color: #ef4444;
    }
    
    .notification.success i {
        color: #10b981;
    }
    
    .notification .close-btn {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: #6b7280;
        margin-left: auto;
    }
    
    .notification .close-btn:hover {
        color: #374151;
    }
    
    .grade-badge {
        display: inline-block;
        padding: 0.25rem 0.75rem;
        border-radius: 0.5rem;
        font-weight: 700;
        font-size: 1.2rem;
        color: white;
        margin-bottom: 1rem;
    }
    
    .grade-badge.excellent { background: #10b981; }
    .grade-badge.good { background: #3b82f6; }
    .grade-badge.fair { background: #f59e0b; }
    .grade-badge.poor { background: #f97316; }
    .grade-badge.critical { background: #ef4444; }
    
    .score.excellent { color: #10b981; }
    .score.good { color: #3b82f6; }
    .score.fair { color: #f59e0b; }
    .score.poor { color: #f97316; }
    .score.critical { color: #ef4444; }
    
    .vulnerability, .issue {
        background: #f9fafb;
        padding: 1rem;
        border-radius: 0.5rem;
        margin-bottom: 1rem;
        border-left: 4px solid #e5e7eb;
    }
    
    .vulnerability.high, .issue.high {
        border-left-color: #ef4444;
        background: #fef2f2;
    }
    
    .vulnerability.medium, .issue.medium {
        border-left-color: #f59e0b;
        background: #fffbeb;
    }
    
    .vulnerability.low, .issue.low {
        border-left-color: #10b981;
        background: #f0fdf4;
    }
    
    .metrics-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1rem;
        margin: 1rem 0;
    }
    
    .metric {
        background: #f9fafb;
        padding: 1rem;
        border-radius: 0.5rem;
        text-align: center;
    }
    
    .metric-name {
        display: block;
        font-weight: 600;
        color: #374151;
        margin-bottom: 0.5rem;
    }
    
    .metric-value {
        font-size: 1.5rem;
        font-weight: 700;
        color: #6366f1;
    }
    
    .compliance-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 1rem;
        margin: 1rem 0;
    }
    
    .compliance-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #f9fafb;
        padding: 1rem;
        border-radius: 0.5rem;
    }
    
    .status.compliant { color: #10b981; }
    .status.partially-compliant { color: #f59e0b; }
    .status.non-compliant { color: #ef4444; }
    
    .animate-in {
        animation: slideInUp 0.6s ease forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

// Inject notification styles
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

