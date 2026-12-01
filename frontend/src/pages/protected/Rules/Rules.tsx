import { Plus, Server } from "lucide-react";
import ModuleHeader from "../../../components/common/ModuleHeader/ModuleHeader";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useCallback, useMemo } from "react";
import type { TablePaginationConfig } from "antd";
import RulesTable, { type MockRule } from "./components/RulesTable/RulesTable";
import SearchBar from "../../../components/common/SearchBar/SearchBar";
import MethodFilter from "../../../components/common/MethodFilter/MethodFilter";
import { useDebounce } from "../../../hooks/useDebounce";
import { useDeleteRule, useRules } from "../../../api/rules";
import "./rules.scss";


// Rules page
const Rules = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useSearchParams();

  // get values from search params
  const searchText = searchParams.get("search") || "";
  const methodFilter = searchParams.get("method") || "ALL";
  const currentPage = parseInt(searchParams.get("page") || "1", 10);
  const pageSize = 10;

  // debounce search
  const debouncedSearch = useDebounce(searchText, 400);

  // api calling hooks
  const { data, isLoading } = useRules({
    projectId,
    search: debouncedSearch,
    method: methodFilter !== "ALL" ? methodFilter : undefined,
    page: currentPage,
    limit: pageSize,
  });
  const deleteRuleMutation = useDeleteRule();

  // pagination object for ant d table
  const finalPagination: TablePaginationConfig = {
    current: currentPage,
    pageSize: pageSize,
    total: data?.total ?? 0,
    size: "middle",
    showSizeChanger: false,
    showTotal: (total, range) => `Showing ${range[0]}-${range[1]} of ${total}`,
  };

  // function to handle onclick on new endpoint button
  const handleNewEndpointClick = () => {
    navigate(`/project/${projectId}/rules/new`);
  }

  // function to delete a rule
  const handleDeleteRule = useCallback(async (ruleId: string) => {
    if (!projectId || !ruleId) return;

    deleteRuleMutation.mutate({
      projectId, ruleId
    });
  }, [projectId, deleteRuleMutation]);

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

  const tableData: MockRule[] = useMemo(() => {
    if (!data?.data) return [];

    return data?.data?.map((rule) => ({
      id: rule?._id,
      method: rule.method,
      path: rule.path,
      status: rule.statusCode,
      delay: rule.delay,
    }));
  }, [data?.data]);

  return (
    <div className="rules-page">
      <div className="rules-container">

        {/* header */}
        <ModuleHeader
          heading="Mock Endpoints"
          subHeading="Manage and configure your API mock rules."
          icon={<Server size={30} className="icon" />}
          showButton
          buttonLabel={
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Plus size={20} />
              New Endpoint
            </div>
          }
          onClick={handleNewEndpointClick}
        />

        {/* search and filter */}
        <div className="search-filter-container">
          <SearchBar searchText={searchText} onSearchChange={handleSearchChange} />
          <MethodFilter methodFilter={methodFilter} onMethodChange={handleMethodChange} />
        </div>

        {/* table */}
        <RulesTable
          data={tableData}
          pagination={finalPagination}
          onChange={handleTableChange}
          onDelete={handleDeleteRule}
          loading={isLoading || deleteRuleMutation.isPending}
        />
      </div>
    </div>
  )
}

export default Rules;
