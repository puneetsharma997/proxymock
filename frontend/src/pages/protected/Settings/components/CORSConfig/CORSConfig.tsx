import { memo, useEffect, useState } from "react";
import { Globe, Save } from "lucide-react";
import CustomInput from "../../../../../components/common/CustomInput/CustomInput";
import CustomButton from "../../../../../components/common/CustomButton/CustomButton";
import "./cors-config.scss";
import type { ProjectType } from "../../../Projects/components/ProjectCard/ProjectCard";
import { useUpdateCors } from "../../../../../api/projects";
import { useParams } from "react-router-dom";

interface CORSConfigProps {
  project?: ProjectType;
  isFetchingSettings?: boolean;
}

// Cors Config component
const CORSConfig = memo(({ project, isFetchingSettings = false }: CORSConfigProps) => {
  const { projectId } = useParams<{ projectId: string }>();

  const initialCors = project?.corsOrigins?.join('\n') || "*";
  const [allowedOrigins, setAllowedOrigins] = useState(initialCors);

  // api calling hooks
  const updateCorsMutation = useUpdateCors();
  const isLoading = updateCorsMutation.isPending;

  // sync local state if project data changes (e.g - after a background refetch)
  useEffect(() => {
    if (project?.corsOrigins) {
      setAllowedOrigins(project.corsOrigins.join('\n'));
    }
  }, [project]);

  // function to update cors origin
  const handleUpdateCors = async () => {
    if (!projectId) return;

    // split by newline and clean empty rows before sending to api
    const originList = allowedOrigins.split("\n")
      .map((origin) => origin.trim()).filter(Boolean);

    updateCorsMutation.mutate({
      projectId,
      corsOrigins: originList,
    });
  };

  const cleanedOrigins = allowedOrigins
    .split("\n")
    .map((origin) => origin.trim())
    .filter(Boolean);
  const isEmpty = cleanedOrigins?.length === 0

  return (
    <div className="cors-config-card">
      {/* card header */}
      <div className="card-header">
        <div className="title-row">
          <Globe size={18} className="cors-icon" />
          <h2>CORS Configuration</h2>
        </div>
        <p>
          Specify which origins are allowed to make requests to your mock endpoints. One origin per line.
        </p>
      </div>

      {/* text area */}
      <div className="card-body">
        <div className="field-group">
          <CustomInput
            id="allowedOrigins"
            label="Allowed Origins"
            inputType="textarea"
            rows={4}
            value={allowedOrigins}
            onChange={(e) => setAllowedOrigins(e.target.value)}
            placeholder={isFetchingSettings ? "Loading..." : "e.g., http://localhost:3000"}
          />
          <span className="helper-text">
            Use <code className="inline-code">*</code> to allow all origins (not recommended for production).
          </span>
        </div>
      </div>

      {/* card footer */}
      <div className="card-footer">
        <CustomButton
          label={isLoading ? "Updating..." : "Update CORS Rules"}
          type="primary"
          icon={<Save size={16} />}
          iconPlacement="start"
          shadowEffect="always-glow"
          onClick={handleUpdateCors}
          loading={isLoading}
          disabled={isEmpty}
          className="update-cors-btn"
        />
      </div>
    </div>
  );
});

export default CORSConfig;
