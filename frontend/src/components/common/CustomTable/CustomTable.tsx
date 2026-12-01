import { memo } from "react";
import "./custom-table.scss";
import { Table, type TableColumnsType, type TablePaginationConfig, type TableProps } from "antd";

interface CustomTableProps<T extends object> {
  columns: TableColumnsType<T>,
  data: T[],
  pagination: TablePaginationConfig;
  onChange: (pagination: TablePaginationConfig) => void;
  loading?: boolean;
  onRowClick?: (record: T) => void;
  scroll?: TableProps<T>["scroll"];
}

// CustomTable component
const CustomTable = memo(
  <T extends object,>({
    columns,
    data,
    pagination,
    onChange,
    loading,
    onRowClick,
    scroll = { y: 500 },
  }: CustomTableProps<T>) => {

    return (
      <div className="custom-table-wrapper">
        <Table<T>
          columns={columns}
          dataSource={data || []}
          rowKey="id"
          pagination={pagination}
          onChange={(nextPagination) => onChange(nextPagination)}
          loading={loading}
          scroll={scroll}
          className="custom-antd-table"
          onRow={(record) => ({
            onClick: () => {
              if (onRowClick) {
                onRowClick(record);
              }
            }
          })}
          rowClassName={() => (onRowClick ? "table-clickable-row" : "")}
        />
      </div>
    );
  }
) as <T extends object>(
  props: CustomTableProps<T>
) => React.ReactElement;

export default CustomTable;
