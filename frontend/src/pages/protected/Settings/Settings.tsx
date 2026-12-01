import { SettingsIcon } from "lucide-react";
import CORSConfig from "./components/CORSConfig/CORSConfig";
import DangerZone from "./components/DangerZone/DangerZone";
import GeneralInformation from "./components/GeneralInformation/GeneralInformation";
import "./settings.scss";
import ModuleHeader from "../../../components/common/ModuleHeader/ModuleHeader";
import { useParams } from "react-router-dom";
import { useProject } from "../../../api/projects";

// Settings page
const Settings = () => {
  const { projectId } = useParams<{projectId: string}>();

  // fetch single project data
  const { data: project, isLoading: isFetchingSettings } = useProject(projectId);

  return (
    <div className="settings-page">
      <div className="settings-container">

        {/* header */}
        <ModuleHeader
          heading="Project Settings"
          subHeading="Manage your project configuration, CORS rules, and dangerous operations."
          icon={<SettingsIcon size={30} className="icon" />}
        />

        {/* settings card stack*/}
        <div className="settings-cards-stack">
          <GeneralInformation project={project} isFetchingSettings={isFetchingSettings} />
          <CORSConfig project={project} isFetchingSettings={isFetchingSettings} />
          <DangerZone />
        </div>

      </div>
    </div>
  );
}

export default Settings;
