import { memo } from "react";
import "./response-setting.scss";
import { Input, Slider } from "antd";

interface ResponseSettingProps {
  statusCode: number;
  delay: number;
  onChange: (field: string, value: number) => void;
  isRuleFetching: boolean;
}

// Response Setting component
const ResponseSetting = memo(({statusCode, delay, onChange, isRuleFetching }: ResponseSettingProps) => {

  return (
    <div className="response-setting-section">
      <h3 className="section-title">2. RESPONSE SETTINGS</h3>

      <div className="settings-grid">
        {/* Status Code Input */}
        <div className="setting-group">
          <label className="setting-label">Status Code</label>
          <Input
            type="number"
            value={statusCode}
            onChange={(e) => onChange("statusCode", Number(e.target.value))}
            className="status-input"
            min={100}
            max={599}
            disabled={isRuleFetching}
          />
        </div>

        {/* Simulated Delay Slider */}
        <div className="setting-group">
          <label className="setting-label delay-label">
            Simulated Delay: <span className="delay-value">{isRuleFetching ? "Loading..." : `${delay}ms`}</span>
          </label>

          <div className="slider-wrapper">
            <Slider
              min={0}
              max={5000}
              step={100}
              value={delay}
              onChange={(val) => onChange("delay", val)}
              tooltip={{ formatter: null }}
              className="custom-slider"
              disabled={isRuleFetching}
            />
            <div className="slider-marks">
              <span>0ms</span>
              <span>5000ms</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
});

export default ResponseSetting;
