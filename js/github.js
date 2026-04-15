/**
 * Módulo para cargar y mostrar proyectos de GitHub
 */

const GITHUB_CONFIG = {
    username: 'Nadiizz',
    repos: ['SLOT_MACHINE-', 'Catalyst', 'Proyecto-Gestion-De-Tickets'],
    containerId: 'githubProjects'
};

const LANGUAGE_COLORS = {
    'HTML': '#e34c26',
    'CSS': '#563d7c',
    'JavaScript': '#f1e05a',
    'Python': '#3776ab'
};

function getLanguageColor(language) {
    return LANGUAGE_COLORS[language] || '#1e3a5f';
}

function createProjectCard(repoData) {
    const language = repoData.language || 'Desconocido';
    const languageColor = getLanguageColor(language);
    const stars = repoData.stargazers_count || 0;
    const description = repoData.description || 'Sin descripción';
    const repoName = repoData.name;

    const card = document.createElement('a');
    card.href = repoData.html_url;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.className = 'project-card';
    card.innerHTML = `
        <div class="project-header">
            <i class="fas fa-code-branch"></i>
            <span class="repo-name">${repoName}</span>
        </div>
        <div class="project-body">
            <p class="description">${description}</p>
            <div class="project-footer">
                <div class="language" style="background-color: ${languageColor}">
                    <span class="lang-dot"></span>
                    ${language}
                </div>
                <div class="stars">
                    <i class="fas fa-star"></i>
                    ${stars}
                </div>
            </div>
        </div>
    `;

    return card;
}

async function fetchRepoData(username, repo) {
    const url = `https://api.github.com/repos/${username}/${repo}`;
    
    const response = await fetch(url, {
        headers: {
            'Accept': 'application/vnd.github.v3+json'
        }
    });

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    
    if (data.message && data.message.includes('Not Found')) {
        throw new Error('Repo no encontrado');
    }

    return data;
}

async function loadGitHubProjects() {
    const container = document.getElementById(GITHUB_CONFIG.containerId);
    
    if (!container) {
        return;
    }

    let projectsLoaded = 0;
    container.innerHTML = '';

    for (const repo of GITHUB_CONFIG.repos) {
        try {
            const repoData = await fetchRepoData(GITHUB_CONFIG.username, repo);
            const card = createProjectCard(repoData);
            container.appendChild(card);
            projectsLoaded++;
            
        } catch (error) {
            // Error silencioso, continúa con el siguiente repo
        }
    }

    if (projectsLoaded === 0) {
        container.innerHTML = `
            <div class="project-card-loading" style="color: #e53e3e;">
                <i class="fas fa-exclamation-circle"></i> 
                No se pudieron cargar los repositorios. 
                <br><small>Abre la consola (F12) para ver detalles del error.</small>
            </div>
        `;
    }
}

document.addEventListener('DOMContentLoaded', loadGitHubProjects);
