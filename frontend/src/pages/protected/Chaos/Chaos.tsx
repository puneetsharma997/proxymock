import { Clock, Database, Globe, Info, ShieldAlert, XCircle } from "lucide-react";
import "./chaos.scss";
import ChaosCard from "./components/ChaosCard/ChaosCard";
import { useCallback, useMemo, useState } from "react";
import ModuleHeader from "../../../components/common/ModuleHeader/ModuleHeader";
import { useParams } from "react-router-dom";
import { useChaosConfig, useUpdateChaosConfig } from "../../../api/chaos";

// Chaos Config
const CHAOS_CONFIG = [
  {
    id: "latencyEnabled",
    title: "Simulate Network Latency",
    description: (
      <>Add random delay between <strong>200ms to 1000ms</strong> to all responses. Great for testing loading spinners.</>
    ),
    icon: <Clock size={20} />,
  },
  {
    id: "errorRateEnabled",
    title: "Random 5xx Server Errors",
    description: (
      <>Fail <strong>10% of all requests</strong> with a 500 Internal Server Error. Tests your error boundaries and fallback UIs.</>
    ),
    icon: <XCircle size={20} />,
  },
  {
    id: "emptyStateEnabled",
    title: "Force Empty State",
    description: (
      <>Return <code className="inline-code">[]</code> or <code className="inline-code">{`{}`}</code> instead of mocked data. Tests "No results found" UI states.</>
    ),
    icon: <Database size={20} />,
  },
  {
    id: "corsBlockingEnabled",
    title: "Simulate CORS Blocking",
    description: "Omit CORS headers from responses to trigger browser-level CORS errors.",
    icon: <Globe size={20} />,
  },
] as const;

export type ChaosKeys = typeof CHAOS_CONFIG[number]["id"];

// Chaos page
const Chaos = () => {
  const { projectId } = useParams<{ projectId: string }>();

  // state to track which switch is currently updating
  const [updatingId, setUpdatingId] = useState<ChaosKeys | null>(null);

  // api calling hooks
  const { data: chaosSettings, isLoading } = useChaosConfig(projectId);
  const updateChaosMutation = useUpdateChaosConfig();

  const currentChaosSettings = useMemo<Record<ChaosKeys, boolean>>(() => {
    return chaosSettings || {
      latencyEnabled: false,
      errorRateEnabled: false,
      emptyStateEnabled: false,
      corsBlockingEnabled: false,
    };
  }, [chaosSettings]);

  // function to toggle switches
  const handleToggle = useCallback((id: ChaosKeys) => {
    if (!projectId) return;

    const newValue = !currentChaosSettings[id];
    setUpdatingId(id);

    // update the config object with new value
    updateChaosMutation.mutate(
      {
        projectId,
        payload: {
          ...currentChaosSettings,
          [id]: newValue,
        },
      },
      {  // reset updating id when api call finishes
        onSettled: () => {
          setUpdatingId(null);
        }
      }
    );
  }, [projectId, currentChaosSettings, updateChaosMutation]);

  return (
    <div className="chaos-page">
      <div className="chaos-container">

        {/* header */}
        <ModuleHeader
          heading="Chaos Mode"
          subHeading="Intentionally break your mock APIs to test frontend resilience, loading states, and error boundaries."
          icon={<ShieldAlert size={30} className="icon" />}
          variant="danger"
        />

        <div className="chaos-warning">
          <Info size={20} className="warning-icon" />
          <p className="warning-text">
            These settings apply globally to <strong>all endpoints</strong> in this project. Disable them when you want normal mock behavior.
          </p>
        </div>

        {/* chaos card stack*/}
        <div className="chaos-cards-stack">
          {CHAOS_CONFIG.map((card) => {
            return (
              <ChaosCard
                key={card.id}
                id={card.id}
                title={card.title}
                description={card.description}
                icon={card.icon}
                isActive={currentChaosSettings[card.id]}
                isUpdating={isLoading || updatingId === card.id}
                onToggle={handleToggle}
              />
            )
          })}
        </div>

      </div>
    </div>
  )
}

export default Chaos;
