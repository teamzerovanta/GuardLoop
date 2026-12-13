import React from 'react';

const ChartCard = ({ title, subtitle, badge, children, footer }) => {
  return (
    <div className="panel-card chart-card">
      <div className="panel-header">
        <div>
          <h3 className="panel-title">{title}</h3>
          {subtitle && <p className="panel-subtitle">{subtitle}</p>}
        </div>
        {badge && <span className="panel-tag">{badge}</span>}
      </div>
      <div className="chart-body">{children}</div>
      {footer && <div className="panel-footer">{footer}</div>}
    </div>
  );
};

export default ChartCard;
