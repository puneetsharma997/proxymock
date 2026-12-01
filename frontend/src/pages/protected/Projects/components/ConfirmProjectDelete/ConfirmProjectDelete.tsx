import { CircleAlert } from "lucide-react";
import { BaseModal } from "../../../../../components/common/BaseModal/BaseModal";
import CustomButton from "../../../../../components/common/CustomButton/CustomButton";
import "./confirm-project-delete.scss";
import { useDeleteProject } from "../../../../../api/projects";

interface ConfirmProjectDeleteProps {
  projectId: string | null;
  onClose: () => void;
  onSuccess: (deletedId: string) => void;
}

// Confirm project delete modal component
const ConfirmProjectDelete = ({ projectId, onClose, onSuccess }: ConfirmProjectDeleteProps) => {

  // api calling hooks
  const deleteProjectMutation = useDeleteProject();
  const isLoading = deleteProjectMutation.isPending;

  // function to delete project after confirmation
  const handleConfirmDelete = async () => {
    if (!projectId) return;

    deleteProjectMutation.mutate(projectId, {
      onSuccess: () => {
        onSuccess(projectId);
      },
    });
  };

  const modalTitle = (
    <div className="project-delete-header">
      <div className="header-icon">
        <CircleAlert size={20} />
      </div>
      <div className="header-text">
        <h2>Delete this project?</h2>
        <p>This action cannot be undone</p>
      </div>
    </div>
  )

  const modalFooter = (
    <div className="project-delete-footer">
      <CustomButton
        label="Cancel"
        type="text"
        onClick={onClose}
        disabled={isLoading}
        className="cancel-btn"
      />
      <CustomButton
        label="Okay"
        type="primary"
        shadowEffect="always-glow"
        onClick={handleConfirmDelete}
        loading={isLoading}
        className="okay-btn"
      />
    </div>
  );

  return (
    <BaseModal
      isOpen={projectId !== null}
      onClose={onClose}
      title={modalTitle}
      footer={modalFooter}
      width={480}
      closable={false}
      mask={{ closable: false }}
      className="project-delete-modal"
    >
      <div className="project-delete-body">
        <span>Are you sure? This project will be permanently deleted and cannot be recovered.</span>
      </div>
    </BaseModal>
  )
}

export default ConfirmProjectDelete;
