import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import grapesjs from 'grapesjs';
import 'grapesjs/dist/css/grapes.min.css';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Save, Eye, Send, Loader2 } from 'lucide-react';

const Editor = () => {
  const { projectId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saveLoading, setSaveLoading] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState('');
  
  const editorRef = useRef(null);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/projects/${projectId}`, {
          headers: {
            'Authorization': `Bearer ${user?.token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setProject(data);
        } else {
          alert('Project not found');
          navigate('/dashboard');
        }
      } catch (err) {
        console.error('Error fetching project:', err);
        alert('Failed to load project');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [projectId, user, navigate]);

  useEffect(() => {
    if (!project) return;

    // Initialize GrapesJS editor
    const editor = grapesjs.init({
      container: '#gjs',
      fromElement: true,
      height: 'calc(100vh - 60px)',
      width: '100%',
      storageManager: false, // Handle storage manually via APIs
      // Configure default panels to keep it clean and premium
      panels: {
        defaults: [
          {
            id: 'commands',
            buttons: [
              {
                id: 'undo',
                className: 'fa fa-undo',
                command: 'core:undo',
                attributes: { title: 'Undo' },
              },
              {
                id: 'redo',
                className: 'fa fa-repeat',
                command: 'core:redo',
                attributes: { title: 'Redo' },
              },
              {
                id: 'clear',
                className: 'fa fa-trash',
                command: 'core:canvas-clear',
                attributes: { title: 'Clear Canvas' },
              }
            ],
          },
        ],
      },
      blockManager: {
        appendTo: '#blocks-container',
        blocks: [
          {
            id: 'section',
            label: 'Section Block',
            category: 'Layout',
            content: `
              <section style="padding: 80px 24px; background-color: #111827; color: #ffffff; text-align: center;">
                <div style="max-width: 800px; margin: 0 auto;">
                  <h2 style="font-size: 36px; margin-bottom: 16px;">Heading Title</h2>
                  <p style="font-size: 16px; color: #9ca3af; margin-bottom: 24px; line-height: 1.6;">
                    Describe your primary highlight or detail of this custom section.
                  </p>
                </div>
              </section>
            `,
            attributes: { class: 'gjs-block' },
          },
          {
            id: 'text',
            label: 'Text Element',
            category: 'Typography',
            content: '<p style="padding: 10px; font-size: 16px; line-height: 1.6; color: inherit;">Edit this text directly by double-clicking.</p>',
            attributes: { class: 'gjs-block' },
          },
          {
            id: 'heading',
            label: 'Heading Text',
            category: 'Typography',
            content: '<h2 style="font-size: 32px; font-weight: 700; margin-bottom: 12px; color: inherit;">Custom Heading</h2>',
            attributes: { class: 'gjs-block' },
          },
          {
            id: 'image',
            label: 'Image Block',
            category: 'Media',
            content: {
              type: 'image',
              style: { width: '100%', 'max-width': '600px', height: 'auto', display: 'block', margin: '20px auto', 'border-radius': '8px' },
              activeOnRender: 1,
            },
            attributes: { class: 'gjs-block' },
          },
          {
            id: 'button',
            label: 'CTA Button',
            category: 'Actions',
            content: `
              <a href="#" style="display: inline-block; padding: 12px 28px; background-color: #6366f1; color: #ffffff; border-radius: 6px; text-decoration: none; font-weight: 600; text-align: center; border: none; font-family: sans-serif; transition: all 0.2s ease;">
                Call to Action
              </a>
            `,
            attributes: { class: 'gjs-block' },
          },
        ],
      },
    });

    // Load initial HTML/CSS content
    editor.setComponents(project.html);
    editor.setStyle(project.css);

    editorRef.current = editor;

    // Cleanup editor on unmount
    return () => {
      if (editorRef.current) {
        editorRef.current.destroy();
      }
    };
  }, [project]);

  const handleSave = async (showToast = true) => {
    if (!editorRef.current) return;

    setSaveLoading(true);
    const htmlContent = editorRef.current.getHtml();
    const cssContent = editorRef.current.getCss();

    try {
      const response = await fetch(`http://localhost:5000/api/projects/${projectId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user?.token}`,
        },
        body: JSON.stringify({
          html: htmlContent,
          css: cssContent,
        }),
      });

      if (response.ok) {
        if (showToast) {
          alert('Project saved successfully!');
        }
        return true;
      } else {
        alert('Failed to save project');
        return false;
      }
    } catch (err) {
      console.error('Error saving project:', err);
      alert('Error connecting to save API');
      return false;
    } finally {
      setSaveLoading(false);
    }
  };

  const handlePreview = async () => {
    const isSaved = await handleSave(false);
    if (isSaved) {
      // Open preview in a new window/tab
      window.open(`/preview/${projectId}`, '_blank');
    }
  };

  const handlePublish = async () => {
    const isSaved = await handleSave(false);
  
    if (!isSaved) return;
  
    try {
      await fetch(`http://localhost:5000/api/projects/${projectId}/publish`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });
  
      const publishUrl = `${window.location.origin}/preview/${projectId}`;
  
      setPublishSuccess(`Your site is live! URL: ${publishUrl}`);
  
      setTimeout(() => {
        setPublishSuccess("");
      }, 5000);
  
    } catch (error) {
      console.error("Publish failed:", error);
    }
  };
  if (loading) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#0a0e17',
        color: '#f3f4f6'
      }}>
        <Loader2 className="animate-spin" size={40} style={{ color: '#6366f1', marginBottom: '16px' }} />
        <div>Loading Builder Workspace...</div>
      </div>
    );
  }

  return (
    <div className="editor-layout">
      {/* Top bar */}
      <header className="editor-topbar">
        <div className="topbar-left">
          <button onClick={() => navigate('/dashboard')} className="back-dashboard-btn">
            <ArrowLeft size={16} /> Back to Dashboard
          </button>
          <span className="editor-project-title">{project?.projectName}</span>
        </div>

        <div className="topbar-actions">
          <button onClick={() => handleSave(true)} className="topbar-btn save" disabled={saveLoading}>
            {saveLoading ? (
              <Loader2 className="animate-spin" size={14} />
            ) : (
              <Save size={14} />
            )}
            Save
          </button>
          <button onClick={handlePreview} className="topbar-btn preview-btn">
            <Eye size={14} /> Preview
          </button>
          <button onClick={handlePublish} className="topbar-btn publish">
            <Send size={14} /> Publish
          </button>
        </div>
      </header>

      {/* Editor Main Content Area */}
      <div className="editor-workspace">
        {/* Left Blocks Sidebar */}
        <aside className="editor-sidebar">
          <div className="sidebar-title">Draggable Components</div>
          <div id="blocks-container" className="blocks-container">
            {/* GrapesJS block manager dynamically appends items here */}
          </div>
        </aside>

        {/* Center Canvas */}
<main className="editor-canvas-container">

  {publishSuccess && (
    <div
      style={{
        position: 'absolute',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: 'rgba(16,185,129,0.95)',
        color: '#fff',
        padding: '18px 24px',
        borderRadius: '10px',
        textAlign: 'center',
        zIndex: 1000,
        boxShadow: '0 8px 20px rgba(0,0,0,0.3)'
      }}
    >
      <h3 style={{ margin: 0 }}>🎉 Website Published!</h3>

      <p style={{ margin: '10px 0' }}>
        Your website has been published successfully.
      </p>

      <a
        href={`/preview/${projectId}`}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          color: '#fff',
          fontWeight: 'bold',
          textDecoration: 'underline'
        }}
      >
        Open Website
      </a>
    </div>
  )}

  <div id="gjs"></div>

</main>
</div>
    </div>
  );
};

export default Editor; 