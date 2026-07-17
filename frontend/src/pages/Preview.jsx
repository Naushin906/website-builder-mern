import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

const Preview = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      // Retrieve the user from localStorage for authorization
      const storedUser = localStorage.getItem('site_builder_user');
      let token = '';
      if (storedUser) {
        token = JSON.parse(storedUser).token;
      }

      try {
        const response = await fetch(`http://localhost:5000/api/projects/${projectId}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setProject(data);
        } else {
          alert('Failed to load project preview. Make sure you are logged in.');
          navigate('/dashboard');
        }
      } catch (err) {
        console.error('Error fetching project preview:', err);
        alert('Network error loading preview.');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [projectId, navigate]);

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
        <div>Compiling Preview Site...</div>
      </div>
    );
  }

  // Create document source to isolate preview styles
  const srcDoc = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>${project?.projectName || 'Preview'}</title>
        <style>
          /* Normalize margins */
          body {
            margin: 0;
            padding: 0;
          }
          ${project?.css || ''}
        </style>
      </head>
      <body>
        ${project?.html || ''}
      </body>
    </html>
  `;

  return (
    <div className="preview-layout">
      {/* Top Preview Bar */}
      <div className="preview-bar">
        <span className="preview-bar-title">Previewing: <strong>{project?.projectName}</strong></span>
        <button onClick={() => window.close()} className="close-preview-btn">
          Close Preview Tab
        </button>
      </div>

      {/* Preview Frame */}
      <iframe
        srcDoc={srcDoc}
        className="preview-iframe"
        title={project?.projectName || 'Preview'}
        sandbox="allow-scripts"
      />
    </div>
  );
};

export default Preview;
