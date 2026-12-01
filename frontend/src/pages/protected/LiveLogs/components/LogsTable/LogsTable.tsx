import { memo, useCallback, useState } from "react";
import "./logs-table.scss";
import { Button, type TableColumnsType, type TablePaginationConfig } from "antd";
import { Clock, Copy } from "lucide-react";
import HttpStatusCode from "../../../../../components/common/HttpStatusCode/HttpStatusCode";
import HttpMethod from "../../../../../components/common/HttpStatusCode/HttpMethod";
import CustomTable from "../../../../../components/common/CustomTable/CustomTable";
import { formatDate } from "../../../../../utils/formatDate";
import LogDetailsDrawer from "../LogDetailsDrawer/LogDetailsDrawer";
import { copyToClipboard } from "../../../../../utils/copyClipboard";
import { useParams } from "react-router-dom";

export interface MockLiveLog {
  id: string;
  status: number;
  method: string;
  path: string;
  duration: number;
  receivedAt: string;
}

interface LogsTableProps {
  data: MockLiveLog[];
  pagination: TablePaginationConfig;
  onChange: (pagination: TablePaginationConfig) => void;
  loading?: boolean;
}

// Live Logs table component
const LogsTable = memo(({ data, pagination, onChange, loading = false }: LogsTableProps) => {

  const { projectId } = useParams();
  const [selectedLogId, setSelectedLogId] = useState<null | string>(null);

  const columns: TableColumnsType<MockLiveLog> = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 120,
      render: (id: string) => (
        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
          <span className="truncate-id">{id.slice(-6)}</span>
          <Button
            type="text"
            size="small"
            icon={<Copy size={14} />}
            onClick={(e) => {
              e.stopPropagation();
              copyToClipboard(id, e);
            }}
            title="Copy full ID"
          />
        </div>
      ),
    },
    {
      title: "Method",
      dataIndex: "method",
      key: "method",
      width: 160,
      render: (method: string) => (
        <HttpMethod method={method} variant="badge" />
      ),
    },
    {
      title: "Path",
      dataIndex: "path",
      key: "path",
      width: 300,
      ellipsis: true,
      render: (path: string) => (
        <span className="path-text">{path}</span>
      ),
    },
    {
      title: "Status Code",
      dataIndex: "status",
      key: "status",
      width: 160,
      render: (status: number) => (
        <HttpStatusCode statusCode={status} variant="text" />
      ),
    },
    {
      title: "Duration",
      dataIndex: "duration",
      key: "duration",
      width: 160,
      ellipsis: true,
      render: (duration: number) => (
        <span className="duration-info">
          <Clock size={16} className="clock-icon" /> {duration || 0}ms
        </span>
      ),
    },
    {
      title: "Received At",
      dataIndex: "receivedAt",
      key: "receivedAt",
      width: 250,
      render: (receivedAt: string) => (
        <span className="received-at-info">
          {formatDate(new Date(receivedAt), true)}
        </span>
      ),
    },
  ]

  // function to handle click on the row of the table
  const handleRowClick = useCallback((record: MockLiveLog) => {
    setSelectedLogId(record.id);
  }, []);

  // function to close the drawer
  const handleCloseDrawer = useCallback(() => {
    setSelectedLogId(null);
  }, []);

  return (
    <>
      {selectedLogId !== null &&
        <LogDetailsDrawer
          isOpen={selectedLogId !== null}
          logId={selectedLogId || undefined}
          projectId={projectId}
          onClose={handleCloseDrawer} />
      }

      <div className="logs-table-wrapper">
        <CustomTable<MockLiveLog>
          columns={columns}
          data={data}
          pagination={pagination}
          onChange={onChange}
          loading={loading}
          onRowClick={handleRowClick}
        />
      </div>
    </>
  );
});

export default LogsTable;
