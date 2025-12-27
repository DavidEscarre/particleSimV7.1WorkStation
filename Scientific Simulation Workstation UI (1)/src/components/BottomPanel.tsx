import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Particle, ReactionLog } from "../types/simulation";
import { Activity, ScrollText } from "lucide-react";

interface BottomPanelProps {
  reactionLog: ReactionLog[];
  particles: Particle[];
  time: number;
}

export function BottomPanel({
  reactionLog,
  particles,
  time,
}: BottomPanelProps) {
  const [activeTab, setActiveTab] = useState<
    "log" | "energy" | "timeline"
  >("log");

  // Calculate total system energy over time
  const energyData =
    particles.length > 0
      ? [
          {
            time: time.toFixed(2),
            kinetic: particles
              .reduce(
                (sum, p) =>
                  sum +
                  0.5 *
                    p.mass *
                    (p.velocity.x ** 2 + p.velocity.y ** 2),
                0,
              )
              .toFixed(2),
            particles: particles.length,
          },
        ]
      : [];

  return (
    <div className="flex flex-col h-full">
      {/* Tabs */}
      <div className="flex border-b border-gray-800">
        <button
          onClick={() => setActiveTab("log")}
          className={`px-4 py-2 text-sm transition-colors flex items-center gap-2 ${
            activeTab === "log"
              ? "bg-[#1a1a1a] text-blue-400 border-b-2 border-blue-400"
              : "text-gray-400 hover:text-gray-200"
          }`}
        >
          <ScrollText size={14} />
          Reaction Log
        </button>
        <button
          onClick={() => setActiveTab("energy")}
          className={`px-4 py-2 text-sm transition-colors flex items-center gap-2 ${
            activeTab === "energy"
              ? "bg-[#1a1a1a] text-blue-400 border-b-2 border-blue-400"
              : "text-gray-400 hover:text-gray-200"
          }`}
        >
          <Activity size={14} />
          Energy Graphs
        </button>
        <button
          onClick={() => setActiveTab("timeline")}
          className={`px-4 py-2 text-sm transition-colors flex items-center gap-2 ${
            activeTab === "timeline"
              ? "bg-[#1a1a1a] text-blue-400 border-b-2 border-blue-400"
              : "text-gray-400 hover:text-gray-200"
          }`}
        >
          <Activity size={14} />
          Timeline
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === "log" && (
          <div className="h-full overflow-y-auto p-4">
            {reactionLog.length === 0 ? (
              <div className="flex items-center justify-center h-full text-gray-500 text-sm">
                No reactions logged yet
              </div>
            ) : (
              <div className="space-y-2">
                {reactionLog.map((log, idx) => (
                  <div
                    key={idx}
                    className="bg-[#1a1a1a] rounded border border-gray-800 p-3 text-xs"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-blue-400">
                        {log.type}
                      </span>
                      <span className="text-gray-500">
                        {log.time.toFixed(2)} fs
                      </span>
                    </div>
                    <div className="text-gray-300 mb-2">
                      {log.description}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">
                        Particles: {log.particleIds.join(", ")}
                      </span>
                      <span
                        className={
                          log.energyChange < 0
                            ? "text-green-400"
                            : "text-red-400"
                        }
                      >
                        ΔE: {log.energyChange > 0 ? "+" : ""}
                        {log.energyChange.toFixed(2)} eV
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "energy" && (
          <div className="h-full p-4">
            {particles.length === 0 ? (
              <div className="flex items-center justify-center h-full text-gray-500 text-sm">
                Add particles to see energy graphs
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={energyData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#333"
                  />
                  <XAxis
                    dataKey="time"
                    stroke="#888"
                    label={{
                      value: "Time (fs)",
                      position: "insideBottom",
                      offset: -5,
                      fill: "#888",
                    }}
                  />
                  <YAxis
                    stroke="#888"
                    label={{
                      value: "Kinetic Energy",
                      angle: -90,
                      position: "insideLeft",
                      fill: "#888",
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1a1a1a",
                      border: "1px solid #444",
                      borderRadius: "4px",
                      color: "#fff",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="kinetic"
                    stroke="#00BFFF"
                    strokeWidth={2}
                    name="Kinetic Energy"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        )}

        {activeTab === "timeline" && (
          <div className="h-full p-4">
            <div className="bg-[#1a1a1a] rounded border border-gray-800 h-full p-4">
              <div className="text-sm text-gray-400 mb-4">
                System Timeline
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-500">
                    Current Time:
                  </span>
                  <span className="text-gray-300">
                    {time.toFixed(2)} fs
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">
                    Total Particles:
                  </span>
                  <span className="text-gray-300">
                    {particles.length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">
                    Total Reactions:
                  </span>
                  <span className="text-gray-300">
                    {reactionLog.length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">
                    Avg. Kinetic Energy:
                  </span>
                  <span className="text-gray-300">
                    {particles.length > 0
                      ? (
                          particles.reduce(
                            (sum, p) =>
                              sum +
                              0.5 *
                                p.mass *
                                (p.velocity.x ** 2 +
                                  p.velocity.y ** 2),
                            0,
                          ) / particles.length
                        ).toFixed(4)
                      : "0.0000"}
                  </span>
                </div>
              </div>

              {/* Timeline visualization - simple event markers */}
              <div className="mt-6">
                <div className="h-2 bg-[#0a0a0a] rounded relative">
                  {reactionLog.map((log, idx) => {
                    const position =
                      (log.time / Math.max(time, 1)) * 100;
                    return (
                      <div
                        key={idx}
                        className="absolute top-0 w-1 h-2 bg-blue-500"
                        style={{ left: `${position}%` }}
                        title={`${log.type} at ${log.time.toFixed(2)} fs`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}