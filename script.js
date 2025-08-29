// JavaScript pentru Demo GEO - Generative Engine Optimization

document.addEventListener('DOMContentLoaded', function() {
    console.log('🤖 Demo GEO loaded successfully!');
    initializeGeoDemo();
});

// Inițializarea demonstrației GEO
function initializeGeoDemo() {
    // Smooth scrolling pentru navigare
    initializeSmoothScrolling();
    
    // Evidențiere secțiuni active
    initializeActiveSection();
    
    // Inițializare contoare animate
    initializeAnimatedCounters();
    
    // Adăugare event listeners pentru interactivitate
    addEventListeners();
}

// Smooth scrolling pentru linkurile de navigare
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Evidențiere secțiunea activă în timpul scroll-ului
function initializeActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.style.opacity = '0.7';
            if (link.getAttribute('href') === `#${current}`) {
                link.style.opacity = '1';
                link.style.textDecoration = 'underline';
            } else {
                link.style.textDecoration = 'none';
            }
        });
    });
}

// Animație pentru contoarele de metrici
function initializeAnimatedCounters() {
    const metricValues = document.querySelectorAll('.metric-value');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    metricValues.forEach(metric => {
        observer.observe(metric);
    });
}

// Animare counter individual
function animateCounter(element) {
    const text = element.textContent;
    const number = parseInt(text.match(/\d+/)[0]);
    const suffix = text.replace(/\d+/, '');
    
    let current = 0;
    const increment = number / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= number) {
            current = number;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + suffix;
    }, 30);
}

// Event listeners pentru funcționalități interactive
function addEventListeners() {
    // Listener pentru butoanele de test query
    document.addEventListener('click', function(e) {
        if (e.target.matches('.query-item button')) {
            const queryText = e.target.parentElement.querySelector('.query').textContent;
            testQueryHandler(e.target, queryText);
        }
    });
}

// Afișare/ascundere cod în cardurile de tehnici
function showCode(elementId) {
    const codeBlock = document.getElementById(elementId);
    const button = codeBlock.previousElementSibling;
    
    if (codeBlock.classList.contains('hidden')) {
        codeBlock.classList.remove('hidden');
        button.textContent = 'Ascunde codul';
        codeBlock.style.animation = 'fadeInUp 0.3s ease-out';
    } else {
        codeBlock.classList.add('hidden');
        button.textContent = 'Vezi exemplul de cod';
    }
}

// Testare query-uri GEO
function testQuery(button, queryType) {
    // Simulăm testarea unui query GEO
    button.textContent = 'Se testează...';
    button.disabled = true;
    button.style.opacity = '0.6';
    
    // Simulăm delay pentru procesare
    setTimeout(() => {
        const result = getGeoTestResult(queryType);
        showTestResult(button, result);
    }, 1500);
}

// Handler pentru test query
function testQueryHandler(button, queryText) {
    button.textContent = 'Se testează...';
    button.disabled = true;
    button.classList.add('loading');
    
    // Simulăm procesare AI
    setTimeout(() => {
        const result = analyzeGeoQuery(queryText);
        showQueryTestResult(button, queryText, result);
    }, 2000);
}

// Analiză query pentru GEO
function analyzeGeoQuery(query) {
    const geoOptimizations = [
        'Structured data găsită',
        'Context conversațional detectat',
        'Format FAQ identificat',
        'Entități relevante recunoscute',
        'Informații clare și directe'
    ];
    
    const score = Math.floor(Math.random() * 30) + 70; // Score între 70-100
    const optimizations = geoOptimizations.slice(0, Math.floor(Math.random() * 3) + 2);
    
    return {
        score: score,
        optimizations: optimizations,
        recommendation: score > 85 ? 'Excelent optimizat pentru GEO!' : 'Bun, dar poate fi îmbunătățit'
    };
}

// Afișare rezultat test query
function showQueryTestResult(button, query, result) {
    button.textContent = 'Testat ✓';
    button.disabled = false;
    button.classList.remove('loading');
    button.classList.add('success');
    
    // Creăm elementul pentru rezultat
    const resultDiv = document.createElement('div');
    resultDiv.className = 'test-result';
    resultDiv.innerHTML = `
        <h4>🎯 Rezultat testare GEO</h4>
        <p><strong>Query:</strong> "${query}"</p>
        <p><strong>Score GEO:</strong> ${result.score}/100</p>
        <div class="optimizations">
            <strong>Optimizări detectate:</strong>
            <ul>
                ${result.optimizations.map(opt => `<li>✅ ${opt}</li>`).join('')}
            </ul>
        </div>
        <p><strong>Recomandare:</strong> ${result.recommendation}</p>
    `;
    
    // Inserăm rezultatul după elementul părinte
    const parentElement = button.closest('.query-item');
    parentElement.insertAdjacentElement('afterend', resultDiv);
    
    // Animăm apariția
    resultDiv.style.animation = 'fadeInUp 0.5s ease-out';
    
    // Eliminăm rezultatul precedent dacă există
    const existingResult = parentElement.nextElementSibling;
    if (existingResult && existingResult !== resultDiv && existingResult.classList.contains('test-result')) {
        existingResult.remove();
    }
}

