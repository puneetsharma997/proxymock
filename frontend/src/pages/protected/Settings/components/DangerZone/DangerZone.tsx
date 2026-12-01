import { memo, useCallback, useState } from "react";
import ConfirmProjectDelete from "../../../Projects/components/ConfirmProjectDelete/ConfirmProjectDelete";
import { AlertTriangle, Trash2 } from "lucide-react";
import CustomButton from "../../../../../components/common/CustomButton/CustomButton";
import { useNavigate, useParams } from "react-router-dom";
import "./danger-zone.scss";

// Danger Zone component
const DangerZone = memo(() => {
  const navigate = useNavigate();
  const { projectId } = useParams();

  const [projectToDelete, setProjectToDelete] = useState<string | null>(null);

  // function to open confirm delete project modal
  const handleOpenDeleteProjectModal = () => {
    if (projectId) {
      setProjectToDelete(projectId);
    }
  }

  // function to close confirm delete project modal
  const handleCloseDeleteModal = useCallback(() => {
    setProjectToDelete(null);
  }, []);

  // redirect to project list after deleting current project
  const handleDeleteSuccess = useCallback(() => {
    setProjectToDelete(null);
    navigate("/projects");
  }, [navigate]);

  return (
    <div className="danger-zone-card">

      {projectToDelete !== null && (
        <ConfirmProjectDelete
          projectId={projectToDelete}
          onClose={handleCloseDeleteModal}
          onSuccess={handleDeleteSuccess}
        />
      )}

      {/* card header */}
      <div className="card-header">
        <div className="title-row">
          <AlertTriangle size={18} className="danger-icon" />
          <h2>Danger Zone</h2>
        </div>
        <p>Irreversible and destructive actions for this project.</p>
      </div>

      {/* inner red box container */}
      <div className="danger-action-box">
        <div className="action-info">
          <h3>Delete this project</h3>
          <p>
            Once you delete a project, all its mock rules, logs, and settings are permanently removed. This action cannot be undone.
          </p>
        </div>

        <CustomButton
          label="Delete Project"
          type="primary"
          danger={true}
          icon={<Trash2 size={16} />}
          iconPlacement="start"
          onClick={handleOpenDeleteProjectModal}
          className="delete-project-btn"
        />
      </div>
    </div>
  );
});

export default DangerZone;
