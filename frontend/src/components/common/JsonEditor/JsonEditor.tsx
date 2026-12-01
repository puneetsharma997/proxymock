import { memo } from "react";
import CodeMirror from '@uiw/react-codemirror';
import { json, jsonParseLinter } from '@codemirror/lang-json';
import { linter } from '@codemirror/lint';
import "./json-editor.scss";
import { useThemeStore } from "../../../store";

interface JsonEditorProps {
  fileName?: string;
  value: string;
  onChange: (value: string) => void;
  readOnly?: boolean
}

// Json Editor component
const JsonEditor = memo(({ fileName = "data.json", value, onChange, readOnly= false }: JsonEditorProps) => {

  const { theme } = useThemeStore();
  const isDark = theme === "dark";

  return (
    <div className="json-editor-container">
      <div className="editor-header">
        <span className="file-name">{fileName}</span>
      </div>

      <CodeMirror
        value={value}
        theme={isDark ? "dark" : "light"}
        minHeight="200px"
        maxHeight="400px"
        extensions={[
          json(),
          linter(jsonParseLinter()),
        ]}
        onChange={onChange}
        className="custom-codemirror"
        basicSetup={{
          lineNumbers: false,
          foldGutter: true,
          highlightActiveLine: true,
          tabSize: 2,
          syntaxHighlighting: true,
        }}
        readOnly={readOnly}
      />
    </div>
  );
});

export default JsonEditor;