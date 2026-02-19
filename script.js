const jobs = [
    { id: 1, title: 'Frontend Developer', company: 'Tech Corp', location: 'Remote', type: 'Full-time', salary: '$80k - $120k', description: 'Build amazing web applications using React and modern JavaScript.' },
    { id: 2, title: 'Backend Engineer', company: 'StartupXYZ', location: 'San Francisco', type: 'Full-time', salary: '$100k - $150k', description: 'Design and develop scalable backend systems using Node.js and Python.' },
    { id: 3, title: 'UI/UX Designer', company: 'Design Studio', location: 'New York', type: 'Full-time', salary: '$70k - $100k', description: 'Create beautiful and intuitive user interfaces for web and mobile apps.' },
    { id: 4, title: 'Data Analyst', company: 'DataCo', location: 'Remote', type: 'Contract', salary: '$60k - $90k', description: 'Analyze data and provide insights to drive business decisions.' },
    { id: 5, title: 'DevOps Engineer', company: 'CloudTech', location: 'London', type: 'Full-time', salary: '$90k - $130k', description: 'Manage cloud infrastructure and automate deployment processes.' },
    { id: 6, title: 'Product Manager', company: 'InnovateLabs', location: 'Bangalore', type: 'Full-time', salary: '$85k - $115k', description: 'Lead product development and work with cross-functional teams.' },
    { id: 7, title: 'Marketing Intern', company: 'GrowthCo', location: 'Remote', type: 'Internship', salary: '$20k - $30k', description: 'Learn digital marketing and help grow our online presence.' },
    { id: 8, title: 'Full Stack Developer', company: 'WebSolutions', location: 'San Francisco', type: 'Full-time', salary: '$95k - $140k', description: 'Work on both frontend and backend of web applications.' },
    { id: 9, title: 'Content Writer', company: 'MediaHub', location: 'New York', type: 'Part-time', salary: '$40k - $60k', description: 'Create engaging content for blogs, social media, and websites.' },
    { id: 10, title: 'Mobile Developer', company: 'AppMakers', location: 'Remote', type: 'Contract', salary: '$75k - $110k', description: 'Build native mobile apps for iOS and Android platforms.' }
];

let filteredJobs = [...jobs];

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const locationFilter = document.getElementById('locationFilter');
    const typeFilter = document.getElementById('typeFilter');
    const searchBtn = document.getElementById('searchBtn');
    
    searchBtn.onclick = filterJobs;
    searchInput.onkeypress = function(e) {
        if (e.key === 'Enter') filterJobs();
    };
    
    displayJobs(jobs);
});

function filterJobs() {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const location = document.getElementById('locationFilter').value;
    const type = document.getElementById('typeFilter').value;
    
    filteredJobs = jobs.filter(job => {
        const matchSearch = job.title.toLowerCase().includes(search) || 
                          job.company.toLowerCase().includes(search);
        const matchLocation = !location || job.location === location;
        const matchType = !type || job.type === type;
        
        return matchSearch && matchLocation && matchType;
    });
    
    displayJobs(filteredJobs);
}

function displayJobs(jobsList) {
    const grid = document.getElementById('jobsGrid');
    const count = document.getElementById('resultsCount');
    
    count.textContent = `${jobsList.length} job${jobsList.length !== 1 ? 's' : ''} found`;
    
    if (jobsList.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <div style="font-size: 3rem;">🔍</div>
                <p>No jobs found. Try different filters.</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = '';
    
    jobsList.forEach(function(job) {
        const card = document.createElement('div');
        card.className = 'job-card';
        card.onclick = function() {
            showJobDetails(job);
        };
        
        card.innerHTML = `
            <h3>${job.title}</h3>
            <p class="company">🏢 ${job.company}</p>
            <div class="job-meta">
                <span>📍 ${job.location}</span>
                <span>💼 ${job.type}</span>
            </div>
            <p class="salary">💰 ${job.salary}</p>
        `;
        
        grid.appendChild(card);
    });
}

function showJobDetails(job) {
    const modal = document.getElementById('jobModal');
    const details = document.getElementById('jobDetails');
    
    details.innerHTML = `
        <h2>${job.title}</h2>
        <p class="company">🏢 ${job.company}</p>
        <div class="job-info">
            <p><strong>📍 Location:</strong> ${job.location}</p>
            <p><strong>💼 Type:</strong> ${job.type}</p>
            <p><strong>💰 Salary:</strong> ${job.salary}</p>
        </div>
        <div class="job-description">
            <h3>Description</h3>
            <p>${job.description}</p>
        </div>
        <button class="apply-btn" onclick="applyJob('${job.title}')">Apply Now</button>
    `;
    
    modal.style.display = 'flex';
}

function closeModal() {
    document.getElementById('jobModal').style.display = 'none';
}

function applyJob(title) {
    alert(`Application submitted for: ${title}\nWe'll contact you soon!`);
    closeModal();
}

window.onclick = function(e) {
    const modal = document.getElementById('jobModal');
    if (e.target === modal) {
        closeModal();
    }
};
