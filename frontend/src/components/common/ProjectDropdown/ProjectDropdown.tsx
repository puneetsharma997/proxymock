import { Dropdown, type MenuProps } from "antd";
import "./project-dropdown.scss";
import { ChevronDown } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Loader from "../Loader/Loader";
import { useProject, useRecentProjects } from "../../../api/projects";


// Project dropdown component
const ProjectDropdown = () => {
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId: string }>();

  // fetch top 5 recent projects
  const { data: recentProjects = [], isLoading: isRecentLoading } = useRecentProjects();

  // check if current project is already in the recent list
  const currentProjectFromRecent = recentProjects.find((p) => p.projectId === projectId);

  // only fetch single project if not found in recent project list
  const { data: singleProject, isLoading: isSingleLoading } = useProject(projectId, !currentProjectFromRecent);

  const currentProjectName = currentProjectFromRecent?.name ?? singleProject?.name ?? "Select Project";

  // handle project switching via navigation
  const handleSelectProject = (targetProjectId: string) => {
    navigate(`/project/${targetProjectId}/overview`);
  };

  // projects dropdown menu
  const projectMenuItems: MenuProps["items"] = [
    {
      key: "group-header",
      type: "group",
      label: <span className="switcher-group-label">RECENT PROJECTS</span>,
      children: isRecentLoading ?
        [
          {
            key: "loading",
            label: (
              <div style={{ display: "flex", justifyContent: "center", padding: "8px" }}>
                <Loader size="small" />
              </div>
            ),
            disabled: true,
          }
        ] :
        recentProjects?.map((project) => ({
          key: project.projectId,
          label: project.name,
          onClick: () => handleSelectProject(project.projectId),
        })),
    },
    {
      type: "divider",
    },
    {
      key: "all-projects",
      label: (
        <Link to="/projects" className="switcher-back-link">
          ← View All Projects
        </Link>
      ),
    },
  ];

  const isNameLoading = !currentProjectFromRecent && isSingleLoading;

  return (
    <>
      <Dropdown
        menu={{
          items: projectMenuItems,
          selectedKeys: projectId ? [projectId] : []
        }}
        trigger={["click"]}
        placement="bottomRight"
        classNames={{ root: "navbar-project-dropdown" }}
      >
        <button type="button" className="project-switcher-btn">
          <span className="project-name-text">
            {isNameLoading ? "Loading..." : currentProjectName}
          </span>
          <ChevronDown size={15} className="switcher-icon" />
        </button>
      </Dropdown>
    </>
  )
}

export default ProjectDropdown
