import { memo } from "react";
import HttpMethod from "../../../../../components/common/HttpStatusCode/HttpMethod";
import { Drawer } from "antd";
import { AlertTriangle, CheckCircle2, Clock, Zap } from "lucide-react";
import "./log-drawer-details.scss";
import { useLog } from "../../../../../api/logs";
import Loader from "../../../../../components/common/Loader/Loader";

interface LogDetailsDrawerProps {
  isOpen: boolean;
  logId: string | undefined;
  projectId: string | undefined;
  onClose: () => void;
}

// Log Details Drawer component
const LogDetailsDrawer = memo(({ isOpen, logId, projectId, onClose }: LogDetailsDrawerProps) => {

  // api calling hook
  const { data: log, isLoading } = useLog(projectId, logId);

  // drawer title component
  const drawerTitle = log ? (
    <div className="drawer-custom-title">
      <HttpMethod method={log.method} variant="badge" />
      <span className="title-path">{log.path}</span>
    </div>
  ) : null;

  const logDate = log?.receivedAt ? new Date(log.receivedAt) : new Date();
  const timeString = logDate.toLocaleTimeString('en-US', { hour12: true, hour: 'numeric', minute: '2-digit', second: '2-digit' });
  const dateString = logDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  const isError = log?.statusCode ? log.statusCode >= 400 : false;

  return (
    <Drawer
      title={drawerTitle}
      placement="right"
      onClose={onClose}
      open={isOpen}
      size={650}
      closable={{ placement: "end" }}
      className="log-details-drawer"
      destroyOnHidden
      zIndex={1030}
      rootClassName="logs-drawer"
    >
      {
        isLoading ?
          (<div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "center", alignItems: "center", marginTop: "-5rem" }}>
            <Loader />
          </div>)
          :
          log ? (
            <div className="drawer-content-wrapper">
              {/* info cards */}
              <div className="info-cards-grid">

                {/* 1. Status Card */}
                <div className={`info-card ${isError ? 'status-error' : 'status-success'}`}>
                  <div className="card-header">
                    <div className="icon-box">
                      {isError ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}
                    </div>
                    <span className="card-label">Status</span>
                  </div>
                  <div className="card-value">
                    {log.statusCode}
                  </div>
                  <div className="card-subtitle">
                    {isError ? 'Server Error' : 'Success Response'}
                  </div>
                </div>

                {/* 2. Latency Card */}
                <div className="info-card latency-card">
                  <div className="card-header">
                    <div className="icon-box">
                      <Zap size={16} />
                    </div>
                    <span className="card-label">Latency</span>
                  </div>
                  <div className="card-value">
                    {log.duration}<span className="ms-text">ms</span>
                  </div>
                  <div className="card-subtitle">
                    Response Time
                  </div>
                </div>

                {/* 3. Timestamp Card */}
                <div className="info-card timestamp-card">
                  <div className="card-header">
                    <div className="icon-box">
                      <Clock size={16} />
                    </div>
                    <span className="card-label">Received</span>
                  </div>
                  <div className="card-value">
                    {timeString}
                  </div>
                  <div className="card-subtitle">
                    {dateString}
                  </div>
                </div>

              </div>

              {/* Data Sections */}
              <div className="data-sections">
                {/* request headers*/}
                {log.requestHeaders && Object.keys(log.requestHeaders).length > 0 ? (
                  <div className="data-section">
                    <h4 className="section-heading">Request Headers</h4>
                    <div className="code-block headers-block">
                      {Object.entries(log.requestHeaders).map(([key, value]) => (
                        <div key={key} className="header-row">
                          <span className="header-key">{key}:</span>
                          <span className="header-value">{String(value)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {/* Request Query Params */}
                {log.requestQuery && Object.keys(log.requestQuery).length > 0 ? (
                  <div className="data-section">
                    <h4 className="section-heading">Query Parameters</h4>
                    <pre className="code-block json-block">
                      {JSON.stringify(log.requestQuery, null, 2)}
                    </pre>
                  </div>
                ) : null}

                {/* request payload */}
                {log.requestBody ? (
                  <div className="data-section">
                    <h4 className="section-heading">Request Payload</h4>
                    <pre className="code-block json-block">
                      {String(JSON.stringify(log.requestBody, null, 2))}
                    </pre>
                  </div>
                ) : null}

                {/* mock response */}
                {log.responseBody ? (
                  <div className="data-section">
                    <h4 className="section-heading">Mock Response</h4>
                    <pre className="code-block json-block">
                      {JSON.stringify(log.responseBody, null, 2)}
                    </pre>
                  </div>
                ) : null}
              </div>

            </div>
          )
            :
            (<div style={{ textAlign: "center", padding: "2rem", color: "var(--text-muted)" }}>
              <p>Failed to load log details or log not found.</p>
            </div>)
      }
    </Drawer>
  );
});

export default LogDetailsDrawer;
