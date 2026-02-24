import React, { useMemo, useState } from 'react';

const Services = ({ services = [] }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = useMemo(() => {
    const unique = new Set();
    services.forEach((service) => {
      if (service.category) {
        unique.add(service.category);
      }
    });
    return Array.from(unique);
  }, [services]);

  const filteredServices = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return services.filter((service) => {
      const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
      const matchesSearch = term
        ? [service.title, service.description, service.meta]
            .filter(Boolean)
            .some((field) => field.toLowerCase().includes(term))
        : true;
      return matchesCategory && matchesSearch;
    });
  }, [services, selectedCategory, searchTerm]);

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-heading">
          <h2>Our Services</h2>
          <p>Everything you need to take your brand online and make it look professional.</p>
        </div>

        <div className="section-controls" aria-label="Filter services">
          <div className="control-group">
            <label htmlFor="services-search" className="sr-only">Search services</label>
            <input
              id="services-search"
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search services..."
              className="section-search"
            />
          </div>
          <div className="filter-pills" role="listbox" aria-label="Service categories">
            {['all', ...categories].map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-pill ${selectedCategory === category ? 'filter-pill--active' : ''}`}
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
              >
                {category === 'all' ? 'All' : category.replace(/(^.|-.)/g, (match) => match.replace('-', ' ').toUpperCase())}
              </button>
            ))}
          </div>
        </div>

        <div className="services-grid">
          {filteredServices.length === 0 && (
            <div className="filter-empty-state">
              <p>No services match your search. Try adjusting the filters.</p>
            </div>
          )}
          {filteredServices.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-tag">{service.tag}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-meta">{service.meta}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
