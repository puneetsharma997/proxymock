import { memo, useCallback } from "react";
import "./rules-table.scss";
import { Button, type TableColumnsType, type TablePaginationConfig, type TableProps } from "antd";
import { Clock, Copy, Trash2 } from "lucide-react";
import HttpStatusCode from "../../../../../components/common/HttpStatusCode/HttpStatusCode";
import HttpMethod from "../../../../../components/common/HttpStatusCode/HttpMethod";
import CustomTable from "../../../../../components/common/CustomTable/CustomTable";
import { useNavigate, useParams } from "react-router-dom";
import { copyToClipboard } from "../../../../../utils/copyClipboard";

export interface MockRule {
  id: string;
  status: number;
  method: string;
  path: string;
  delay: number;
}

interface RulesTableProps extends TableProps {
  data: MockRule[];
  pagination: TablePaginationConfig;
  onChange: (pagination: TablePaginationConfig) => void;
  loading?: boolean;
  onDelete: (ruleId: string) => void;
}

// Rules Table component
const RulesTable = memo(({ data, pagination, onChange, loading = false, onDelete }: RulesTableProps) => {

  const navigate = useNavigate();
  const { projectId } = useParams();

  const columns: TableColumnsType<MockRule> = [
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
      title: "Delay",
      dataIndex: "delay",
      key: "delay",
      width: 160,
      ellipsis: true,
      render: (delay: number) => (
        <span className="delay-info">
          <Clock size={16} className="clock-icon" /> {delay}ms
        </span>
      ),
    },
    {
      title: "Action",
      key: "action",
      width: 100,
      align: "center" as const,
      render: (_: unknown, record: MockRule) => {
        return (
          <Button
            type="text"
            danger
            icon={<Trash2 size={16} />}
            onClick={(e) => {
              e.stopPropagation();
              onDelete(record?.id);
            }}
          />
        )
      },
    },
  ];

  // function to handle click on the row of the table
  const handleRowClick = useCallback((record: MockRule) => {
    navigate(`/project/${projectId}/rules/${record?.id}/edit`);
  }, []);

  return (
    <div className="rules-table-wrapper">
      <CustomTable<MockRule>
        columns={columns}
        data={data}
        pagination={pagination}
        onChange={onChange}
        loading={loading}
        onRowClick={handleRowClick}
      />
    </div>
  );
});

export default RulesTable;
