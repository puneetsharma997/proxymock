import { useParams } from "react-router-dom";
import Card from "./components/Card/Card";
import EnvSnippet from "./components/EnvSnippet/EnvSnippet";
import RecentActivity from "./components/RecentActivity/RecentActivity";
import "./overview.scss";
import { Activity, AlertCircle, Zap } from "lucide-react";
import { useProjectStats } from "../../../api/overview";

// Overview page
const Overview = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const mockBaseUrl = import.meta.env.VITE_MOCK_BASE_URL || "http://localhost:5000";
  const proxyUrl = `${mockBaseUrl}/mock/${projectId}`;

  // fetch project stats
  const { data: stats } = useProjectStats(projectId);

  return (
    <div className="overview-page">
      <div className="overview-container">

        {/* env snippet section */}
        <EnvSnippet proxyUrl={proxyUrl} />

        {/* cards section */}
        <div className="overview-cards-stack">
          <Card
            title="Requests Today"
            value={stats?.requestsToday?.toLocaleString() || "0"}
            description="Total API calls received"
            icon={<Activity size={20} />}
            variant="primary"
          />
          <Card
            title="Active Endpoints"
            value={stats?.activeEndpoints || "0"}
            description="Mock rules configured"
            icon={<Zap size={20} />}
            variant="info"
          />
          <Card
            title="Error Rate"
            value={`${stats?.errorRate || 0}%`}
            description="4xx & 5xx responses"
            icon={<AlertCircle size={20} />}
            variant="error"
          />
        </div>

        {/* recent activity section */}
        <RecentActivity projectId={projectId} />

      </div>
    </div>
  )
}

export default Overview;
