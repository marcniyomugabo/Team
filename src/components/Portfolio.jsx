import React, { useEffect, useMemo, useState } from 'react';

const Portfolio = ({ projects = [] }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTag, setSelectedTag] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeProject, setActiveProject] = useState(null);

  const categories = useMemo(() => {
    const unique = new Set();
    projects.forEach((project) => {
      if (project.category) {
        unique.add(project.category);
      }
    });
    return Array.from(unique);
  }, [projects]);

  const tags = useMemo(() => {
    const unique = new Set();
    projects.forEach((project) => {
      (project.tags || []).forEach((tag) => unique.add(tag));
    });
    return Array.from(unique);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
      const matchesTag = selectedTag === 'all' || (project.tags || []).includes(selectedTag);
      const matchesSearch = term
        ? [project.title, project.description, ...(project.tags || [])]
            .filter(Boolean)
            .some((field) => field.toLowerCase().includes(term))
        : true;
      return matchesCategory && matchesTag && matchesSearch;
    });
  }, [projects, selectedCategory, selectedTag, searchTerm]);

  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      setActiveProject(null);
    }
  };

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="container">
        <div className="section-heading">
          <h2>Our Portfolio</h2>
          <p>Recent projects we're proud to have delivered to our amazing clients.</p>
        </div>

        <div className="section-controls" aria-label="Filter portfolio">
          <div className="control-group">
            <label htmlFor="portfolio-search" className="sr-only">Search projects</label>
            <input
              id="portfolio-search"
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search projects..."
              className="section-search"
            />
          </div>
          <div className="control-selects">
            <label className="sr-only" htmlFor="portfolio-category">Category</label>
            <select
              id="portfolio-category"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="section-select"
            >
              <option value="all">All categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            <label className="sr-only" htmlFor="portfolio-tag">Tag</label>
            <select
              id="portfolio-tag"
              value={selectedTag}
              onChange={(event) => setSelectedTag(event.target.value)}
              className="section-select"
            >
              <option value="all">All tags</option>
              {tags.map((tag) => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="portfolio-grid">
          {filteredProjects.length === 0 && (
            <div className="filter-empty-state">
              <p>No projects match your filters. Try a different combination.</p>
            </div>
          )}
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-category">{project.category}</div>
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="project-tag">{tag}</span>
                  ))}
                </div>
                <button
                  type="button"
                  className="btn-secondary project-cta"
                  onClick={() => setActiveProject(project)}
                >
                  View case study
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          className="project-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.title} case study`}
          onClick={() => setActiveProject(null)}
          onKeyDown={handleKeyDown}
        >
          <div className="project-modal" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="project-modal-close"
              aria-label="Close project details"
              onClick={() => setActiveProject(null)}
            >
              <i className="bi bi-x-lg" aria-hidden="true"></i>
            </button>
            <div className="project-modal-header">
              <div>
                <p className="project-meta">{activeProject.client} · {activeProject.year}</p>
                <h3>{activeProject.title}</h3>
                <p>{activeProject.description}</p>
              </div>
              <span className="project-category-chip">{activeProject.category}</span>
            </div>

            <div className="project-modal-grid">
              <div>
                <h4>Challenge</h4>
                <p>{activeProject.challenge}</p>
              </div>
              <div>
                <h4>Solution</h4>
                <p>{activeProject.solution}</p>
              </div>
            </div>

            {activeProject.results?.length > 0 && (
              <div className="project-results">
                <h4>Impact</h4>
                <ul>
                  {activeProject.results.map((result, index) => (
                    <li key={index}>{result}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeProject.gallery?.length > 0 && (
              <div className="project-gallery">
                {activeProject.gallery.map((image, index) => (
                  <figure key={image}>
                    <img src={image} alt={`${activeProject.title} screen ${index + 1}`} />
                  </figure>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
