import { useState } from "react";
import { BaseModal } from "../../../../../components/common/BaseModal/BaseModal";
import { FolderPlus } from "lucide-react";
import CustomButton from "../../../../../components/common/CustomButton/CustomButton";
import CustomInput from "../../../../../components/common/CustomInput/CustomInput";
import "./new-project.scss";
import { useCreateProject } from "../../../../../api/projects";

interface NewProjectProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

// NewProject modal component
const NewProject = ({ isOpen, onClose, onSuccess }: NewProjectProps) => {
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");

  // api calling hooks
  const createProjectMutation = useCreateProject();
  const isLoading = createProjectMutation.isPending;

  // on submit function to create new project
  const handleSubmit = async () => {
    if (!projectName) return;

    createProjectMutation.mutate(
      {name: projectName, description },
      {
        onSuccess: () => {
          onSuccess();   // fetch fresh projects list
        }
      }
    );
  };

  const modalTitle = (
    <div className="new-project-header">
      <div className="header-icon">
        <FolderPlus size={20} />
      </div>
      <div className="header-text">
        <h2>Create New Project</h2>
        <p>Set up a new mock API environment</p>
      </div>
    </div>
  )

  const modalFooter = (
    <div className="new-project-footer">
      <CustomButton
        label="Cancel"
        type="text"
        onClick={onClose}
        disabled={isLoading}
        className="cancel-btn"
      />
      <CustomButton
        label={isLoading ? "Creating..." : "Create Project"}
        type="primary"
        shadowEffect="always-glow"
        onClick={handleSubmit}
        className="create-btn"
        loading={isLoading}
        disabled={!projectName.trim()}
      />
    </div>
  );

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title={modalTitle}
      footer={modalFooter}
      width={460}
      closable={false}
      mask={{ closable: false }}
      className="new-project-modal"
    >
      <div className="new-project-form">
        {/* Project Name Field */}
        <div className="form-group">
          <CustomInput
            id="projectName"
            inputType="text"
            label={<>Project Name <span className="required-star">*</span></>}
            placeholder="e.g., E-commerce App, Food Delivery API"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            autoFocus
          />
        </div>

        {/* Description Field */}
        <div className="form-group">
          <CustomInput
            id="description"
            inputType="textarea"
            rows={3}
            label={<>Description <span className="optional-text">(Optional)</span></>}
            placeholder="What is this project about?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
      </div>
    </BaseModal>
  );
};

export default NewProject;
