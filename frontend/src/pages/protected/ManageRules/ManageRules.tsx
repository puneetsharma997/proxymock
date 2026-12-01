import { ArrowLeft, Save } from "lucide-react";
import ModuleHeader from "../../../components/common/ModuleHeader/ModuleHeader";
import "./manage-rules.scss";
import { useNavigate, useParams } from "react-router-dom";
import { useCallback, useState } from "react";
import CustomButton from "../../../components/common/CustomButton/CustomButton";
import RequestMatcher from "./components/RequestMatcher/RequestMatcher";
import ResponseSetting from "./components/ResponseSetting/ResponseSetting";
import ResponseBody from "./components/ResponseBody/ResponseBody";
import CustomHeader from "./components/CustomHeader/CustomHeader";
import { Button } from "antd";
import toast from "react-hot-toast";
import { validateAndCleanRuleForm } from "../../../utils/ruleValidation";
import { useCreateRule, useRule } from "../../../api/rules";
import { useUpdateRule } from "../../../api/rules/useUpdateRule";

// manage Rules page for Create and Edit Rules
const ManageRules = () => {
  const navigate = useNavigate();
  const { projectId, ruleId } = useParams();
  const isEdit = Boolean(ruleId);

  // api calling hooks
  const createRuleMutation = useCreateRule();
  const updateRuleMutation = useUpdateRule();

  const { data: fetchedRule, isLoading: isRuleFetching } = useRule(projectId, ruleId);
  const isLoading = createRuleMutation.isPending || updateRuleMutation.isPending || isRuleFetching;

  // initial state (avoid recreating object on every render)
  const getInitialFormData = useCallback(() => ({
    method: "GET",
    path: "",
    statusCode: 200,
    delay: 0,
    responseBody: '{\n  "id": 1,\n  "name": "John Doe",\n  "role": "admin",\n  "active": true\n}',
    headers: [
      { key: "Content-Type", value: "application/json" }
    ],
  }), []);

  const [formData, setFormData] = useState(getInitialFormData);

  // track which ruleId was last loaded to avoid re-populating on every render
  const [appliedRuleId, setAppliedRuleId] = useState<string | null>(null);

  // adjust state during render
  if (isEdit && fetchedRule && appliedRuleId !== ruleId) {
    setAppliedRuleId(ruleId || null);
    setFormData({
      method: fetchedRule.method,
      path: fetchedRule.path,
      statusCode: fetchedRule.statusCode,
      delay: fetchedRule.delay,
      responseBody: JSON.stringify(fetchedRule.responseBody, null, 2),
      headers: Object.entries(fetchedRule.customHeaders || {}).map(([key, value]) => ({
        key,
        value: String(value),
      })),
    });
  }
  else if (!isEdit && appliedRuleId !== null) {
    setAppliedRuleId(null);
    setFormData(getInitialFormData());
  }

  // function to go back
  const handleBackClick = () => {
    navigate(`/project/${projectId}/rules/`);
  };

  // generic on change function for form fields
  const handleFormChange = useCallback((field: string, value: unknown) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  // form submission function
  const handleSave = () => {
    if (!projectId) return;

    const result = validateAndCleanRuleForm(formData);
    if (!result.isValid || !result.cleanedData) {
      toast.error(result.errorMessage || "Invalid form data.");
      return;
    }

    const { cleanedData } = result;

    // update rule
    if (isEdit && ruleId) {
      updateRuleMutation.mutate(
        {
          projectId,
          ruleId,
          method: cleanedData.method,
          path: cleanedData.path,
          statusCode: cleanedData.statusCode,
          delay: cleanedData.delay,
          responseBody: cleanedData.responseBody,
          customHeaders: cleanedData.headers,
        },
        {
          onSuccess: () => {
            navigate(`/project/${projectId}/rules/`);
          }
        },
      );
    }

    // create a new rule
    else {
      createRuleMutation.mutate(
        {
          projectId,
          method: cleanedData?.method,
          path: cleanedData?.path,
          statusCode: cleanedData?.statusCode,
          delay: cleanedData?.delay,
          responseBody: cleanedData?.responseBody,
          customHeaders: cleanedData?.headers,
        },
        {
          onSuccess: () => {
            navigate(`/project/${projectId}/rules`);
          }
        },
      );
    }
  };

  return (
    <div className="manage-rule-page">
      <div className="manage-rule-container">

        {/* header */}
        <div className="manage-rule-header">
          <Button
            type="text"
            className="back-icon"
            onClick={handleBackClick}
          >
            <ArrowLeft size={20} className="icon" />
          </Button>
          <ModuleHeader
            heading={isEdit ? "Edit Endpoint" : "Create New Endpoint"}
            subHeading={isEdit ? "Update your mock server response." : "Define how your mock server should respond."}
          />
        </div>

        <div className="manage-rule-content">
          <div className="form-wrapper">
            <RequestMatcher
              method={formData.method}
              path={formData.path}
              onChange={handleFormChange}
              isRuleFetching={isRuleFetching}
            />
            <ResponseSetting
              statusCode={formData.statusCode}
              delay={formData.delay}
              onChange={handleFormChange}
              isRuleFetching={isRuleFetching}
            />
            <ResponseBody
              responseBody={formData.responseBody}
              onChange={handleFormChange}
              isRuleFetching={isRuleFetching}
            />
            <CustomHeader
              headers={formData.headers}
              onChange={handleFormChange}
              isRuleFetching={isRuleFetching}
            />
          </div>

          <div className="form-actions">
            <CustomButton
              label="Cancel"
              type="text"
              onClick={handleBackClick}
              disabled={isLoading}
              className="cancel-btn"
            />
            <CustomButton
              label={isEdit ? "Update Endpoint" : "Create Endpoint"}
              type="primary"
              icon={<Save size={16} />}
              iconPlacement="start"
              shadowEffect="always-glow"
              onClick={handleSave}
              loading={isLoading}
              className="save-btn"
            />
          </div>
        </div>

      </div>
    </div>
  )
}

export default ManageRules;