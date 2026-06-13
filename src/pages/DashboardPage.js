import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getDashboardData } from '../services/mockApi';

const DashboardPage = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['dashboard'],
    queryFn: getDashboardData
  });

  if (isLoading) {
    return <div className="panel"><p>Loading dashboard data…</p></div>;
  }

  if (error) {
    return <div className="panel"><p>Unable to load dashboard data.</p></div>;
  }

  const maxMaintenance = Math.max(...data.maintenanceTrend.map((item) => item.value));

  return (
    <div className="page-stack">
      <section className="hero-banner">
        <div>
          <p className="eyebrow">Live mock overview</p>
          <h2>Operations intelligence at a glance</h2>
          <p>
            Review asset health, ticket activity, and inventory signals while the Django API is still being wired in.
          </p>
        </div>
        <div className="hero-badge">
          <span>Mock sync</span>
          <strong>Online</strong>
        </div>
      </section>

      <section className="grid stats-grid">
        {data.summary.map((item) => (
          <article className="stat-card" key={item.label}>
            <p>{item.label}</p>
            <h3>{item.value}</h3>
            <span>{item.change}</span>
          </article>
        ))}
      </section>

      <section className="grid chart-grid">
        <article className="panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Weekly trend</p>
              <h3>Maintenance activity</h3>
            </div>
          </div>
          <div className="bar-chart">
            {data.maintenanceTrend.map((point) => (
              <div className="bar-column" key={point.label}>
                <div
                  className="bar-fill"
                  style={{ height: `${(point.value / maxMaintenance) * 100}%` }}
                />
                <span>{point.label}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Asset health</p>
              <h3>Current distribution</h3>
            </div>
          </div>
          <div className="donut-chart">
            <div className="donut-ring">
              <strong>{data.assetHealth[0].value}%</strong>
              <span>healthy</span>
            </div>
            <div className="legend-list">
              {data.assetHealth.map((item) => (
                <div className="legend-item" key={item.label}>
                  <span className="legend-dot" />
                  <div>
                    <strong>{item.label}</strong>
                    <p>{item.value}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>
      </section>

      <section className="grid two-column-grid">
        <article className="panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Tickets</p>
              <h3>Current status breakdown</h3>
            </div>
          </div>
          <div className="stack-list">
            {data.ticketStatus.map((item) => (
              <div className="progress-row" key={item.label}>
                <div className="progress-meta">
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
                <div className="progress-bar">
                  <span style={{ width: `${item.value * 8}%` }} />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Alerts</p>
              <h3>Operational notifications</h3>
            </div>
          </div>
          <div className="alert-list">
            {data.alerts.map((alert) => (
              <div className="alert-item" key={alert.title}>
                <strong>{alert.title}</strong>
                <p>{alert.detail}</p>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
};

export default DashboardPage;
