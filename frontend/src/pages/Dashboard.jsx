import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { templates } from '../data/templates';
import { Layout, LogOut, Plus, Trash2, Edit3, Eye, Folder, Loader2, Search, Rocket, Globe } from 'lucide-react';

const Dashboard = () => {
const [projects, setProjects] = useState([]);
const [loading, setLoading] = useState(true);
const [modalOpen, setModalOpen] = useState(false);
const [selectedTemplate, setSelectedTemplate] = useState(null);
const [openedFromTemplateCard, setOpenedFromTemplateCard] = useState(false);
const [step, setStep] = useState(1);
const [projectName, setProjectName] = useState('');
const [createLoading, setCreateLoading] = useState(false);
const [error, setError] = useState('');
const [editingProject, setEditingProject] = useState(null);
const [newProjectName, setNewProjectName] = useState('');
const [searchTerm, setSearchTerm] = useState('');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/projects', {
        headers: {
          'Authorization': `Bearer ${user?.token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setProjects(data);
      }
    } catch (err) {
      console.error('Error fetching projects:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (template = null) => {
    if (template) {
      setSelectedTemplate(template);
      setProjectName(`My ${template.name}`);
      setOpenedFromTemplateCard(true);
      setStep(2); // Skip template selection
    } else {
      setSelectedTemplate(null);
      setProjectName("");
      setOpenedFromTemplateCard(false);
      setStep(1); // Show template selection
    }
  
    setModalOpen(true);
  };
  const handleCloseModal = () => {
    setModalOpen(false);
    setStep(1);
    setSelectedTemplate(null);
    setProjectName("");
    setError("")
    setOpenedFromTemplateCard(false);;
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!projectName.trim()) {
      setError('Please enter a project name');
      return;
    }

    setCreateLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user?.token}`,
        },
        body: JSON.stringify({
          projectName: projectName.trim(),
          html: selectedTemplate.html,
          css: selectedTemplate.css,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        handleCloseModal();
        // Redirect directly to editor page
        navigate(`/editor/${data._id}`);
      } else {
        setError(data.message || 'Failed to create project');
      }
    } catch (err) {
      setError('Network error, please try again.');
      console.error(err);
    } finally {
      setCreateLoading(false);
    }
  };

  const handleRenameProject = async (projectId) => {
    if (!newProjectName.trim()) {
      alert('Project name cannot be empty');
      return;
    }
  
    try {
      const response = await fetch(
        `http://localhost:5000/api/projects/${projectId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${user?.token}`,
          },
          body: JSON.stringify({
            projectName: newProjectName,
          }),
        }
      );
  
      if (response.ok) {
        setProjects(
          projects.map((project) =>
            project._id === projectId
              ? { ...project, projectName: newProjectName }
              : project
          )
        );
  
        setEditingProject(null);
        setNewProjectName('');
      } else {
        alert('Failed to rename project');
      }
    } catch (err) {
      console.error(err);
      alert('Error renaming project');
    }
  };
  
  const handleDeleteProject = async (projectId) => {
    if (!window.confirm('Are you sure you want to delete this project?')) {
      return;
    }
  
    try {
      const response = await fetch(
        `http://localhost:5000/api/projects/${projectId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${user?.token}`,
          },
        }
      );
  
      if (response.ok) {
        setProjects(projects.filter((p) => p._id !== projectId));
      } else {
        alert('Failed to delete project');
      }
    } catch (err) {
      console.error(err);
      alert('Error deleting project');
    }
  };
  const handlePublishProject = async (projectId) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/projects/${projectId}/publish`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );
  
      if (response.ok) {
        fetchProjects(); // Refresh dashboard
      }
    } catch (error) {
      console.error("Error publishing project:", error);
    }
  };
  const filteredProjects = projects.filter((project) =>
    project.projectName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard-container">
      {/* Navbar */}
      <header className="navbar">
        <div className="nav-brand">
          <Layout size={24} />
          <span>WeBuilder</span>
        </div>
        <div className="nav-user">
  <span className="nav-user-name">Welcome, {user?.name}</span>

  <button
  onClick={() => {
    setSelectedTemplate(templates[0]);
    setModalOpen(true);
  }}
  className="btn-new-project"
>
  <Plus size={16} />
  New Project
</button>

  <button onClick={logout} className="logout-btn">
    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <LogOut size={16} /> Log Out
    </span>
  </button>
</div>
      </header>

      {/* Main Content */}
      <main className="dashboard-content">
      {/* Welcome Section */}
<section className="welcome-section">
  <h1>
    {projects.length === 0
      ? `Welcome to WeBuilder, ${user?.name}! 👋`
      : `Welcome back, ${user?.name}! 👋`}
  </h1>

  <p>
    {projects.length === 0
      ? "Create your first website in minutes."
      : "Continue building your amazing websites."}
  </p>
</section>
{/* Statistics Cards */}
<section className="stats-section">
  <div className="stat-card">
    <h2>{projects.length}</h2>
    <p>Total Projects</p>
  </div>

  <div className="stat-card">
    <h2>{templates.length}</h2>
    <p>Templates</p>
  </div>

  <div className="stat-card">
  <h2>{projects.filter(project => project.published).length}</h2>
  <p>Published</p>
</div>
</section>
        {/* Projects Section */}
        <section className="dashboard-section">
        <div className="projects-header">
  <h2 className="section-title">
    <Folder size={20} /> My Projects
  </h2>

  <div className="search-box">
    <Search size={18} />

    <input
      type="text"
      placeholder="Search projects..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </div>
</div>

          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
              <Loader2 className="animate-spin" size={32} style={{ color: '#6366f1' }} />
            </div>
          ) : projects.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📂</div>
              <h3>Welcome to WeBuilder! 🚀</h3>

<p style={{ marginTop: "10px", color: "#94a3b8" }}>
  Start building your first professional website using one of our beautiful templates.
</p>

<button
  onClick={() => {
    console.log("Create First Website clicked");
    console.log("Before opening, step =", step);
    handleOpenModal();
  }}
  className="btn btn-primary"
  style={{ marginTop: "20px" }}
>
  + Create Your First Website
</button>
            </div>
          ) : (
            <div className="projects-grid">
              {filteredProjects.map((project) => (
  <div key={project._id} className="project-card">

    <div className="project-thumbnail">
      <img
        src={`https://placehold.co/600x350/e0e7ff/4f46e5?text=${encodeURIComponent(project.projectName)}`}
        alt={project.projectName}
      />
    </div>

    <div className="project-card-header">
  <h3 className="project-name">{project.projectName}</h3>

  <span className={project.published ? "published-badge" : "draft-badge"}>
    {project.published ? "🟢 Published" : "🟡 Draft"}
  </span>

  <span className="project-date">
    Created: {new Date(project.createdAt).toLocaleDateString()}
  </span>
