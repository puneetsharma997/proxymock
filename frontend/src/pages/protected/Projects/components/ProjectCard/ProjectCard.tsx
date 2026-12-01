import { useNavigate } from "react-router-dom";
import { Activity, Calendar, Copy, Edit2, Globe, MoreHorizontalIcon, Trash2 } from "lucide-react";
import { Button, Dropdown, type MenuProps } from "antd";
import { getProjectInitials } from "../../../../../utils/getProjectInitials";
import { formatDate } from "../../../../../utils/formatDate";
import { getRelativeTime } from "../../../../../utils/getRelativeTime";
import { copyToClipboard } from "../../../../../utils/copyClipboard";
import "./project-card.scss";
import { memo } from "react";


export interface ProjectType {
  _id: string;
  projectId: string;
  name: string;
  description: string;
  rulesCount: number;
  createdAt: string;
  lastRequestedAt: string | null;
  corsOrigins: string[];
}

interface ProjectCardProps {
  project: ProjectType;
  onDelete: (id: string) => void;
}

// Project Card component
const ProjectCard = memo(({ project, onDelete }: ProjectCardProps) => {
  const navigate = useNavigate();

  const mockBaseUrl = import.meta.env.VITE_MOCK_BASE_URL || "http://localhost:5000";
  const mockUrl = `${mockBaseUrl}/mock/${project.projectId}`;

  // generate dropdown menu items for each project card
  const getMenuItems = (project: ProjectType): MenuProps['items'] => [
    {
      key: 'edit',
      icon: <Edit2 size={16} />,
      label: 'Edit Project',
      onClick: (e) => {
        e.domEvent.stopPropagation();
        navigate(`/project/${project?.projectId}/settings`)
      }
    },
    {
      type: "divider"
    },
    {
      key: 'delete',
      icon: <Trash2 size={16} />,
      label: 'Delete',
      danger: true,
      onClick: (e) => {
        e.domEvent.stopPropagation();
        onDelete(project.projectId);
      }
    }
  ];

  return (
    <div
      key={project.projectId}
      onClick={() => navigate(`/project/${project.projectId}/overview`)}
      className="project-card"
    >
      {/* Card Top: Avatar & Options Menu */}
      <div className="card-top">
        <div className="project-avatar">
          {getProjectInitials(project.name)}
        </div>

        <div className="project-options" onClick={(e) => e.stopPropagation()}>
          <Dropdown menu={{ items: getMenuItems(project) }} trigger={['click']} placement="bottomRight">
            <Button type="text" icon={<MoreHorizontalIcon size={20} />} className="options-btn" />
          </Dropdown>
        </div>
      </div>

      {/* Card Middle: Title & Description */}
      <div className="card-body">
        <h3 className="project-title">{project.name}</h3>
        <p className="project-desc">{project.description || 'No description provided'}</p>
      </div>

      {/* Card Stats: Endpoints & Dates */}
      <div className="card-stats">
        <div className="stat-row">
          <Activity size={16} className="stat-icon-primary" />
          <span className="stat-value">{project.rulesCount}</span>
          <span className="stat-label">endpoints</span>
        </div>

        <div className="stat-row">
          <Calendar size={16} className="stat-icon-muted" />
          <div className="stat-group">
            <span className="stat-label">Created on</span>
            <span className="stat-value-dark">{formatDate(project.createdAt)}</span>
            <span className="stat-dot">•</span>
            <span className="stat-label">Last request</span>
            <span className={`stat-value-status ${project.lastRequestedAt ? 'active' : 'inactive'}`}>
              {getRelativeTime(project.lastRequestedAt)}
            </span>
          </div>
        </div>
      </div>

      {/* Card Bottom: URL & Copy */}
      <div className="card-footer">
        <div className="url-container">
          <Globe size={16} className="url-icon" />
          <code className="url-text">{mockUrl}</code>
        </div>
        <Button
          type="text"
          icon={<Copy size={16} />}
          className="copy-btn"
          onClick={(e) => copyToClipboard(mockUrl, e)}
          title="Copy API URL"
        />
      </div>
    </div>
  )
});

export default ProjectCard;
