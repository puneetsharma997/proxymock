import { Activity, ArrowUp } from "lucide-react";
import ModuleHeader from "../../../components/common/ModuleHeader/ModuleHeader";
import SearchBar from "../../../components/common/SearchBar/SearchBar";
import MethodFilter from "../../../components/common/MethodFilter/MethodFilter";
import { useCallback, useMemo, useState } from "react";
import "./live-logs.scss";
import { Button, type TablePaginationConfig } from "antd";
import LogsTable, { type MockLiveLog } from "./components/LogsTable/LogsTable";
import LiveToggle from "./components/LiveToggle/LiveToggle";
import { useParams, useSearchParams } from "react-router-dom";
import { useDebounce } from "../../../hooks/useDebounce";
import { useLogs, useLogStream } from "../../../api/logs";
import { useQueryClient } from "@tanstack/react-query";


// Live Logs page
const LiveLogs = () => {
  const { projectId } = useParams();
  const queryClient = useQueryClient();

  const [isLive, setIsLive] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  // get values from search params
  const searchText = searchParams.get("search") || "";
  const methodFilter = searchParams.get("method") || "ALL";
  const currentPage = parseInt(searchParams.get("page") || "1", 10);
  const pageSize = 10;

  // debounce search
  const debouncedSearch = useDebounce(searchText, 400);

  // api calling hooks
  const { data, isLoading } = useLogs({
    projectId,
    search: debouncedSearch,
    method: methodFilter !== "ALL" ? methodFilter : undefined,
    page: currentPage,
    limit: pageSize,
  });

  // pagination object for ant d table
  const finalPagination: TablePaginationConfig = {
    current: currentPage,
    pageSize: pageSize,
    total: data?.total ?? 0,
    size: "middle",
    showSizeChanger: false,
    showTotal: (total, range) => `Showing ${range[0]}-${range[1]} of ${total}`,
  };

  // connect to sse stream
  const { pendingCount, resetCount } = useLogStream({ projectId, isLive });

  // handle pill click
  const handleMergePendingLogs = useCallback(() => {
    // reset sse pending count immediately
    resetCount();

    // reset url to page 1
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      newParams.set("page", "1");
      return newParams;
    });

    // invalidate logs query to trigger fresh fetch with current filters
    if (projectId) {
      queryClient.invalidateQueries({ queryKey: ["logs", projectId] });
    }
  }, [resetCount, setSearchParams, projectId]);

  // on change function for search bar
  const handleSearchChange = useCallback((value: string) => {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      if (value) {
        newParams.set("search", value);
      }
      else {
        newParams.delete("search");
      }
      newParams.set("page", "1");
      return newParams;
    });
  }, [setSearchParams]);

  // on change function for method filter
  const handleMethodChange = useCallback((value: string) => {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      if (value && value !== "ALL") {
        newParams.set("method", value);
      }
      else {
        newParams.delete("method");
      }
      newParams.set("page", "1");
      return newParams;
    });
  }, [setSearchParams]);

  // on change function for table pagination
  const handleTableChange = useCallback((newPagination: TablePaginationConfig) => {
    if (newPagination.current) {
      setSearchParams((prev) => {
        const newParams = new URLSearchParams(prev);
        newParams.set("page", newPagination.current!.toString());
        return newParams;
      });
    }
  }, [setSearchParams]);

  const tableData: MockLiveLog[] = useMemo(() => {
    if (!data?.data) return [];

    return data?.data?.map((log) => ({
      id: log._id,
      method: log.method,
      path: log.path,
      status: log.statusCode,
      duration: log.duration,
      receivedAt: log.receivedAt,
    }));
  }, [data?.data]);

  return (
    <div className="logs-page">
      <div className="logs-container">

        {pendingCount > 0 && isLive && (
          <div className="magic-pill-container">
            <Button
              type="primary"
              shape="round"
              icon={<ArrowUp size={16} />}
              onClick={handleMergePendingLogs}
              className="magic-pill-btn"
            >
              {pendingCount} New Request{pendingCount > 1 ? "s" : ""}
            </Button>
          </div>
        )}

        {/* header */}
        <ModuleHeader
          heading="Live Traffic"
          subHeading="Real-time mock API monitoring"
          icon={<Activity size={30} className="icon" />}
        />

        {/* search and filter */}
        <div className="search-filter-container">
          <SearchBar searchText={searchText} onSearchChange={handleSearchChange} />
          <MethodFilter methodFilter={methodFilter} onMethodChange={handleMethodChange} />
          <LiveToggle isLive={isLive} onToggle={setIsLive} />
        </div>

        {/* table */}
        <LogsTable
          data={tableData}
          pagination={finalPagination}
          onChange={handleTableChange}
          loading={isLoading}
        />

      </div>
    </div>
  );
}

export default LiveLogs;
