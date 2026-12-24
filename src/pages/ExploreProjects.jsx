import { useState } from 'react'
import projects from '../data/projects'

function ExploreProjects() {
    const [search, setSearch] = useState('')

    const filteredProjects = projects.filter((project) =>
        project.title.toLowerCase().includes(search.toLowerCase()) ||
        project.category.toLowerCase().includes(search.toLowerCase()) ||
        project.skills.some((skill) =>
            skill.toLowerCase().includes(search.toLowerCase())
        )
    )

    return (
        <section className="explore-page">

            <div className="explore-header">
                <h1>Discover Projects</h1>
                <p>
                    Find exciting projects and connect with student creators.
                </p>

                <input
                    type="text"
                    placeholder="Search projects, skills or technologies..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="search-input"
                />
            </div>

            <div className="projects-container">

                {filteredProjects.length > 0 ? (
                    filteredProjects.map((project) => (
                        <div className="project-card" key={project.id}>

                            <span className="project-category">
                                {project.category}
                            </span>

                            <h2>{project.title}</h2>

                            <p>{project.description}</p>

                            <div className="project-skills">
                                {project.skills.map((skill) => (
                                    <span key={skill}>{skill}</span>
                                ))}
                            </div>

                            <div className="project-info">
                                <span>👤 {project.author}</span>
                                <span>👥 {project.teamSize}</span>
                            </div>

                            <button className="primary-btn">
                                Join Project →
                            </button>

                        </div>
                    ))
                ) : (
                    <p>No projects found.</p>
                )}

            </div>

        </section>
    )
}

export default ExploreProjects