import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../utils/constants";
import WelcomeSection from "../components/dashboard/WelcomeSection";
import ActionCard from "../components/dashboard/ActionCard";
import FeaturesGrid from "../components/dashboard/FeaturesGrid";
import SessionList from "../components/dashboard/SessionList";
import { useSession } from "../context/sessionContext.jsx";
import { FaExclamationCircle } from "react-icons/fa";

const Dashboard = () => {
  const { user } = useAuth();
  const { createSession, listSessions, error, loading } = useSession();
  const navigate = useNavigate();
  const [creating, setCreating] = useState(false);
  const [sessions, setSessions] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");

  const handleCreateSession = async () => {
    setCreating(true);
    const result = await createSession();
    if (result.success) {
      navigate(`${ROUTES.HOST}?roomId=${result.session.roomId}`);
    }
    setCreating(false);
  };

  useEffect(() => {
    const load = async () => {
      const result = await listSessions(statusFilter);
      if (result.success) {
        setSessions(result.sessions);
      }
    };
    load();
  }, [listSessions, statusFilter]);

  const handleRejoinSession = (session) => {
    if (session.status === "active") {
      if (session.isHost) {
        navigate(`${ROUTES.HOST}?roomId=${session.roomId}`);
      } else {
        navigate(`${ROUTES.JOIN}?roomId=${session.roomId}`);
      }
    }
  };

  const handleJoinSession = () => {
    navigate(ROUTES.JOIN);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-accent-50 to-primary-100">
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 blob blob-teal opacity-20" style={{ animationDelay: '0s' }}></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 blob blob-green opacity-20" style={{ animationDelay: '2s' }}></div>
      </div>

      <main className="dashboard-container relative z-10">
        <WelcomeSection userName={user?.name} />

        {/* Error Message */}
        {error && (
          <div className="max-w-2xl mx-auto mb-8 animate-slide-in-down">
            <div className="glass-card border-l-4 border-red-500 p-4 flex items-center gap-3">
              <FaExclamationCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
              <span className="text-red-700 font-medium">{error}</span>
            </div>
          </div>
        )}

        {/* Action Cards */}
        <ActionCard
          onCreateSession={handleCreateSession}
          onJoinSession={handleJoinSession}
          creating={creating}
        />

        {/* Features Grid */}
        <FeaturesGrid />

        {/* Sessions List */}
        <SessionList
          sessions={sessions}
          loading={loading}
          statusFilter={statusFilter}
          onFilterChange={setStatusFilter}
          onRejoinSession={handleRejoinSession}
        />
      </main>
    </div>
  );
};

export default Dashboard;
