import { memo, useEffect, useState } from "react";
import CustomInput from "../../../../../components/common/CustomInput/CustomInput";
import { Button } from "antd";
import { Copy, Save } from "lucide-react";
import { copyToClipboard } from "../../../../../utils/copyClipboard";
import CustomButton from "../../../../../components/common/CustomButton/CustomButton";
import "./general-information.scss";
import type { ProjectType } from "../../../Projects/components/ProjectCard/ProjectCard";
import { useParams } from "react-router-dom";
import { useUpdateProject } from "../../../../../api/projects";

interface GeneralInformationProps {
  project?: ProjectType;
  isFetchingSettings?: boolean;
}

// General Information component
const GeneralInformation = memo(({ project, isFetchingSettings = false }: GeneralInformationProps) => {
  const { projectId } = useParams<{ projectId: string }>();

  const [projectName, setProjectName] = useState(project?.name || "");
  const [description, setDescription] = useState(project?.description || "");

  // api calling hooks
  const updateProjectMutation = useUpdateProject();
  const isLoading = updateProjectMutation.isPending;

  // sync local state if project data changes (e.g - after a background refetch)
  useEffect(() => {
    if (project) {
      setProjectName(project.name);
      setDescription(project.description || "");
    }
  }, [project]);

  // function to save general info
  const handleSaveChanges = () => {
    if (!projectName.trim() || !projectId) return;
    updateProjectMutation.mutate({
      projectId,
      payload: { name: projectName, description }
    });
  };

  return (
    <div className="general-info-card">
      {/* card header */}
      <div className="card-header">
        <h2>General Information</h2>
        <p>Basic details about your mock project.</p>
      </div>

      {/* form fields */}
      <div className="card-body">
        <div className="field-group">
          <CustomInput
            id="settingsProjectName"
            label="Project Name"
            inputType="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder={isFetchingSettings ? "Loading..." : "My Project"}
            disabled={isLoading}
          />
        </div>

        <div className="field-group">
          <CustomInput
            id="settingsDescription"
            label="Description"
            inputType="textarea"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={isFetchingSettings ? "Loading..." : "Describe what this project is about..."}
            disabled={isLoading}
          />
          <span className="helper-text">
            Brief description of your mock API project (optional).
          </span>
        </div>

        {/* project id (read only) */}
        <div className="field-group">
          <label htmlFor="projectId">Project ID</label>
          <div className="readonly-id-box">
            <code id="projectId" className="id-text">{isFetchingSettings ? "Loading..." : project?.projectId}</code>
            {project?.projectId && (
              <Button
                type="text"
                icon={<Copy size={16} />}
                className="copy-id-btn"
                onClick={(e) => copyToClipboard(project.projectId, e)}
                title="Copy Project ID"
              />
            )}
          </div>
        </div>
      </div>

      {/* card footer */}
      <div className="card-footer">
        <CustomButton
          label={isLoading ? "Saving..." : "Save Changes"}
          type="primary"
          icon={<Save size={16} />}
          iconPlacement="start"
          shadowEffect="always-glow"
          onClick={handleSaveChanges}
          loading={isLoading}
          disabled={!projectName.trim()}
          className="save-btn"
        />
      </div>
    </div>
  );
});

export default GeneralInformation;
