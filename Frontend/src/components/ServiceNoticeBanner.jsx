import React, { useState } from "react";
import { AlertTriangle, Calendar, Clock, X, Info } from "lucide-react";
import { MotionDiv } from "../motion";

export default function ServiceNoticeBanner() {
  const [isVisible, setIsVisible] = useState(() => {
    try {
      return sessionStorage.getItem("api_sentinel_render_notice_dismissed") !== "true";
    } catch {
      return true;
    }
  });

  const handleDismiss = () => {
    setIsVisible(false);
    try {
      sessionStorage.setItem("api_sentinel_render_notice_dismissed", "true");
    } catch {
      // ignore in case storage is restricted
    }
  };

  if (!isVisible) return null;

  return (
    <MotionDiv
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="service-notice-banner"
    >
      <div className="notice-icon-container">
        <AlertTriangle size={22} className="notice-icon" />
      </div>

      <div className="notice-content">
        <div className="notice-header">
          <span className="notice-badge">Service Advisory</span>
          <span className="notice-tag">Resumes 1 December</span>
        </div>

        <h3 className="notice-title">
          Scheduled Service Resumption on 1 December
        </h3>

        <p className="notice-description">
          All background monitoring services, automated health checks, and alerting workers are temporarily paused because the <strong>Render free tier monthly limit has been reached</strong>. All services will automatically start working and resume full operation on <strong>1 December</strong> when the monthly quota resets.
        </p>

        <div className="notice-meta-grid">
          <div className="notice-meta-item">
            <Calendar size={14} />
            <span><strong>Resumption Date:</strong> 1 December 2026</span>
          </div>
          <div className="notice-meta-item">
            <Clock size={14} />
            <span><strong>Reason:</strong> Render Free Tier Limit Reached</span>
          </div>
          <div className="notice-meta-item">
            <Info size={14} />
            <span><strong>Status:</strong> Dashboard UI is active &bull; Automated workers will restart on 1 Dec</span>
          </div>
        </div>
      </div>

      <button
        onClick={handleDismiss}
        className="notice-dismiss-btn"
        title="Dismiss notice for this session"
        aria-label="Dismiss notice"
      >
        <X size={16} />
      </button>
    </MotionDiv>
  );
}