// Obținere rezultat test GEO
function getGeoTestResult(queryType) {
    const results = {
        'geo-definition': {
            found: true,
            source: 'Demonstrația GEO',
            accuracy: 95,
            context: 'Definiție clară și completă găsită în secțiunea principală'
        },
        'geo-techniques': {
            found: true,
            source: 'Secțiunea Tehnici GEO',
            accuracy: 92,
            context: 'Lista completă de tehnici cu exemple practice'
        },
        'geo-timeline': {
            found: true,
            source: 'Secțiunea FAQ',
            accuracy: 88,
            context: 'Informații despre durata implementării în format FAQ'
        }
    };
    
    return results[queryType] || {
        found: false,
        accuracy: 0,
        context: 'Informația nu a fost găsită'
    };
}

// Afișare rezultat test
function showTestResult(button, result) {
    const parentDiv = button.closest('.query-item');
    
    button.textContent = result.found ? 'Găsit ✓' : 'Nu găsit ✗';
    button.disabled = false;
    button.style.opacity = '1';
    
    if (result.found) {
        button.style.background = '#10b981';
        parentDiv.style.borderLeftColor = '#10b981';
        parentDiv.style.background = '#d1fae5';
    } else {
        button.style.background = '#ef4444';
        parentDiv.style.borderLeftColor = '#ef4444';
        parentDiv.style.background = '#fee2e2';
    }
    
    // Adăugăm tooltip cu detalii
    button.title = result.found ? 
        `Găsit în: ${result.source} (Acuratețe: ${result.accuracy}%)` : 
        'Informația nu a fost găsită în conținutul optimizat GEO';
}

// Simulator de răspuns GEO
function simulateGeoResponse() {
    const queryInput = document.getElementById('test-query');
    const resultDiv = document.getElementById('simulation-result');
    const query = queryInput.value.trim();
    
    if (!query) {
        alert('Te rog introdu o întrebare pentru testare!');
        return;
    }
    
    // Afișăm loading
    resultDiv.classList.remove('hidden');
    resultDiv.innerHTML = `
        <div class="loading-animation">
            <h4>🤖 AI Engine procesează query-ul...</h4>
            <p>Se analizează conținutul pentru răspuns relevant...</p>
        </div>
    `;
    
    // Simulăm procesarea AI
    setTimeout(() => {
        const response = generateGeoResponse(query);
        displaySimulationResult(resultDiv, query, response);
    }, 2500);
}

// Generare răspuns GEO simulat
function generateGeoResponse(query) {
    // Analiza query-ului pentru răspuns relevant
    const lowercaseQuery = query.toLowerCase();
    let response = {};
    
    if (lowercaseQuery.includes('geo') || lowercaseQuery.includes('generative engine optimization')) {
        response = {
            found: true,
            confidence: 95,
            answer: 'Generative Engine Optimization (GEO) este procesul de optimizare a conținutului web pentru motoarele de căutare bazate pe AI. Spre deosebire de SEO tradițional care se concentrează pe ranking-uri, GEO optimizează pentru răspunsuri directe generate de AI.',
            sources: ['Demo GEO - Secțiunea principală', 'Comparație SEO vs GEO'],
            techniques: ['Structured Data (Schema.org)', 'Format conversațional', 'FAQ structurat']
        };
    } else if (lowercaseQuery.includes('seo') || lowercaseQuery.includes('optimizare')) {
        response = {
            found: true,
            confidence: 88,
            answer: 'Optimizarea pentru motoarele de căutare evoluează către GEO (Generative Engine Optimization). Tehnicile includ: structured data, context conversațional, format FAQ și informații clare și directe.',
            sources: ['Secțiunea Tehnici GEO'],
            techniques: ['Context conversațional', 'Structured data', 'Entități și relații']
        };
    } else if (lowercaseQuery.includes('test') || lowercaseQuery.includes('măsur')) {
        response = {
            found: true,
            confidence: 90,
            answer: 'Testarea GEO se realizează prin query-uri directe în ChatGPT, Claude, Gemini și monitorizarea mențiunilor în răspunsurile AI. Instrumentele includ: Perplexity.ai pentru surse, Rich Results Test pentru structured data.',
            sources: ['Secțiunea Testare GEO'],
            techniques: ['Test cu AI Chatbots', 'Monitorizare mențiuni', 'Validare structured data']
        };
    } else {
        response = {
            found: false,
            confidence: 0,
            answer: 'Scuze, nu am găsit informații specifice pentru această întrebare în conținutul optimizat GEO. Te rog reformulează întrebarea sau întreabă despre GEO, tehnici de optimizare sau testare.',
            sources: [],
            techniques: []
        };
    }
    
    return response;
}

