// Search functionality for Practical AI Workflows
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchSuggestions = document.getElementById('searchSuggestions');
    const searchButton = document.getElementById('searchButton');

    // Article data for search
    const articles = [
        {
            title: "How to Use AI to Automate Email Drafts (Beginner Guide)",
            url: "beginner-guide.html",
            description: "A step-by-step explanation of how AI can help draft emails faster, when to use it, and when manual writing is still better.",
            tags: ["email", "automation", "beginner", "communication", "writing"]
        },
        {
            title: "AI for Meeting Summaries",
            url: "meeting-summaries.html",
            description: "How to use AI tools to automatically summarize meetings, capture key points, and create actionable notes.",
            tags: ["meetings", "summaries", "productivity", "notes", "transcription"]
        },
        {
            title: "AI-Assisted Content Creation",
            url: "content-creation.html",
            description: "How to use AI tools to help create blog posts, articles, and written content while maintaining your unique voice.",
            tags: ["content", "writing", "blogging", "creation", "articles"]
        },
        {
            title: "AI for Data Analysis and Insights",
            url: "data-analysis.html",
            description: "How to use AI tools to analyze spreadsheets, identify trends, and extract insights from data.",
            tags: ["data", "analysis", "spreadsheets", "insights", "statistics"]
        },
        {
            title: "AI for Social Media Management",
            url: "social-media.html",
            description: "How to use AI tools to schedule posts, generate content ideas, and analyze social media performance.",
            tags: ["social media", "marketing", "content", "scheduling", "analytics"]
        },
        {
            title: "AI for Customer Service Support",
            url: "customer-service.html",
            description: "How to use AI tools to handle customer inquiries, generate responses, and improve support quality.",
            tags: ["customer service", "support", "communication", "responses", "business"]
        },
        {
            title: "AI for Project Management",
            url: "project-management.html",
            description: "How to use AI tools to plan projects, track progress, identify risks, and manage team tasks.",
            tags: ["project management", "planning", "tasks", "teams", "productivity"]
        },
        {
            title: "AI for Learning and Studying",
            url: "learning.html",
            description: "How to use AI tools to improve study habits, create learning plans, and master new subjects.",
            tags: ["learning", "studying", "education", "study plans", "knowledge"]
        },
        {
            title: "AI for Creative Tasks",
            url: "creative-tasks.html",
            description: "How to use AI tools to enhance creativity, generate ideas, and overcome creative blocks.",
            tags: ["creativity", "ideas", "design", "writing", "art"]
        },
        {
            title: "AI for Personal Finance",
            url: "personal-finance.html",
            description: "How to use AI tools to track expenses, create budgets, analyze spending patterns.",
            tags: ["finance", "budgeting", "expenses", "money", "tracking"]
        },
        {
            title: "AI for Travel Planning",
            url: "travel-planning.html",
            description: "How to use AI tools to plan trips, find deals, create itineraries, and make travel arrangements.",
            tags: ["travel", "planning", "itineraries", "booking", "vacation"]
        },
        {
            title: "AI for Cooking and Recipes",
            url: "cooking-recipes.html",
            description: "How to use AI tools to find recipes, plan meals, create shopping lists, and improve cooking skills.",
            tags: ["cooking", "recipes", "meals", "food", "kitchen"]
        },
        {
            title: "Simple AI Workflow for Task Planning",
            url: "task-planning.html",
            description: "This guide explains how individuals use AI tools for daily planning without sharing sensitive data.",
            tags: ["tasks", "planning", "productivity", "organization", "daily"]
        },
        {
            title: "AI Automation Mistakes Beginners Should Avoid",
            url: "ai-mistakes.html",
            description: "Common errors people make when starting with AI tools, including privacy risks and unrealistic expectations.",
            tags: ["mistakes", "beginner", "errors", "privacy", "learning"]
        },
        {
            title: "Using AI for Research Summaries Without Losing Depth",
            url: "research-summaries.html",
            description: "How to leverage AI for condensing long articles or reports while ensuring you don't miss important details.",
            tags: ["research", "summaries", "analysis", "reading", "information"]
        }
    ];

    let currentFocus = -1;

    // Search function
    function performSearch(query) {
        if (!query.trim()) {
            searchSuggestions.classList.remove('show');
            searchSuggestions.innerHTML = '';
            return;
        }

        const results = articles.filter(article => {
            const titleMatch = article.title.toLowerCase().includes(query.toLowerCase());
            const descMatch = article.description.toLowerCase().includes(query.toLowerCase());
            const tagMatch = article.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()));
            return titleMatch || descMatch || tagMatch;
        });

        displayResults(results, query);
    }

    // Display search results
    function displayResults(results, query) {
        if (results.length === 0) {
            searchSuggestions.innerHTML = '<div class="search-item no-results">No articles found matching your search.</div>';
            searchSuggestions.classList.add('show');
            return;
        }

        const html = results.map((article, index) => `
            <div class="search-item" data-index="${index}" data-url="${article.url}">
                <div class="search-title">${highlightMatch(article.title, query)}</div>
                <div class="search-description">${highlightMatch(article.description, query)}</div>
                <div class="search-tags">${article.tags.slice(0, 3).join(', ')}</div>
            </div>
        `).join('');

        searchSuggestions.innerHTML = html;
        searchSuggestions.classList.add('show');
    }

    // Highlight matching text
    function highlightMatch(text, query) {
        if (!query) return text;
        const regex = new RegExp(`(${query})`, 'gi');
        return text.replace(regex, '<mark>$1</mark>');
    }

    // Event listeners
    searchInput.addEventListener('input', function(e) {
        const query = e.target.value;
        performSearch(query);
    });

    searchInput.addEventListener('keydown', function(e) {
        const items = searchSuggestions.querySelectorAll('.search-item:not(.no-results)');

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            currentFocus = currentFocus < items.length - 1 ? currentFocus + 1 : 0;
            updateFocus(items);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            currentFocus = currentFocus > 0 ? currentFocus - 1 : items.length - 1;
            updateFocus(items);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (currentFocus >= 0 && items[currentFocus]) {
                items[currentFocus].click();
            } else if (searchInput.value.trim()) {
                performSearch(searchInput.value.trim());
            }
        } else if (e.key === 'Escape') {
            searchSuggestions.innerHTML = '';
            currentFocus = -1;
        }
    });

    searchButton.addEventListener('click', function() {
        performSearch(searchInput.value);
    });

    // Handle clicks on search results
    searchSuggestions.addEventListener('click', function(e) {
        const searchItem = e.target.closest('.search-item');
        if (searchItem && !searchItem.classList.contains('no-results')) {
            const url = searchItem.dataset.url;
            window.location.href = url;
        }
    });

    // Update focus styling
    function updateFocus(items) {
        items.forEach((item, index) => {
            if (index === currentFocus) {
                item.classList.add('focused');
            } else {
                item.classList.remove('focused');
            }
        });
    }

    // Close suggestions when clicking outside
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
            searchSuggestions.innerHTML = '';
            currentFocus = -1;
        }
    });
});