</div>

    <div className="project-card-actions">
                
    <button
  onClick={() => {
    setEditingProject(project);
    setNewProjectName(project.projectName);
  }}
  className="project-action-btn"
>
  <Edit3 size={14} /> Rename
</button>
<button
  onClick={() => navigate(`/preview/${project._id}`)}
  className="project-action-btn"
>
  <Eye size={14} /> Preview
</button>

{project.published ? (
  <button
    onClick={() => window.open(`/preview/${project._id}`, "_blank")}
    className="project-action-btn"
  >
    <Globe size={14} /> View Site
  </button>
) : (
  <button
    onClick={() => handlePublishProject(project._id)}
    className="project-action-btn"
  >
    <Rocket size={14} /> Publish
  </button>
)}

<button
  onClick={() => handleDeleteProject(project._id)}
  className="project-action-btn delete"
>
  <Trash2 size={14} /> Delete
</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Templates Section */}
        <section className="dashboard-section">
  <h2 className="section-title">
    <Layout size={20} /> Choose a Template to Start
  </h2>

  <div className="templates-grid">
    {templates.map((template) => (
      <div key={template.id} className="template-card">
        <div className="template-thumbnail-wrapper">
          <img
            src={template.thumbnail}
            alt={template.name}
            className="template-thumbnail"
          />
        </div>

        <div className="template-info">
          <h3 className="template-name">{template.name}</h3>
          <p className="template-desc">{template.description}</p>

         
        </div>
      </div>
    ))}
  </div>
</section>
      </main>

      {/* Creation Modal */}
      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
          {step === 1 ? (
  <>
    <h3 className="modal-title">Choose a Template</h3>

    <div className="templates-grid">
      {templates.map((template) => (
        <div key={template.id} className="template-card">
          <img
            src={template.thumbnail}
            alt={template.name}
            className="template-thumbnail"
          />

          <h4>{template.name}</h4>

          <p>{template.description}</p>

          <button
            type="button"
            className="btn-modal confirm"
            onClick={() => {
              setSelectedTemplate(template);
              setProjectName(`My ${template.name}`);
              setStep(2);
            }}
          >
            Use Template
          </button>
        </div>
      ))}
    </div>

    <div className="modal-actions">
      <button
        type="button"
        className="btn-modal cancel"
        onClick={handleCloseModal}
      >
        Cancel
      </button>
    </div>
  </>
) : (
  <>
    <h3 className="modal-title">Create New Website</h3>

    <form onSubmit={handleCreateProject}>
      {error && (
        <div className="auth-error" style={{ marginBottom: "16px" }}>
          <span>{error}</span>
        </div>
      )}

      <div className="form-group">
        <label className="form-label">Project Name</label>

        <input
          type="text"
          className="form-input"
          placeholder="E.g. My Agency Page"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          autoFocus
          required
        />
      </div>

      <div className="modal-actions">
      <button
  type="button"
  className="btn-modal cancel"
  onClick={handleCloseModal}
>
  Back
</button>
        <button
          type="submit"
          className="btn-modal confirm"
          disabled={createLoading}
        >
          {createLoading ? "Creating..." : "Create Project"}
        </button>
      </div>
    </form>
  </>
)}
            
          </div>
        </div>
      )}
      {editingProject && (
  <div className="modal-overlay">
    <div className="modal-content">
      <h3 className="modal-title">Rename Project</h3>

      <div className="form-group">
        <label className="form-label">Project Name</label>

        <input
          type="text"
          className="form-input"
          value={newProjectName}
          onChange={(e) => setNewProjectName(e.target.value)}
        />
      </div>

      <div className="modal-actions">
        <button
          type="button"
          className="btn-modal cancel"
          onClick={() => {
            setEditingProject(null);
            setNewProjectName("");
          }}
        >
          Cancel
        </button>

        <button
          type="button"
          className="btn-modal confirm"
          onClick={() => handleRenameProject(editingProject._id)}
        >
          Save
        </button>
      </div>
    </div>
  </div>
)}
    </div>
  );
};

export default Dashboard;
