import React from 'react';
import StatusBadge from './StatusBadge';

const PageHeader = ({ title, subtitle, moduleTag, statusLabel, statusVariant = 'cyan', actions }) => {
  return (
    <div className="page-header">
      <div className="page-header-main">
        {moduleTag && <span className="module-tag">{moduleTag}</span>}
        <div className="page-title-row">
          <h1 className="page-title">{title}</h1>
          {statusLabel && <StatusBadge label={statusLabel} variant={statusVariant} />}
        </div>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="page-header-actions">{actions}</div>}
    </div>
  );
};

export default PageHeader;