// Afișare rezultat simulare
function displaySimulationResult(container, query, response) {
    const confidenceColor = response.confidence > 80 ? '#10b981' : response.confidence > 50 ? '#f59e0b' : '#ef4444';
    
    container.innerHTML = `
        <div class="simulation-response">
            <h4>🎯 Răspuns AI Simulat</h4>
            <div class="query-display">
                <strong>Întrebare:</strong> "${query}"
            </div>
            
            <div class="confidence-meter">
                <strong>Confidence Score:</strong> 
                <span style="color: ${confidenceColor}; font-weight: bold;">${response.confidence}%</span>
                <div class="confidence-bar">
                    <div class="confidence-fill" style="width: ${response.confidence}%; background: ${confidenceColor};"></div>
                </div>
            </div>
            
            <div class="ai-response">
                <h5>📝 Răspuns:</h5>
                <p>${response.answer}</p>
            </div>
            
            ${response.sources.length > 0 ? `
                <div class="sources-section">
                    <h5>📚 Surse utilizate:</h5>
                    <ul>
                        ${response.sources.map(source => `<li>${source}</li>`).join('')}
                    </ul>
                </div>
            ` : ''}
            
            ${response.techniques.length > 0 ? `
                <div class="techniques-used">
                    <h5>🛠️ Tehnici GEO detectate:</h5>
                    <div class="technique-tags">
                        ${response.techniques.map(tech => `<span class="technique-tag">${tech}</span>`).join('')}
                    </div>
                </div>
            ` : ''}
            
            <div class="test-conclusion">
                <h5>💡 Concluzie:</h5>
                <p>${response.found ? 
                    'Conținutul este bine optimizat pentru GEO! AI-ul a găsit informații relevante și structurate.' : 
                    'Conținutul necesită optimizare GEO pentru această întrebare. Consideră adăugarea informațiilor relevante în format optimizat.'
                }</p>
            </div>
        </div>
    `;
    
    // Adăugăm stiluri pentru elementele noi
    addSimulationStyles();
}

// Adăugare stiluri pentru simulare
function addSimulationStyles() {
    if (document.getElementById('simulation-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'simulation-styles';
    style.textContent = `
        .simulation-response {
            background: rgba(255, 255, 255, 0.95);
            padding: 2rem;
            border-radius: 8px;
            border: 2px solid #10b981;
        }
        
        .query-display {
            background: #f3f4f6;
            padding: 1rem;
            border-radius: 6px;
            margin: 1rem 0;
            border-left: 3px solid #3b82f6;
        }
        
        .confidence-meter {
            margin: 1.5rem 0;
        }
        
        .confidence-bar {
            width: 100%;
            height: 8px;
            background: #e5e7eb;
            border-radius: 4px;
            margin-top: 0.5rem;
            overflow: hidden;
        }
        
        .confidence-fill {
            height: 100%;
            transition: width 1s ease-out;
            border-radius: 4px;
        }
        
        .ai-response {
            background: #eff6ff;
            padding: 1.5rem;
            border-radius: 6px;
            margin: 1.5rem 0;
            border-left: 3px solid #3b82f6;
        }
        
        .sources-section {
            background: #f0fdf4;
            padding: 1.5rem;
            border-radius: 6px;
            margin: 1.5rem 0;
            border-left: 3px solid #10b981;
        }
        
        .sources-section ul {
            margin-top: 0.5rem;
            padding-left: 1.5rem;
        }
        
        .techniques-used {
            margin: 1.5rem 0;
        }
        
        .technique-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-top: 0.5rem;
        }
        
        .technique-tag {
            background: #10b981;
            color: white;
            padding: 0.4rem 0.8rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 500;
        }
        
        .test-conclusion {
            background: #fefce8;
            padding: 1.5rem;
            border-radius: 6px;
            margin-top: 1.5rem;
            border-left: 3px solid #f59e0b;
        }
        
        .loading-animation {
            text-align: center;
            padding: 2rem;
        }
        
        .loading-animation h4 {
            color: #3b82f6;
            margin-bottom: 1rem;
        }
    `;
    
    document.head.appendChild(style);
}

// Funcție pentru demonstrația live de GEO
function demonstrateGeoLive() {
    console.log('🎯 GEO Demo Features:');
    console.log('✅ Structured Data (JSON-LD)');
    console.log('✅ Conversational Context');
    console.log('✅ FAQ Format');
    console.log('✅ Clear Information Architecture');
    console.log('✅ Entity Recognition');
    console.log('✅ Interactive Testing');
}

// Export funcții pentru debugging
window.geoDemo = {
    testQuery,
    simulateGeoResponse,
    demonstrateGeoLive,
    showCode
};

// Inițializare completă
console.log('🚀 GEO Demo inițializat cu succes!');
console.log('📊 Pentru testare, folosește funcțiile din window.geoDemo');
demonstrateGeoLive();
