import "./recent-activity.scss";
import { Clock } from "lucide-react";
import { getRelativeTime } from "../../../../../utils/getRelativeTime";
import HttpStatusCode from "../../../../../components/common/HttpStatusCode/HttpStatusCode";
import HttpMethod from "../../../../../components/common/HttpStatusCode/HttpMethod";
import { useRecentActivity } from "../../../../../api/overview";
import Loader from "../../../../../components/common/Loader/Loader";
import NoDataAvailable from "../../../../../components/common/NoDataAvailable/NoDataAvailable";

interface RecentActivityProps {
  projectId: string | undefined;
}

// Recent Activity component
const RecentActivity = ({ projectId }: RecentActivityProps) => {

  // fetch recent activity logs
  const { data: recentActivity, isLoading } = useRecentActivity(projectId);

  return (
    <div className="recent-activity-card">
      {/* header */}
      <div className="card-header">
        <h2>Recent Activity</h2>
        <div className="time-filter">
          <Clock size={16} className="clock-icon" />
          <span>Last 24 hours</span>
        </div>
      </div>

      {/* activity list */}
      <div className="activity-list">
        {
          isLoading ?
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
              <Loader size="middle" loadingText="your activity" />
            </div>
            :
            recentActivity && recentActivity?.length > 0 ?
              recentActivity?.map((activity) => (
                <div key={activity?._id} className="activity-item">
                  <div className="item-left">
                    <HttpStatusCode statusCode={activity?.statusCode} variant="badge" />
                    <div className="request-info">
                      <p className="path-text">
                        <HttpMethod method={activity?.method} variant="text" />
                        {activity?.path}
                      </p>
                      <p className="time-text">{getRelativeTime(activity?.receivedAt)}</p>
                    </div>
                  </div>

                  <div className="item-right">
                    <span className="delay-text">{activity?.duration}ms</span>
                  </div>
                </div>
              ))
              :
              <div className="no-activity-found">
                <NoDataAvailable
                  description="No requests recorded in the last 24 hours."
                  imageStyle={{ height: "8rem" }}
                />
              </div>
        }
      </div>
    </div>
  );
}

export default RecentActivity;
