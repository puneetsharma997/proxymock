import { memo, useCallback } from "react";
import "./response-body.scss";
import JsonEditor from "../../../../../components/common/JsonEditor/JsonEditor";

interface ResponseBodyProps {
  responseBody: string;
  onChange: (field: string, value: string) => void;
  isRuleFetching: boolean;
}

// Response Body component
const ResponseBody = memo(({ responseBody, onChange, isRuleFetching }: ResponseBodyProps) => {

  // on change function for json editor
  const handleEditorChange = useCallback((value: string) => {
    onChange("responseBody", value);
  }, [onChange]);

  return (
    <div className="response-body-section">
      <h3 className="section-title">3. RESPONSE BODY (JSON)</h3>

      <JsonEditor
        fileName="response.json"
        value={isRuleFetching ? "Loading..." : responseBody}
        onChange={handleEditorChange}
      />
    </div>
  );
});

export default ResponseBody;
