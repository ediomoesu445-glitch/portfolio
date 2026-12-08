import type { MotionAssetId } from "@/content/types";
import { AblationChart } from "./AblationChart";
import { AnomalyEventTimeline } from "./AnomalyEventTimeline";
import { AnomalyTimeSeries } from "./AnomalyTimeSeries";
import { DashboardMock } from "./DashboardMock";
import { FindingsChart } from "./FindingsChart";
import { TransactionGraph } from "./TransactionGraph";

/** Resolves a project's declared motion asset to its component. */
export function MotionAsset({ id }: { id: MotionAssetId }) {
  switch (id) {
    case "anomaly-events":
      return <AnomalyEventTimeline />;
    case "anomaly-timeseries":
      return <AnomalyTimeSeries />;
    case "transaction-graph":
      return (
        <div className="grid gap-6">
          <AblationChart />
          <TransactionGraph />
        </div>
      );
    case "dashboard-mock":
      return <DashboardMock />;
    case "findings-chart":
      return <FindingsChart />;
  }
}
