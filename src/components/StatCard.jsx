import React from 'react';

const StatCard = ({ title, value, subtitle, icon: Icon, accent = 'cyan', badge }) => {
  return (
    <div className={`stat-card accent-${accent}`}>
      <div className="stat-card-top">
        <span className="stat-title">{title}</span>
        {Icon && (
          <div className={`stat-icon-box icon-${accent}`}>
            <Icon size={20} />
          </div>
        )}
      </div>
      <div className="stat-value-row">
        <span className="stat-value">{value}</span>
        {badge && <span className="stat-mini-badge">{badge}</span>}
      </div>
      {subtitle && <p className="stat-subtitle">{subtitle}</p>}
    </div>
  );
};

export default StatCard;
