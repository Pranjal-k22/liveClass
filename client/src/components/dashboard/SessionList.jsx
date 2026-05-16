import React from "react";
import { APP_CONFIG } from "../../utils/constants";
import { FaCircle, FaExternalLinkAlt, FaSpinner } from "react-icons/fa";
import { formatDate } from "../../utils/helpers";

const SessionList = ({
  sessions,
  loading,
  statusFilter,
  onFilterChange,
  onRejoinSession,
}) => {
  const statusBadge = (status) => {
    const map = {
      active: "status-live",
      ended: "status-completed",
    };
    return map[status] || "status-completed";
  };

  return (
    <div className="mt-16 max-w-5xl mx-auto glass-card p-8">
      {/* Header and Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
        <div>
          <h3 className="text-2xl font-bold text-gray-900">
            {APP_CONFIG.DASHBOARD_CONTENT.SESSIONS_LIST.HEADING}
          </h3>
          <p className="text-gray-600">
            {APP_CONFIG.DASHBOARD_CONTENT.SESSIONS_LIST.DESCRIPTION}
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <label className="text-sm font-semibold text-primary-700">Filter:</label>
          <select
            value={statusFilter}
            onChange={(e) => onFilterChange(e.target.value)}
            className="glass-input py-2 px-3"
          >
            <option value="all">
              {APP_CONFIG.DASHBOARD_CONTENT.SESSIONS_LIST.FILTER_ALL}
            </option>
            <option value="active">
              {APP_CONFIG.DASHBOARD_CONTENT.SESSIONS_LIST.FILTER_ACTIVE}
            </option>
            <option value="ended">
              {APP_CONFIG.DASHBOARD_CONTENT.SESSIONS_LIST.FILTER_ENDED}
            </option>
          </select>
        </div>
      </div>

      {/* Loading State */}
      {loading && sessions.length === 0 ? (
        <div className="flex items-center justify-center py-8 text-gray-600">
          <FaSpinner className="animate-spin h-5 w-5 mr-2" />
          {APP_CONFIG.DASHBOARD_CONTENT.SESSIONS_LIST.LOADING}
        </div>
      ) : sessions.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          {APP_CONFIG.DASHBOARD_CONTENT.SESSIONS_LIST.EMPTY}
        </div>
      ) : (
        <div className="space-y-4">
          {sessions.map((s) => (
            <div
              key={s.id}
              className="session-card"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                {/* Session Info */}
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    {/* Status Badge */}
                    <span className={`session-status ${statusBadge(s.status)}`}>
                      <FaCircle className="w-2 h-2 mr-2" />
                      {s.status}
                    </span>
                    
                    {/* Host Badge */}
                    {s.isHost && (
                      <span className="text-xs font-bold text-white bg-gradient-primary px-3 py-1 rounded-full">
                        🎤 Host
                      </span>
                    )}
                  </div>
                  
                  {/* Room ID */}
                  <div className="mt-2 text-lg font-bold text-gray-900">
                    Room: <span className="text-accent-600">{s.roomId}</span>
                  </div>
                  
                  {/* Session Details */}
                  <div className="mt-2 space-y-1 text-sm text-gray-600">
                    <div>Host: <span className="font-medium text-gray-700">{s.hostName}</span></div>
                    <div>Participants: <span className="font-medium text-primary-600">{s.participantCount}</span></div>
                    <div>
                      Started: <span className="font-medium">{s.startedAt ? formatDate(s.startedAt) : "N/A"}</span>
                      {s.endedAt && <>
                        <span className="mx-2">•</span>
                        Ended: <span className="font-medium">{formatDate(s.endedAt)}</span>
                      </>}
                    </div>
                  </div>
                </div>
                
                {/* Action Button */}
                <div className="flex items-center">
                  <button
                    onClick={() => onRejoinSession(s)}
                    disabled={s.status !== "active"}
                    className={`glass-button px-6 py-2 font-semibold transition-all ${
                      s.status === "active"
                        ? "glass-button-primary hover:shadow-glass-lg"
                        : "opacity-50 cursor-not-allowed bg-glass-200"
                    }`}
                  >
                    {s.status === "active" ? (
                      <>
                        {APP_CONFIG.DASHBOARD_CONTENT.SESSIONS_LIST.REJOIN_BUTTON}
                        <FaExternalLinkAlt className="inline w-4 h-4 ml-2" />
                      </>
                    ) : (
                      APP_CONFIG.DASHBOARD_CONTENT.SESSIONS_LIST.ENDED_BUTTON
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SessionList;
