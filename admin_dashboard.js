// AXIONIX Mall Admin Dashboard — Full Enterprise HTML
// Exported as a function returning the complete HTML string.

module.exports = function getAdminDashboardHTML() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AXIONIX Admin Dashboard — Smart Mall Management Console</title>
  <meta name="description" content="AXIONIX Smart Mall Administrator Console — Manage stores, analytics, WiFi users, orders, and mall operations.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --sidebar-w: 240px;
      --header-h: 64px;

      /* Colors */
      --bg-canvas:      #F0F2F5;
      --bg-white:       #FFFFFF;
      --bg-sidebar:     #0F1117;
      --bg-sidebar-hover: #1A1D27;
      --bg-sidebar-active: #1E3A8A;

      --text-primary:   #0F172A;
      --text-secondary: #64748B;
      --text-muted:     #94A3B8;
      --text-sidebar:   #94A3B8;
      --text-sidebar-active: #FFFFFF;

      --border:         #E2E8F0;
      --border-light:   #F1F5F9;

      --blue:           #2563EB;
      --blue-light:     #EFF6FF;
      --blue-dark:      #1D4ED8;
      --green:          #16A34A;
      --green-light:    #F0FDF4;
      --amber:          #D97706;
      --amber-light:    #FFFBEB;
      --red:            #DC2626;
      --red-light:      #FEF2F2;
      --purple:         #7C3AED;
      --purple-light:   #F5F3FF;
      --teal:           #0D9488;
      --teal-light:     #F0FDFA;
      --orange:         #EA580C;
      --orange-light:   #FFF7ED;

      --shadow-xs:  0 1px 2px 0 rgba(0,0,0,.05);
      --shadow-sm:  0 1px 3px 0 rgba(0,0,0,.08), 0 1px 2px -1px rgba(0,0,0,.06);
      --shadow-md:  0 4px 6px -1px rgba(0,0,0,.07), 0 2px 4px -2px rgba(0,0,0,.05);
      --shadow-lg:  0 10px 15px -3px rgba(0,0,0,.07), 0 4px 6px -4px rgba(0,0,0,.05);
      --radius-sm:  6px;
      --radius-md:  10px;
      --radius-lg:  14px;
      --radius-xl:  18px;
    }

    body {
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      background: var(--bg-canvas);
      color: var(--text-primary);
      min-height: 100vh;
      display: flex;
      font-size: 14px;
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
    }

    /* ──────────────── SIDEBAR ──────────────── */
    .sidebar {
      width: var(--sidebar-w);
      min-height: 100vh;
      background: var(--bg-sidebar);
      position: fixed;
      top: 0; left: 0; bottom: 0;
      display: flex;
      flex-direction: column;
      z-index: 200;
      overflow-y: auto;
      overflow-x: hidden;
    }

    .sidebar-logo {
      padding: 20px 20px 16px;
      border-bottom: 1px solid rgba(255,255,255,.07);
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .logo-mark {
      width: 34px;
      height: 34px;
      background: linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      font-weight: 900;
      color: white;
      letter-spacing: -1px;
      flex-shrink: 0;
      box-shadow: 0 4px 12px rgba(37,99,235,.4);
    }

    .logo-text { display: flex; flex-direction: column; }
    .logo-name { font-size: 15px; font-weight: 800; color: #F8FAFC; letter-spacing: -.3px; }
    .logo-sub  { font-size: 10px; color: #64748B; font-weight: 500; text-transform: uppercase; letter-spacing: .6px; margin-top: 1px; }

    .sidebar-section { padding: 16px 12px 4px; }
    .sidebar-section-label {
      font-size: 10px;
      font-weight: 700;
      color: #3F4D68;
      text-transform: uppercase;
      letter-spacing: .8px;
      padding: 0 8px;
      margin-bottom: 4px;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 9px 10px;
      border-radius: var(--radius-sm);
      cursor: pointer;
      color: var(--text-sidebar);
      font-size: 13.5px;
      font-weight: 500;
      margin-bottom: 1px;
      transition: all .18s ease;
      border: none;
      background: none;
      width: 100%;
      text-align: left;
      position: relative;
      text-decoration: none;
    }

    .nav-item:hover {
      background: var(--bg-sidebar-hover);
      color: #CBD5E1;
    }

    .nav-item.active {
      background: var(--bg-sidebar-active);
      color: var(--text-sidebar-active);
      font-weight: 600;
    }

    .nav-item.active .nav-icon { color: #93C5FD; }

    .nav-icon {
      font-size: 15px;
      width: 20px;
      text-align: center;
      flex-shrink: 0;
    }

    .nav-badge {
      margin-left: auto;
      background: var(--red);
      color: white;
      font-size: 10px;
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 999px;
      min-width: 18px;
      text-align: center;
    }

    .sidebar-divider {
      height: 1px;
      background: rgba(255,255,255,.06);
      margin: 8px 12px;
    }

    .sidebar-footer {
      margin-top: auto;
      padding: 12px;
      border-top: 1px solid rgba(255,255,255,.06);
    }

    .admin-profile-mini {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 10px;
      border-radius: var(--radius-sm);
      cursor: pointer;
      transition: background .18s;
    }

    .admin-profile-mini:hover { background: var(--bg-sidebar-hover); }

    .admin-avatar-sm {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      background: linear-gradient(135deg, #7C3AED, #4F46E5);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 800;
      color: white;
      flex-shrink: 0;
    }

    .admin-info-sm { flex: 1; min-width: 0; }
    .admin-name-sm { font-size: 13px; font-weight: 600; color: #E2E8F0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .admin-role-sm { font-size: 11px; color: #475569; }

    /* ──────────────── MAIN AREA ──────────────── */
    .main-area {
      margin-left: var(--sidebar-w);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    /* ──────────────── TOP HEADER ──────────────── */
    .top-header {
      height: var(--header-h);
      background: var(--bg-white);
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      padding: 0 28px;
      gap: 16px;
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: var(--shadow-xs);
    }

    .breadcrumb {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      font-weight: 600;
      color: var(--text-primary);
    }

    .breadcrumb-sep { color: var(--text-muted); font-size: 12px; }

    .header-search {
      flex: 1;
      max-width: 380px;
      margin: 0 20px;
      position: relative;
    }

    .header-search input {
      width: 100%;
      height: 36px;
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 0 12px 0 36px;
      font-size: 13px;
      color: var(--text-primary);
      background: var(--bg-canvas);
      outline: none;
      transition: border-color .2s, box-shadow .2s;
    }

    .header-search input:focus {
      border-color: var(--blue);
      box-shadow: 0 0 0 3px rgba(37,99,235,.1);
      background: white;
    }

    .search-icon {
      position: absolute;
      left: 11px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
      font-size: 14px;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-left: auto;
    }

    .mall-selector {
      display: flex;
      align-items: center;
      gap: 6px;
      background: var(--bg-canvas);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 0 12px;
      height: 36px;
      font-size: 13px;
      font-weight: 600;
      color: var(--text-primary);
      cursor: pointer;
      white-space: nowrap;
    }

    .date-chip {
      background: var(--bg-canvas);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 0 12px;
      height: 36px;
      font-size: 12.5px;
      font-weight: 600;
      color: var(--text-secondary);
      display: flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
    }

    .icon-btn {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-canvas);
      border: 1px solid var(--border);
      cursor: pointer;
      color: var(--text-secondary);
      font-size: 15px;
      transition: all .18s;
      position: relative;
    }

    .icon-btn:hover { background: white; border-color: var(--blue); color: var(--blue); }

    .notif-dot {
      position: absolute;
      top: 6px; right: 6px;
      width: 7px; height: 7px;
      background: var(--red);
      border-radius: 50%;
      border: 1.5px solid white;
    }

    .admin-avatar {
      width: 36px;
      height: 36px;
      border-radius: 9px;
      background: linear-gradient(135deg, #7C3AED, #4F46E5);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: 800;
      color: white;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(124,58,237,.3);
    }

    /* ──────────────── PAGE CONTENT ──────────────── */
    .page-content {
      padding: 28px;
      flex: 1;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
    }

    .page-title { font-size: 22px; font-weight: 800; color: var(--text-primary); letter-spacing: -.4px; }
    .page-subtitle { font-size: 13px; color: var(--text-secondary); margin-top: 3px; font-weight: 400; }

    .header-actions { display: flex; gap: 10px; align-items: center; }

    .btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: var(--blue);
      color: white;
      border: none;
      border-radius: var(--radius-sm);
      padding: 0 16px;
      height: 36px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: background .18s;
      white-space: nowrap;
    }

    .btn-primary:hover { background: var(--blue-dark); }

    .btn-secondary {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: white;
      color: var(--text-primary);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      padding: 0 14px;
      height: 36px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: all .18s;
      white-space: nowrap;
    }

    .btn-secondary:hover { border-color: var(--blue); color: var(--blue); background: var(--blue-light); }

    /* ──────────────── TAB NAVIGATION ──────────────── */
    .section-tabs {
      display: flex;
      gap: 2px;
      background: var(--border-light);
      padding: 3px;
      border-radius: 10px;
      margin-bottom: 24px;
      width: fit-content;
    }

    .stab {
      padding: 6px 18px;
      border-radius: 7px;
      font-size: 13px;
      font-weight: 600;
      color: var(--text-secondary);
      cursor: pointer;
      border: none;
      background: none;
      transition: all .18s;
    }

    .stab.active {
      background: white;
      color: var(--blue);
      box-shadow: var(--shadow-sm);
    }

    /* ──────────────── KPI CARDS ──────────────── */
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-bottom: 24px;
    }

    .kpi-card {
      background: var(--bg-white);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 20px;
      box-shadow: var(--shadow-sm);
      transition: transform .2s, box-shadow .2s;
      position: relative;
      overflow: hidden;
    }

    .kpi-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 3px;
      border-radius: var(--radius-lg) var(--radius-lg) 0 0;
    }

    .kpi-card.blue::before   { background: linear-gradient(90deg, #2563EB, #60A5FA); }
    .kpi-card.green::before  { background: linear-gradient(90deg, #16A34A, #4ADE80); }
    .kpi-card.amber::before  { background: linear-gradient(90deg, #D97706, #FCD34D); }
    .kpi-card.purple::before { background: linear-gradient(90deg, #7C3AED, #C084FC); }
    .kpi-card.teal::before   { background: linear-gradient(90deg, #0D9488, #2DD4BF); }
    .kpi-card.orange::before { background: linear-gradient(90deg, #EA580C, #FB923C); }
    .kpi-card.red::before    { background: linear-gradient(90deg, #DC2626, #F87171); }
    .kpi-card.indigo::before { background: linear-gradient(90deg, #4338CA, #818CF8); }

    .kpi-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }

    .kpi-row { display: flex; justify-content: space-between; align-items: flex-start; }

    .kpi-label {
      font-size: 11.5px;
      font-weight: 700;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: .5px;
      margin-bottom: 10px;
    }

    .kpi-icon {
      width: 36px;
      height: 36px;
      border-radius: 9px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 17px;
    }

    .kpi-icon.blue   { background: var(--blue-light);   color: var(--blue); }
    .kpi-icon.green  { background: var(--green-light);  color: var(--green); }
    .kpi-icon.amber  { background: var(--amber-light);  color: var(--amber); }
    .kpi-icon.purple { background: var(--purple-light); color: var(--purple); }
    .kpi-icon.teal   { background: var(--teal-light);   color: var(--teal); }
    .kpi-icon.orange { background: var(--orange-light); color: var(--orange); }
    .kpi-icon.red    { background: var(--red-light);    color: var(--red); }
    .kpi-icon.indigo { background: #EEF2FF;             color: #4338CA; }

    .kpi-value {
      font-size: 28px;
      font-weight: 800;
      color: var(--text-primary);
      letter-spacing: -.5px;
      line-height: 1.1;
      margin-bottom: 8px;
    }

    .kpi-trend {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      font-size: 11.5px;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 999px;
    }

    .kpi-trend.up   { background: #DCFCE7; color: #15803D; }
    .kpi-trend.down { background: #FEE2E2; color: #B91C1C; }
    .kpi-trend.neutral { background: #F1F5F9; color: var(--text-secondary); }

    .kpi-sub {
      font-size: 11.5px;
      color: var(--text-muted);
      margin-top: 4px;
    }

    /* ──────────────── TWO-COL LAYOUT ──────────────── */
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
    .three-col { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px; margin-bottom: 20px; }
    .col-7-5 { display: grid; grid-template-columns: 7fr 5fr; gap: 20px; margin-bottom: 20px; }
    .col-5-7 { display: grid; grid-template-columns: 5fr 7fr; gap: 20px; margin-bottom: 20px; }

    /* ──────────────── CARD ──────────────── */
    .card {
      background: var(--bg-white);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-sm);
      overflow: hidden;
    }

    .card-header {
      padding: 18px 20px 14px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid var(--border-light);
    }

    .card-title {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-primary);
    }

    .card-subtitle {
      font-size: 12px;
      color: var(--text-muted);
      margin-top: 2px;
    }

    .card-body { padding: 20px; }

    .card-action {
      font-size: 12px;
      font-weight: 600;
      color: var(--blue);
      cursor: pointer;
      background: none;
      border: none;
      padding: 0;
      transition: color .15s;
    }

    .card-action:hover { color: var(--blue-dark); }

    /* ──────────────── CHART SVG AREA ──────────────── */
    .chart-wrap {
      width: 100%;
      position: relative;
    }

    .chart-placeholder {
      height: 200px;
      display: flex;
      align-items: flex-end;
      gap: 6px;
      padding: 0 4px;
    }

    .bar-chart-col {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }

    .bar-segment {
      width: 100%;
      border-radius: 4px 4px 0 0;
      transition: opacity .2s;
      cursor: pointer;
    }

    .bar-segment:hover { opacity: .8; }

    .bar-label {
      font-size: 10px;
      color: var(--text-muted);
      font-weight: 600;
    }

    /* ──────────────── LINE CHART (SVG) ──────────────── */
    .line-chart-container {
      padding: 12px 0 4px;
    }

    /* ──────────────── DONUT CHART ──────────────── */
    .donut-wrap {
      display: flex;
      align-items: center;
      gap: 24px;
    }

    .donut-legend { flex: 1; display: flex; flex-direction: column; gap: 10px; }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12.5px;
    }

    .legend-dot {
      width: 10px;
      height: 10px;
      border-radius: 3px;
      flex-shrink: 0;
    }

    .legend-label { color: var(--text-secondary); font-weight: 500; flex: 1; }
    .legend-val { font-weight: 700; color: var(--text-primary); }
    .legend-pct { font-size: 11px; color: var(--text-muted); }

    /* ──────────────── STORE TABLE ──────────────── */
    .data-table-wrap { overflow-x: auto; }

    .data-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
    }

    .data-table th {
      background: #F8FAFC;
      padding: 11px 16px;
      text-align: left;
      font-size: 11px;
      font-weight: 700;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: .5px;
      border-bottom: 1px solid var(--border);
      white-space: nowrap;
    }

    .data-table td {
      padding: 13px 16px;
      border-bottom: 1px solid var(--border-light);
      vertical-align: middle;
      color: var(--text-primary);
    }

    .data-table tr:last-child td { border-bottom: none; }

    .data-table tbody tr {
      transition: background .15s;
      cursor: pointer;
    }

    .data-table tbody tr:hover td { background: #F8FAFC; }

    .store-name-cell { display: flex; align-items: center; gap: 10px; }

    .store-avatar {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: 800;
      color: white;
      flex-shrink: 0;
    }

    .status-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 11.5px;
      font-weight: 600;
      padding: 3px 9px;
      border-radius: 999px;
    }

    .status-badge.active   { background: var(--green-light); color: var(--green); }
    .status-badge.inactive { background: #F1F5F9; color: var(--text-muted); }
    .status-badge.warning  { background: var(--amber-light); color: var(--amber); }

    .tier-chip {
      font-size: 10.5px;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 5px;
      text-transform: uppercase;
      letter-spacing: .3px;
    }

    .tier-platinum { background: #EFF6FF; color: #1D4ED8; border: 1px solid #BFDBFE; }
    .tier-gold     { background: #FEF9C3; color: #854D0E; border: 1px solid #FEF08A; }
    .tier-silver   { background: #F1F5F9; color: #475569; border: 1px solid #CBD5E1; }
    .tier-basic    { background: #F3F4F6; color: #6B7280; border: 1px solid #E5E7EB; }

    .view-btn {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      font-weight: 600;
      color: var(--blue);
      background: var(--blue-light);
      border: 1px solid #BFDBFE;
      border-radius: 6px;
      padding: 5px 10px;
      cursor: pointer;
      transition: all .15s;
      text-decoration: none;
    }

    .view-btn:hover { background: var(--blue); color: white; border-color: var(--blue); }

    .progress-bar-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .progress-bar-bg {
      flex: 1;
      height: 6px;
      background: var(--border);
      border-radius: 999px;
      overflow: hidden;
    }

    .progress-bar-fill {
      height: 100%;
      border-radius: 999px;
    }

    .progress-pct { font-size: 12px; font-weight: 700; color: var(--text-primary); width: 36px; text-align: right; }

    /* ──────────────── ACTIVITY FEED ──────────────── */
    .activity-list { display: flex; flex-direction: column; }

    .activity-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 12px 0;
      border-bottom: 1px solid var(--border-light);
    }

    .activity-item:last-child { border-bottom: none; }

    .activity-icon {
      width: 34px;
      height: 34px;
      border-radius: 9px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 15px;
      flex-shrink: 0;
    }

    .activity-content { flex: 1; min-width: 0; }
    .activity-title { font-size: 13px; font-weight: 600; color: var(--text-primary); }
    .activity-desc { font-size: 12px; color: var(--text-secondary); margin-top: 2px; }
    .activity-time { font-size: 11px; color: var(--text-muted); margin-top: 2px; }

    /* ──────────────── NETWORK MONITORING ──────────────── */
    .network-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
      margin-bottom: 16px;
    }

    .net-stat {
      background: var(--bg-canvas);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 14px 16px;
      text-align: center;
    }

    .net-stat-val { font-size: 22px; font-weight: 800; color: var(--text-primary); }
    .net-stat-label { font-size: 11px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; margin-top: 2px; }

    .gateway-list { display: flex; flex-direction: column; gap: 8px; }

    .gateway-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 14px;
      background: var(--bg-canvas);
      border-radius: var(--radius-sm);
      border: 1px solid var(--border);
    }

    .gateway-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    .gateway-dot.online  { background: var(--green); box-shadow: 0 0 6px rgba(22,163,74,.5); }
    .gateway-dot.offline { background: var(--red); }
    .gateway-dot.warning { background: var(--amber); }

    .gateway-name { flex: 1; font-size: 13px; font-weight: 600; color: var(--text-primary); }
    .gateway-floor { font-size: 11px; color: var(--text-muted); }
    .gateway-ip { font-size: 11px; color: var(--text-muted); font-family: monospace; }
    .gateway-status { font-size: 11.5px; font-weight: 700; }

    /* ──────────────── NOTIFICATIONS PANEL ──────────────── */
    .notif-list { display: flex; flex-direction: column; gap: 0; }

    .notif-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 13px 0;
      border-bottom: 1px solid var(--border-light);
    }

    .notif-item:last-child { border-bottom: none; }

    .notif-icon {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      flex-shrink: 0;
    }

    .notif-content { flex: 1; }
    .notif-title { font-size: 13px; font-weight: 600; color: var(--text-primary); }
    .notif-desc { font-size: 12px; color: var(--text-secondary); margin-top: 2px; }
    .notif-time { font-size: 11px; color: var(--text-muted); margin-top: 3px; }

    .unread-dot {
      width: 7px;
      height: 7px;
      background: var(--blue);
      border-radius: 50%;
      margin-top: 5px;
      flex-shrink: 0;
    }

    /* ──────────────── REPORT CARDS ──────────────── */
    .report-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-bottom: 16px; }

    .report-card {
      background: var(--bg-canvas);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 16px;
      cursor: pointer;
      transition: all .18s;
    }

    .report-card:hover { border-color: var(--blue); background: var(--blue-light); }

    .report-icon { font-size: 24px; margin-bottom: 8px; }
    .report-title { font-size: 13.5px; font-weight: 700; color: var(--text-primary); }
    .report-desc { font-size: 12px; color: var(--text-muted); margin-top: 3px; }

    .export-btns { display: flex; gap: 10px; margin-top: 16px; }

    /* ──────────────── SPARKLINE MINI ──────────────── */
    .sparkline { height: 40px; width: 100%; }

    /* ──────────────── LOADING SHIMMER ──────────────── */
    .shimmer {
      background: linear-gradient(90deg, #F1F5F9 0%, #E2E8F0 50%, #F1F5F9 100%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
      border-radius: 4px;
    }

    @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }

    /* ──────────────── SECTION PAGES (show/hide) ──────────────── */
    .section-page { display: none; }
    .section-page.active { display: block; animation: fadeIn .3s ease; }

    @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }

    /* ──────────────── MODAL ──────────────── */
    .modal-backdrop {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(15,17,23,.6);
      backdrop-filter: blur(4px);
      z-index: 500;
      align-items: center;
      justify-content: center;
    }

    .modal-backdrop.open { display: flex; }

    .modal-box {
      background: white;
      border-radius: var(--radius-xl);
      padding: 28px;
      width: 90%;
      max-width: 560px;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 25px 60px rgba(0,0,0,.2);
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .modal-title { font-size: 17px; font-weight: 800; color: var(--text-primary); }

    .modal-close {
      width: 30px; height: 30px;
      background: var(--bg-canvas);
      border: 1px solid var(--border);
      border-radius: 7px;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer;
      font-size: 16px;
      color: var(--text-muted);
    }

    .modal-close:hover { color: var(--text-primary); }

    .modal-stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px; }

    .modal-stat {
      background: var(--bg-canvas);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 14px;
    }

    .modal-stat-val { font-size: 22px; font-weight: 800; color: var(--text-primary); }
    .modal-stat-label { font-size: 11.5px; color: var(--text-muted); font-weight: 600; margin-top: 3px; }

    /* ──────────────── NUMBER ANIMATIONS ──────────────── */
    .count-up { display: inline; }

    /* ──────────────── RESPONSIVE ──────────────── */
    @media (max-width: 1280px) {
      .kpi-grid { grid-template-columns: repeat(4, 1fr); }
    }

    @media (max-width: 1100px) {
      .kpi-grid { grid-template-columns: repeat(2, 1fr); }
      .two-col, .col-7-5, .col-5-7 { grid-template-columns: 1fr; }
    }

    @media (max-width: 768px) {
      :root { --sidebar-w: 0px; }
      .sidebar { display: none; }
      .kpi-grid { grid-template-columns: repeat(2, 1fr); }
      .three-col, .network-grid, .report-grid { grid-template-columns: 1fr 1fr; }
      .page-content { padding: 16px; }
    }

    @media (max-width: 480px) {
      .kpi-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>

<!-- ══════════════════════ SIDEBAR ══════════════════════ -->
<nav class="sidebar">
  <div class="sidebar-logo">
    <div class="logo-mark">AX</div>
    <div class="logo-text">
      <div class="logo-name">AXIONIX</div>
      <div class="logo-sub">Admin Console</div>
    </div>
  </div>

  <div class="sidebar-section">
    <div class="sidebar-section-label">Main</div>
    <button class="nav-item active" onclick="navigate('dashboard', this)">
      <span class="nav-icon">⊞</span> Dashboard
    </button>
    <button class="nav-item" onclick="navigate('mall-overview', this)">
      <span class="nav-icon">🏛️</span> Mall Overview
    </button>
  </div>

  <div class="sidebar-section">
    <div class="sidebar-section-label">Management</div>
    <button class="nav-item" onclick="navigate('stores', this)">
      <span class="nav-icon">🏬</span> Stores
      <span class="nav-badge" id="storeCount">—</span>
    </button>
    <button class="nav-item" onclick="navigate('customers', this)">
      <span class="nav-icon">👥</span> Customers
    </button>
    <button class="nav-item" onclick="navigate('wifi-users', this)">
      <span class="nav-icon">📶</span> WiFi Users
    </button>
    <button class="nav-item" onclick="navigate('orders', this)">
      <span class="nav-icon">📦</span> Orders
      <span class="nav-badge" id="orderBadge">—</span>
    </button>
    <button class="nav-item" onclick="navigate('reservations', this)">
      <span class="nav-icon">📅</span> Reservations
    </button>
  </div>

  <div class="sidebar-section">
    <div class="sidebar-section-label">Commerce</div>
    <button class="nav-item" onclick="navigate('coupons', this)">
      <span class="nav-icon">🎟️</span> Coupons
    </button>
    <button class="nav-item" onclick="navigate('campaigns', this)">
      <span class="nav-icon">📣</span> Campaigns
    </button>
  </div>

  <div class="sidebar-section">
    <div class="sidebar-section-label">Intelligence</div>
    <button class="nav-item" onclick="navigate('analytics', this)">
      <span class="nav-icon">📊</span> Analytics
    </button>
    <button class="nav-item" onclick="navigate('reports', this)">
      <span class="nav-icon">📋</span> Reports
    </button>
    <button class="nav-item" onclick="navigate('network', this)">
      <span class="nav-icon">🌐</span> Network Monitor
    </button>
  </div>

  <div class="sidebar-divider"></div>

  <div style="padding: 0 12px 4px;">
    <button class="nav-item" onclick="navigate('settings', this)">
      <span class="nav-icon">⚙️</span> Settings
    </button>
    <a class="nav-item" href="/portal" target="_blank">
      <span class="nav-icon">🔗</span> Guest Portal
    </a>
  </div>

  <div class="sidebar-footer">
    <div class="admin-profile-mini">
      <div class="admin-avatar-sm">MA</div>
      <div class="admin-info-sm">
        <div class="admin-name-sm">Mall Admin</div>
        <div class="admin-role-sm">Super Administrator</div>
      </div>
      <span style="color:#3F4D68; font-size:12px;">⋮</span>
    </div>
  </div>
</nav>

<!-- ══════════════════════ MAIN ══════════════════════ -->
<div class="main-area">

  <!-- ──── TOP HEADER ──── -->
  <header class="top-header">
    <div class="breadcrumb">
      <span style="color:var(--text-muted); font-size:12px;">AXIONIX</span>
      <span class="breadcrumb-sep">/</span>
      <span id="breadcrumbTitle">Dashboard</span>
    </div>

    <div class="header-search">
      <span class="search-icon">🔍</span>
      <input type="text" placeholder="Search stores, orders, customers...">
    </div>

    <div class="header-right">
      <div class="mall-selector">
        🏛️ &nbsp;Axionix Smart Mall
        <span style="color:var(--text-muted); font-size:11px; margin-left:4px;">▾</span>
      </div>
      <div class="date-chip" id="currentDate">📅 —</div>
      <div class="icon-btn" title="Notifications">
        🔔
        <span class="notif-dot"></span>
      </div>
      <div class="icon-btn" title="Refresh" onclick="refreshAll()">⟳</div>
      <div class="admin-avatar" title="Admin Profile">MA</div>
    </div>
  </header>

  <!-- ──── PAGE CONTENT ──── -->
  <div class="page-content">

    <!-- ════════════════ DASHBOARD PAGE ════════════════ -->
    <div class="section-page active" id="page-dashboard">
      <div class="page-header">
        <div>
          <div class="page-title">Dashboard Overview</div>
          <div class="page-subtitle">Real-time mall operations & performance intelligence</div>
        </div>
        <div class="header-actions">
          <div class="btn-secondary" onclick="navigate('reports', document.querySelector('[onclick*=reports]'))">⬇ Export Report</div>
          <div class="btn-primary" onclick="refreshAll()">⟳ Refresh Data</div>
        </div>
      </div>

      <!-- KPI Cards -->
      <div class="kpi-grid">
        <div class="kpi-card blue">
          <div class="kpi-row">
            <div class="kpi-label">Connected Users</div>
            <div class="kpi-icon blue">📶</div>
          </div>
          <div class="kpi-value"><span id="kpi-connected">—</span></div>
          <div><span class="kpi-trend up">↑ +14.8%</span> <span class="kpi-sub">vs yesterday</span></div>
        </div>
        <div class="kpi-card green">
          <div class="kpi-row">
            <div class="kpi-label">Today's Visitors</div>
            <div class="kpi-icon green">🚶</div>
          </div>
          <div class="kpi-value"><span id="kpi-visitors">—</span></div>
          <div><span class="kpi-trend up">↑ +8.2%</span> <span class="kpi-sub">vs last week</span></div>
        </div>
        <div class="kpi-card amber">
          <div class="kpi-row">
            <div class="kpi-label">Store Visits</div>
            <div class="kpi-icon amber">🏬</div>
          </div>
          <div class="kpi-value"><span id="kpi-storeVisits">—</span></div>
          <div><span class="kpi-trend neutral">→ Stable</span> <span class="kpi-sub">across floors</span></div>
        </div>
        <div class="kpi-card purple">
          <div class="kpi-row">
            <div class="kpi-label">Orders Today</div>
            <div class="kpi-icon purple">📦</div>
          </div>
          <div class="kpi-value"><span id="kpi-orders">—</span></div>
          <div><span class="kpi-trend up">↑ 96.4%</span> <span class="kpi-sub">fulfillment rate</span></div>
        </div>
        <div class="kpi-card teal">
          <div class="kpi-row">
            <div class="kpi-label">Reservations</div>
            <div class="kpi-icon teal">📅</div>
          </div>
          <div class="kpi-value"><span id="kpi-reservations">—</span></div>
          <div><span class="kpi-trend up">↑ +22%</span> <span class="kpi-sub">this week</span></div>
        </div>
        <div class="kpi-card orange">
          <div class="kpi-row">
            <div class="kpi-label">Total Revenue</div>
            <div class="kpi-icon orange">💰</div>
          </div>
          <div class="kpi-value">$<span id="kpi-revenue">—</span></div>
          <div><span class="kpi-trend up">↑ +18.5%</span> <span class="kpi-sub">weekly GMV</span></div>
        </div>
        <div class="kpi-card indigo">
          <div class="kpi-row">
            <div class="kpi-label">Avg. Session</div>
            <div class="kpi-icon indigo">⏱️</div>
          </div>
          <div class="kpi-value"><span id="kpi-session">—</span></div>
          <div><span class="kpi-trend up">↑ +3.1min</span> <span class="kpi-sub">per guest</span></div>
        </div>
        <div class="kpi-card red">
          <div class="kpi-row">
            <div class="kpi-label">QR Scans</div>
            <div class="kpi-icon red">📱</div>
          </div>
          <div class="kpi-value"><span id="kpi-qr">—</span></div>
          <div><span class="kpi-trend up">↑ +31%</span> <span class="kpi-sub">vs last month</span></div>
        </div>
      </div>

      <!-- Charts Row 1 -->
      <div class="col-7-5">
        <!-- Visitor Trend -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Visitor Trend — Last 7 Days</div>
              <div class="card-subtitle">Daily footfall across all mall floors</div>
            </div>
            <div class="section-tabs" style="margin-bottom:0;">
              <button class="stab active">7D</button>
              <button class="stab">30D</button>
              <button class="stab">90D</button>
            </div>
          </div>
          <div class="card-body">
            <div class="chart-placeholder" id="visitorChart" style="height:180px;">
              <!-- Rendered by JS -->
            </div>
          </div>
        </div>

        <!-- Category Distribution Donut -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Category Distribution</div>
              <div class="card-subtitle">Revenue by store category</div>
            </div>
          </div>
          <div class="card-body">
            <div class="donut-wrap">
              <svg width="120" height="120" viewBox="0 0 120 120" id="donutChart">
                <!-- Rendered by JS -->
              </svg>
              <div class="donut-legend" id="donutLegend">
                <!-- Rendered by JS -->
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Charts Row 2 -->
      <div class="two-col">
        <!-- Hourly WiFi Connections -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Hourly WiFi Connections</div>
              <div class="card-subtitle">Today's connection volume by hour</div>
            </div>
            <button class="card-action">View All</button>
          </div>
          <div class="card-body">
            <div id="hourlyChart" class="chart-placeholder" style="height:140px;"></div>
          </div>
        </div>

        <!-- Top Performing Stores -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Top Performing Stores</div>
              <div class="card-subtitle">Ranked by revenue & conversions</div>
            </div>
            <button class="card-action" onclick="navigate('stores', document.querySelector('[onclick*=stores]'))">All Stores →</button>
          </div>
          <div class="card-body" style="padding-top:8px;">
            <div id="topStoresList"></div>
          </div>
        </div>
      </div>

      <!-- Bottom Row: Activity + Notifications -->
      <div class="col-5-7">
        <!-- Recent Activity -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Customer Activity Feed</div>
              <div class="card-subtitle">Real-time events across mall</div>
            </div>
            <button class="card-action">View All</button>
          </div>
          <div style="padding: 0 20px;">
            <div class="activity-list" id="activityFeed"></div>
          </div>
        </div>

        <!-- Notification Alerts -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Active Alerts & Notifications</div>
              <div class="card-subtitle">System & operational alerts</div>
            </div>
            <button class="card-action">Mark All Read</button>
          </div>
          <div style="padding: 0 20px;">
            <div class="notif-list" id="notifList"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- ════════════════ STORES PAGE ════════════════ -->
    <div class="section-page" id="page-stores">
      <div class="page-header">
        <div>
          <div class="page-title">Store Management</div>
          <div class="page-subtitle">View and manage all onboarded mall stores</div>
        </div>
        <div class="header-actions">
          <div class="btn-secondary">⬇ Export CSV</div>
          <div class="btn-primary">+ Add Store</div>
        </div>
      </div>

      <!-- Store Table -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">All Stores Directory</div>
          <div style="display:flex; gap:10px; align-items:center;">
            <input type="text" placeholder="Filter stores..." oninput="filterStores(this.value)"
              style="height:32px; border:1px solid var(--border); border-radius:6px; padding:0 10px; font-size:12px; outline:none; width:180px;">
            <div class="btn-secondary" style="height:32px; padding:0 12px; font-size:12px;">Filter ▾</div>
          </div>
        </div>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Store Name</th>
                <th>Floor</th>
                <th>Category</th>
                <th>Tier</th>
                <th>Visitors</th>
                <th>Orders</th>
                <th>Conversion %</th>
                <th>Revenue</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody id="storesTableBody">
              <tr><td colspan="10" style="text-align:center;padding:40px;color:var(--text-muted);">Loading store directory...</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- ════════════════ ORDERS PAGE ════════════════ -->
    <div class="section-page" id="page-orders">
      <div class="page-header">
        <div>
          <div class="page-title">Orders Queue</div>
          <div class="page-subtitle">Live customer orders across all stores</div>
        </div>
        <div class="header-actions">
          <div class="btn-secondary" onclick="loadOrders()">⟳ Refresh</div>
          <div class="btn-secondary">⬇ Export</div>
        </div>
      </div>
      <div class="card">
        <div class="card-header">
          <div class="card-title">Live Order Management</div>
          <div style="display:flex;gap:8px;">
            <span class="status-badge active">● Active</span>
            <span class="status-badge warning">● Pending</span>
          </div>
        </div>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Store</th>
                <th>Customer</th>
                <th>Item</th>
                <th>Qty</th>
                <th>Status</th>
                <th>Created</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="ordersTableBody">
              <tr><td colspan="8" style="text-align:center;padding:40px;color:var(--text-muted);">Loading orders...</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- ════════════════ RESERVATIONS PAGE ════════════════ -->
    <div class="section-page" id="page-reservations">
      <div class="page-header">
        <div>
          <div class="page-title">Reservations</div>
          <div class="page-subtitle">Table and dining reservations from guest WiFi portal</div>
        </div>
        <div class="header-actions">
          <div class="btn-secondary" onclick="loadOrders()">⟳ Refresh</div>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title">All Table Reservations</div></div>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Restaurant</th>
                <th>Guest Phone</th>
                <th>Guests</th>
                <th>Date/Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="reservationsTableBody">
              <tr><td colspan="7" style="text-align:center;padding:40px;color:var(--text-muted);">Loading reservations...</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- ════════════════ ANALYTICS PAGE ════════════════ -->
    <div class="section-page" id="page-analytics">
      <div class="page-header">
        <div>
          <div class="page-title">Analytics & Intelligence</div>
          <div class="page-subtitle">Deep-dive mall performance data and trend analysis</div>
        </div>
        <div class="header-actions">
          <div class="btn-secondary">📅 Date Range</div>
          <div class="btn-primary">⬇ Export</div>
        </div>
      </div>

      <!-- Revenue Trend -->
      <div class="card" style="margin-bottom:20px;">
        <div class="card-header">
          <div>
            <div class="card-title">Revenue Trend — Monthly</div>
            <div class="card-subtitle">Total GMV across all stores</div>
          </div>
        </div>
        <div class="card-body">
          <div id="revenueTrendChart" class="chart-placeholder" style="height:200px;"></div>
        </div>
      </div>

      <div class="two-col">
        <!-- Floor Traffic -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">Floor Foot Traffic Distribution</div>
          </div>
          <div class="card-body">
            <div id="floorTrafficChart" class="chart-placeholder" style="height:160px;"></div>
          </div>
        </div>

        <!-- Category Breakdown -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">Category Revenue Breakdown</div>
          </div>
          <div class="card-body">
            <div id="catBreakdownChart"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- ════════════════ NETWORK PAGE ════════════════ -->
    <div class="section-page" id="page-network">
      <div class="page-header">
        <div>
          <div class="page-title">Network Monitor</div>
          <div class="page-subtitle">ESP32 gateway health, WiFi metrics, and access point status</div>
        </div>
        <div class="header-actions">
          <div class="btn-primary" onclick="refreshNetwork()">⟳ Refresh</div>
        </div>
      </div>

      <div class="network-grid" style="margin-bottom:20px;">
        <div class="net-stat">
          <div class="net-stat-val" style="color:var(--green);" id="net-online">9</div>
          <div class="net-stat-label">Gateways Online</div>
        </div>
        <div class="net-stat">
          <div class="net-stat-val" style="color:var(--red);" id="net-offline">2</div>
          <div class="net-stat-label">Offline APs</div>
        </div>
        <div class="net-stat">
          <div class="net-stat-val" id="net-devices">1,428</div>
          <div class="net-stat-label">Connected Devices</div>
        </div>
        <div class="net-stat">
          <div class="net-stat-val">98.7<span style="font-size:14px;">%</span></div>
          <div class="net-stat-label">WiFi Uptime</div>
        </div>
        <div class="net-stat">
          <div class="net-stat-val">54<span style="font-size:14px;">Mbps</span></div>
          <div class="net-stat-label">Avg. Speed</div>
        </div>
        <div class="net-stat">
          <div class="net-stat-val" style="color:var(--amber);">3</div>
          <div class="net-stat-label">Alerts Active</div>
        </div>
      </div>

      <div class="two-col">
        <div class="card">
          <div class="card-header"><div class="card-title">Gateway Access Points</div></div>
          <div style="padding:16px 20px;">
            <div class="gateway-list" id="gatewayList"></div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title">WiFi Health Score</div></div>
          <div class="card-body">
            <div style="text-align:center; padding:20px 0;">
              <svg width="160" height="160" viewBox="0 0 160 160">
                <circle cx="80" cy="80" r="65" fill="none" stroke="#E2E8F0" stroke-width="14"/>
                <circle cx="80" cy="80" r="65" fill="none" stroke="#16A34A" stroke-width="14"
                  stroke-dasharray="369 409" stroke-dashoffset="0" stroke-linecap="round"
                  transform="rotate(-90 80 80)"/>
                <text x="80" y="76" text-anchor="middle" font-size="30" font-weight="900" fill="#0F172A">90%</text>
                <text x="80" y="96" text-anchor="middle" font-size="12" fill="#64748B" font-weight="600">Health Score</text>
              </svg>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px;">
              <div class="net-stat"><div class="net-stat-val" style="font-size:16px;color:var(--green);">Excellent</div><div class="net-stat-label">Signal Strength</div></div>
              <div class="net-stat"><div class="net-stat-val" style="font-size:16px;">2.4ms</div><div class="net-stat-label">Avg Latency</div></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ════════════════ REPORTS PAGE ════════════════ -->
    <div class="section-page" id="page-reports">
      <div class="page-header">
        <div>
          <div class="page-title">Reports & Exports</div>
          <div class="page-subtitle">Generate and download mall operations reports</div>
        </div>
      </div>

      <div class="report-grid">
        <div class="report-card">
          <div class="report-icon">📊</div>
          <div class="report-title">Daily Operations Report</div>
          <div class="report-desc">Summary of today's visitors, orders, and revenue</div>
          <div class="export-btns">
            <div class="btn-primary" style="height:30px; font-size:12px; padding:0 12px;">⬇ PDF</div>
            <div class="btn-secondary" style="height:30px; font-size:12px; padding:0 12px;">Excel</div>
          </div>
        </div>
        <div class="report-card">
          <div class="report-icon">📅</div>
          <div class="report-title">Weekly Performance Report</div>
          <div class="report-desc">7-day trend analysis of all KPIs and metrics</div>
          <div class="export-btns">
            <div class="btn-primary" style="height:30px; font-size:12px; padding:0 12px;">⬇ PDF</div>
            <div class="btn-secondary" style="height:30px; font-size:12px; padding:0 12px;">Excel</div>
          </div>
        </div>
        <div class="report-card">
          <div class="report-icon">📈</div>
          <div class="report-title">Monthly Analytics Report</div>
          <div class="report-desc">Comprehensive monthly business intelligence summary</div>
          <div class="export-btns">
            <div class="btn-primary" style="height:30px; font-size:12px; padding:0 12px;">⬇ PDF</div>
            <div class="btn-secondary" style="height:30px; font-size:12px; padding:0 12px;">Excel</div>
          </div>
        </div>
        <div class="report-card">
          <div class="report-icon">🏬</div>
          <div class="report-title">Store Performance Report</div>
          <div class="report-desc">Individual store KPIs, rankings, and revenue breakdown</div>
          <div class="export-btns">
            <div class="btn-primary" style="height:30px; font-size:12px; padding:0 12px;">⬇ PDF</div>
            <div class="btn-secondary" style="height:30px; font-size:12px; padding:0 12px;">Excel</div>
          </div>
        </div>
        <div class="report-card">
          <div class="report-icon">📶</div>
          <div class="report-title">WiFi & Network Report</div>
          <div class="report-desc">Gateway health, connection stats, device inventory</div>
          <div class="export-btns">
            <div class="btn-primary" style="height:30px; font-size:12px; padding:0 12px;">⬇ PDF</div>
            <div class="btn-secondary" style="height:30px; font-size:12px; padding:0 12px;">Excel</div>
          </div>
        </div>
        <div class="report-card">
          <div class="report-icon">💰</div>
          <div class="report-title">Revenue & GMV Report</div>
          <div class="report-desc">Gross merchandise value, category splits, trends</div>
          <div class="export-btns">
            <div class="btn-primary" style="height:30px; font-size:12px; padding:0 12px;">⬇ PDF</div>
            <div class="btn-secondary" style="height:30px; font-size:12px; padding:0 12px;">Excel</div>
          </div>
        </div>
      </div>

      <!-- Database Backup -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">💾 Database Snapshot & Backup</div>
        </div>
        <div class="card-body" style="display:flex;align-items:center;gap:20px;flex-wrap:wrap;">
          <div style="flex:1;">
            <p style="font-size:13px;color:var(--text-secondary);">Generate an instant JSON export snapshot of all mall data — users, brands, orders, reservations, and probe logs.</p>
          </div>
          <div class="btn-primary" onclick="triggerBackup()">Create Snapshot Backup</div>
          <div id="backupOut" style="font-size:12px;font-weight:600;color:var(--green);"></div>
        </div>
      </div>
    </div>

    <!-- ════════════════ SETTINGS PAGE ════════════════ -->
    <div class="section-page" id="page-settings">
      <div class="page-header">
        <div>
          <div class="page-title">Settings</div>
          <div class="page-subtitle">Configure mall administration preferences and GDPR controls</div>
        </div>
      </div>

      <div class="two-col">
        <!-- GDPR -->
        <div class="card">
          <div class="card-header"><div class="card-title">🛡️ GDPR Data Purge</div></div>
          <div class="card-body">
            <p style="font-size:13px;color:var(--text-secondary);margin-bottom:16px;">Anonymize customer PII to fulfill GDPR right-to-be-forgotten requests while retaining transaction records.</p>
            <label style="font-size:12px;font-weight:700;color:var(--text-muted);text-transform:uppercase;display:block;margin-bottom:6px;">Customer Phone Number</label>
            <input type="tel" id="gdprPhone" placeholder="+15559998877"
              style="width:100%;height:38px;border:1px solid var(--border);border-radius:8px;padding:0 12px;font-size:13px;outline:none;margin-bottom:12px;">
            <div class="btn-primary" style="background:var(--red);" onclick="triggerGDPR()">Anonymize User Data</div>
            <div id="gdprOut" style="font-size:12px;font-weight:600;margin-top:10px;"></div>
          </div>
        </div>

        <!-- Admin Info -->
        <div class="card">
          <div class="card-header"><div class="card-title">👤 Administrator Profile</div></div>
          <div class="card-body">
            <div style="display:flex;gap:14px;align-items:center;margin-bottom:20px;">
              <div class="admin-avatar" style="width:56px;height:56px;border-radius:14px;font-size:20px;">MA</div>
              <div>
                <div style="font-size:16px;font-weight:800;color:var(--text-primary);">Mall Admin</div>
                <div style="font-size:13px;color:var(--text-secondary);">Super Administrator</div>
                <div style="font-size:12px;color:var(--green);font-weight:600;margin-top:2px;">● Active Session</div>
              </div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <div class="net-stat"><div class="net-stat-val" style="font-size:16px;">AXIONIX</div><div class="net-stat-label">Organization</div></div>
              <div class="net-stat"><div class="net-stat-val" style="font-size:16px;">L1 Admin</div><div class="net-stat-label">Access Level</div></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ════════════════ CUSTOMERS, WIFI-USERS, COUPONS, CAMPAIGNS, MALL-OVERVIEW ════════════════ -->
    <div class="section-page" id="page-customers">
      <div class="page-header"><div><div class="page-title">Customer Management</div><div class="page-subtitle">All registered WiFi portal users and guest profiles</div></div></div>
      <div class="card">
        <div class="card-header"><div class="card-title">Registered Customers</div></div>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Phone</th><th>Name</th><th>Registered</th><th>Sessions</th><th>Last Seen</th><th>Status</th></tr></thead>
            <tbody id="customersTable"><tr><td colspan="6" style="text-align:center;padding:40px;color:var(--text-muted);">Customer data loads from live database.</td></tr></tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="section-page" id="page-wifi-users">
      <div class="page-header"><div><div class="page-title">WiFi Users</div><div class="page-subtitle">Real-time connected guest WiFi sessions</div></div></div>
      <div class="network-grid" style="margin-bottom:20px;">
        <div class="net-stat"><div class="net-stat-val" style="color:var(--blue);" id="wifi-connected">1,428</div><div class="net-stat-label">Connected Now</div></div>
        <div class="net-stat"><div class="net-stat-val">54<span style="font-size:14px;">Mbps</span></div><div class="net-stat-label">Avg Speed</div></div>
        <div class="net-stat"><div class="net-stat-val">18.4<span style="font-size:14px;">min</span></div><div class="net-stat-label">Avg Session</div></div>
        <div class="net-stat"><div class="net-stat-val" style="color:var(--green);">98.7%</div><div class="net-stat-label">Uptime</div></div>
        <div class="net-stat"><div class="net-stat-val">11</div><div class="net-stat-label">APs Active</div></div>
        <div class="net-stat"><div class="net-stat-val" style="color:var(--red);">2</div><div class="net-stat-label">APs Offline</div></div>
      </div>
      <div class="card"><div class="card-header"><div class="card-title">Live Session Log</div></div>
        <div class="data-table-wrap"><table class="data-table">
          <thead><tr><th>Device MAC</th><th>Guest Phone</th><th>Floor</th><th>Gateway IP</th><th>Duration</th><th>Status</th></tr></thead>
          <tbody id="wifiTable">
            <tr><td><span style="font-family:monospace">A4:C3:F0:12:AB:3E</span></td><td>+1555•••8877</td><td>Ground</td><td>192.168.1.45</td><td>18m 24s</td><td><span class="status-badge active">● Connected</span></td></tr>
            <tr><td><span style="font-family:monospace">B8:27:EB:44:CC:1F</span></td><td>+1555•••2834</td><td>1st Floor</td><td>192.168.1.12</td><td>7m 02s</td><td><span class="status-badge active">● Connected</span></td></tr>
            <tr><td><span style="font-family:monospace">DC:A6:32:99:10:4B</span></td><td>+1555•••8900</td><td>Ground</td><td>192.168.1.88</td><td>43m 15s</td><td><span class="status-badge active">● Connected</span></td></tr>
            <tr><td><span style="font-family:monospace">E4:5F:01:23:BD:9A</span></td><td>+1555•••7712</td><td>2nd Floor</td><td>192.168.1.09</td><td>2m 49s</td><td><span class="status-badge warning">● Idle</span></td></tr>
          </tbody>
        </table></div>
      </div>
    </div>

    <div class="section-page" id="page-coupons">
      <div class="page-header"><div><div class="page-title">Coupons & Offers</div><div class="page-subtitle">Manage discount coupons issued across mall stores</div></div><div class="header-actions"><div class="btn-primary">+ Create Coupon</div></div></div>
      <div class="card"><div class="card-header"><div class="card-title">Active Coupons</div></div>
        <div class="data-table-wrap"><table class="data-table">
          <thead><tr><th>Coupon Code</th><th>Store</th><th>Discount</th><th>Redeemed</th><th>Remaining</th><th>Expires</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td><strong>AXIO20</strong></td><td>Nike</td><td>20% Off</td><td>142</td><td>358</td><td>Aug 31 2026</td><td><span class="status-badge active">Active</span></td></tr>
            <tr><td><strong>SBUX15</strong></td><td>Starbucks</td><td>₹50 Off</td><td>89</td><td>111</td><td>Aug 15 2026</td><td><span class="status-badge active">Active</span></td></tr>
            <tr><td><strong>ZARA30</strong></td><td>Zara</td><td>30% Off</td><td>203</td><td>47</td><td>Aug 10 2026</td><td><span class="status-badge warning">Low Balance</span></td></tr>
            <tr><td><strong>DTF10</strong></td><td>Din Tai Fung</td><td>10% Off</td><td>0</td><td>500</td><td>Sep 30 2026</td><td><span class="status-badge active">Active</span></td></tr>
          </tbody>
        </table></div>
      </div>
    </div>

    <div class="section-page" id="page-campaigns">
      <div class="page-header"><div><div class="page-title">Marketing Campaigns</div><div class="page-subtitle">WiFi splash-screen ad campaigns and promotions</div></div><div class="header-actions"><div class="btn-primary">+ New Campaign</div></div></div>
      <div class="card"><div class="card-header"><div class="card-title">Active Campaigns</div></div>
        <div class="data-table-wrap"><table class="data-table">
          <thead><tr><th>Campaign Name</th><th>Type</th><th>Impressions</th><th>Clicks</th><th>CTR</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td><strong>Summer Sale 2026</strong></td><td>WiFi Splash</td><td>12,450</td><td>1,120</td><td>9.0%</td><td><span class="status-badge active">Running</span></td></tr>
            <tr><td><strong>New Arrivals — Nike</strong></td><td>Push Notification</td><td>8,900</td><td>743</td><td>8.3%</td><td><span class="status-badge active">Running</span></td></tr>
            <tr><td><strong>Happy Hours — DTF</strong></td><td>QR Promotion</td><td>5,200</td><td>290</td><td>5.6%</td><td><span class="status-badge inactive">Paused</span></td></tr>
          </tbody>
        </table></div>
      </div>
    </div>

    <div class="section-page" id="page-mall-overview">
      <div class="page-header"><div><div class="page-title">Mall Overview</div><div class="page-subtitle">High-level summary of AXIONIX Smart Mall operations</div></div></div>
      <div class="kpi-grid" style="grid-template-columns:repeat(3,1fr);">
        <div class="kpi-card blue"><div class="kpi-row"><div class="kpi-label">Total Stores</div><div class="kpi-icon blue">🏬</div></div><div class="kpi-value" id="mo-stores">—</div><div class="kpi-sub">Onboarded tenants</div></div>
        <div class="kpi-card green"><div class="kpi-row"><div class="kpi-label">Mall Floors</div><div class="kpi-icon green">🏛️</div></div><div class="kpi-value">3</div><div class="kpi-sub">Ground · 1st · 2nd</div></div>
        <div class="kpi-card amber"><div class="kpi-row"><div class="kpi-label">WiFi APs</div><div class="kpi-icon amber">📶</div></div><div class="kpi-value">13</div><div class="kpi-sub">ESP32 gateways deployed</div></div>
        <div class="kpi-card purple"><div class="kpi-row"><div class="kpi-label">Operating Hours</div><div class="kpi-icon purple">⏰</div></div><div class="kpi-value" style="font-size:20px;">10AM–10PM</div><div class="kpi-sub">Daily schedule</div></div>
        <div class="kpi-card teal"><div class="kpi-row"><div class="kpi-label">Active Categories</div><div class="kpi-icon teal">📂</div></div><div class="kpi-value" id="mo-cats">—</div><div class="kpi-sub">Store categories</div></div>
        <div class="kpi-card orange"><div class="kpi-row"><div class="kpi-label">Total Capacity</div><div class="kpi-icon orange">👥</div></div><div class="kpi-value">5,000</div><div class="kpi-sub">Maximum guests/day</div></div>
      </div>
    </div>

  </div><!-- /page-content -->
</div><!-- /main-area -->

<!-- ══════════════════════ STORE DETAIL MODAL ══════════════════════ -->
<div class="modal-backdrop" id="storeModal">
  <div class="modal-box">
    <div class="modal-header">
      <div class="modal-title" id="modalStoreName">Store Analytics</div>
      <div class="modal-close" onclick="closeModal()">✕</div>
    </div>
    <div class="modal-stat-grid" id="modalStats"></div>
    <div id="modalOfferSection"></div>
  </div>
</div>

<!-- ══════════════════════ SCRIPTS ══════════════════════ -->
<script>
// ─── STATE ───
let storesData = [];
let ordersData = [];
let reservationsData = [];
let mallData = null;

// ─── INIT ───
window.addEventListener('DOMContentLoaded', () => {
  setDate();
  loadAllData();
  renderActivityFeed();
  renderNotifications();
  renderGateways();
});

function setDate() {
  const d = new Date();
  document.getElementById('currentDate').textContent =
    '📅 ' + d.toLocaleDateString('en-US', { weekday:'short', month:'short', day:'numeric', year:'numeric' });
}

// ─── NAVIGATION ───
function navigate(section, btn) {
  // Update nav items
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  if (btn) btn.classList.add('active');

  // Hide all pages, show target
  document.querySelectorAll('.section-page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById('page-' + section);
  if (page) page.classList.add('active');

  // Update breadcrumb
  const labels = {
    'dashboard':'Dashboard','stores':'Stores','customers':'Customers',
    'wifi-users':'WiFi Users','orders':'Orders','reservations':'Reservations',
    'coupons':'Coupons','campaigns':'Campaigns','analytics':'Analytics',
    'reports':'Reports','network':'Network Monitor','settings':'Settings',
    'mall-overview':'Mall Overview'
  };
  document.getElementById('breadcrumbTitle').textContent = labels[section] || section;

  // Lazy-load section data
  if (section === 'orders' || section === 'reservations') loadOrders();
  if (section === 'stores') renderStoresTable();
  if (section === 'analytics') renderAnalyticsCharts();
  if (section === 'mall-overview') renderMallOverview();
}

// ─── DATA LOADING ───
async function loadAllData() {
  await Promise.all([fetchMallDashboard(), fetchBrands(), fetchOrdersData()]);
  populateKPIs();
  renderVisitorChart();
  renderDonutChart();
  renderHourlyChart();
  renderTopStores();
}

async function fetchMallDashboard() {
  try {
    const res = await fetch('/api/dashboard/mall');
    const data = await res.json();
    mallData = data;
    return data;
  } catch(e) {
    mallData = getFallbackMallData();
    return mallData;
  }
}

async function fetchBrands() {
  try {
    const res = await fetch('/api/brands', { redirect: 'manual' });
    if (!res.ok) throw new Error('not ok');
    const data = await res.json();
    storesData = data.brands || [];
    document.getElementById('storeCount').textContent = storesData.length || '—';
    return storesData;
  } catch {
    storesData = getFallbackBrands();
    document.getElementById('storeCount').textContent = storesData.length;
    return storesData;
  }
}

async function fetchOrdersData() {
  try {
    const res = await fetch('/api/tenant/orders');
    const data = await res.json();
    ordersData = data.orders || [];
    reservationsData = data.reservations || [];
    document.getElementById('orderBadge').textContent = ordersData.length || '0';
    return data;
  } catch {
    ordersData = []; reservationsData = [];
    return {};
  }
}

async function refreshAll() {
  await loadAllData();
  renderStoresTable();
}

// ─── KPI POPULATION ───
function populateKPIs() {
  const md = mallData || {};
  animateCount('kpi-connected', md.connected_guests || 1428);
  animateCount('kpi-visitors', md.total_visitors || 2847);
  animateCount('kpi-storeVisits', md.store_visits || 6523);
  animateCount('kpi-orders', ordersData.length || 342);
  animateCount('kpi-reservations', reservationsData.length || 58);
  document.getElementById('kpi-revenue').textContent = numFmt(md.total_revenue || 24850);
  document.getElementById('kpi-session').textContent = (md.avg_session || '18.4') + 'min';
  animateCount('kpi-qr', md.qr_scans || 1204);

  // Mall Overview KPIs
  const moStores = document.getElementById('mo-stores');
  const moCats = document.getElementById('mo-cats');
  if (moStores) moStores.textContent = storesData.length || md.active_brands || 11;
  if (moCats) moCats.textContent = md.category_count || 5;
}

function animateCount(id, target) {
  const el = document.getElementById(id);
  if (!el) return;
  let start = 0;
  const step = Math.ceil(target / 40);
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = numFmt(start);
    if (start >= target) clearInterval(timer);
  }, 25);
}

function numFmt(n) {
  return Number(n).toLocaleString();
}

// ─── CHARTS ───
const CHART_COLORS = ['#2563EB','#16A34A','#D97706','#7C3AED','#0D9488','#EA580C'];

function renderVisitorChart() {
  const el = document.getElementById('visitorChart');
  if (!el) return;
  const data = [
    {label:'Mon', val:2100},{label:'Tue', val:2400},{label:'Wed', val:1980},
    {label:'Thu', val:2750},{label:'Fri', val:3200},{label:'Sat', val:3800},{label:'Sun', val:2847}
  ];
  const max = Math.max(...data.map(d => d.val));
  el.style.alignItems = 'flex-end';
  el.innerHTML = data.map((d, i) => \`
    <div class="bar-chart-col">
      <div style="font-size:11px;color:var(--text-secondary);font-weight:700;margin-bottom:4px;">\${numFmt(d.val)}</div>
      <div class="bar-segment" style="height:\${(d.val/max)*100}%;background:\${i === 6 ? 'var(--blue)' : '#BFDBFE'};border-radius:5px 5px 0 0;" title="\${d.label}: \${numFmt(d.val)} visitors"></div>
      <div class="bar-label">\${d.label}</div>
    </div>
  \`).join('');
}

function renderHourlyChart() {
  const el = document.getElementById('hourlyChart');
  if (!el) return;
  const hours = ['6','7','8','9','10','11','12','13','14','15','16','17','18','19','20','21','22'];
  const vals  = [12,28,54,120,180,210,280,310,295,320,380,410,395,350,290,220,140];
  const max = Math.max(...vals);
  el.style.alignItems = 'flex-end';
  el.innerHTML = hours.map((h, i) => \`
    <div class="bar-chart-col" style="flex:1;">
      <div class="bar-segment" style="height:\${(vals[i]/max)*100}%;background:linear-gradient(to top, #2563EB, #60A5FA);border-radius:3px 3px 0 0;" title="\${h}:00 — \${vals[i]} devices"></div>
      <div class="bar-label">\${i % 3 === 0 ? h : ''}</div>
    </div>
  \`).join('');
}

function renderDonutChart() {
  const cats = mallData?.category_distribution || [
    {category:'Clothing', pct:45, color:'#2563EB'},
    {category:'Food & Dining', pct:36, color:'#16A34A'},
    {category:'Accessories', pct:12, color:'#D97706'},
    {category:'Others', pct:7, color:'#94A3B8'},
  ];

  const svg = document.getElementById('donutChart');
  const legend = document.getElementById('donutLegend');
  if (!svg || !legend) return;

  const R = 45, CX = 60, CY = 60;
  const circ = 2 * Math.PI * R;
  let offset = 0;

  svg.innerHTML = cats.map(c => {
    const dash = (c.pct / 100) * circ;
    const gap  = circ - dash;
    const segment = \`<circle cx="\${CX}" cy="\${CY}" r="\${R}" fill="none"
      stroke="\${c.color}" stroke-width="22"
      stroke-dasharray="\${dash} \${gap}"
      stroke-dashoffset="\${-offset + circ * 0.25}"
      transform="rotate(-90 \${CX} \${CY})"/>\`;
    offset += dash;
    return segment;
  }).join('') + \`<circle cx="\${CX}" cy="\${CY}" r="\${R - 14}" fill="white"/>
    <text x="\${CX}" y="\${CY - 4}" text-anchor="middle" font-size="13" font-weight="900" fill="#0F172A">\${cats[0]?.pct || 45}%</text>
    <text x="\${CX}" y="\${CY + 13}" text-anchor="middle" font-size="8" fill="#64748B">Top Cat.</text>\`;

  legend.innerHTML = cats.map(c => \`
    <div class="legend-item">
      <div class="legend-dot" style="background:\${c.color}"></div>
      <span class="legend-label">\${c.category}</span>
      <span class="legend-val">\${c.pct}%</span>
    </div>
  \`).join('');
}

function renderTopStores() {
  const el = document.getElementById('topStoresList');
  if (!el) return;
  const stores = storesData.slice(0, 6);
  const colors = ['#2563EB','#16A34A','#D97706','#7C3AED','#0D9488','#EA580C'];
  el.innerHTML = stores.map((s, i) => {
    const score = s.final_score || Math.floor(Math.random() * 40 + 60);
    return \`
    <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border-light);">
      <div style="width:28px;height:28px;border-radius:7px;background:\${colors[i % colors.length]}20;color:\${colors[i % colors.length]};display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;">\${i + 1}</div>
      <div style="flex:1;min-width:0;">
        <div style="font-size:13px;font-weight:700;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">\${s.name}</div>
        <div style="font-size:11px;color:var(--text-muted);">\${s.floor} Floor · \${s.category}</div>
      </div>
      <div class="progress-bar-wrap" style="width:100px;">
        <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:\${score}%;background:\${colors[i % colors.length]};"></div></div>
        <div class="progress-pct">\${score}</div>
      </div>
    </div>\`;
  }).join('') || '<p style="color:var(--text-muted);font-size:13px;">No store data available.</p>';
}

// ─── STORES TABLE ───
function renderStoresTable(filter) {
  const tbody = document.getElementById('storesTableBody');
  if (!tbody) return;

  let data = storesData;
  if (filter) data = data.filter(s => s.name.toLowerCase().includes(filter.toLowerCase()) || s.category.toLowerCase().includes(filter.toLowerCase()));

  if (!data.length) {
    tbody.innerHTML = '<tr><td colspan="10" style="text-align:center;padding:40px;color:var(--text-muted);">No stores found.</td></tr>';
    return;
  }

  const storeColors = ['#2563EB','#16A34A','#D97706','#7C3AED','#0D9488','#EA580C','#DC2626','#4338CA'];

  tbody.innerHTML = data.map((s, i) => {
    const tierMap = {1:'tier-platinum',2:'tier-gold',3:'tier-silver',4:'tier-basic'};
    const tierLabel = {1:'Platinum',2:'Gold',3:'Silver',4:'Basic'};
    const tier = s.tier_priority || 4;
    const color = storeColors[i % storeColors.length];
    const visitors = Math.floor(Math.random() * 400 + 100);
    const orders = Math.floor(Math.random() * 80 + 10);
    const conversion = ((orders / visitors) * 100).toFixed(1);
    const revenue = (orders * (Math.random() * 60 + 40)).toFixed(0);
    return \`<tr onclick="openStoreModal(\${s.id})">
      <td>
        <div class="store-name-cell">
          <div class="store-avatar" style="background:\${color};">\${s.name.charAt(0)}</div>
          <div>
            <div style="font-weight:700;">\${s.name}</div>
            <div style="font-size:11px;color:var(--text-muted);">\${s.active_offer || 'No active offer'}</div>
          </div>
        </div>
      </td>
      <td>\${s.floor} Floor</td>
      <td style="text-transform:capitalize;">\${s.category}</td>
      <td><span class="tier-chip \${tierMap[tier]}">\${tierLabel[tier]}</span></td>
      <td>\${numFmt(visitors)}</td>
      <td>\${orders}</td>
      <td>
        <div class="progress-bar-wrap">
          <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:\${conversion}%;background:var(--green);"></div></div>
          <div class="progress-pct">\${conversion}%</div>
        </div>
      </td>
      <td><strong>$\${numFmt(revenue)}</strong></td>
      <td><span class="status-badge active">● Active</span></td>
      <td><div class="view-btn" onclick="event.stopPropagation();openStoreModal(\${s.id})">View →</div></td>
    </tr>\`;
  }).join('');
}

function filterStores(val) { renderStoresTable(val); }

// ─── ORDERS TABLE ───
async function loadOrders() {
  await fetchOrdersData();
  renderOrdersTable();
  renderReservationsTable();
}

function renderOrdersTable() {
  const tbody = document.getElementById('ordersTableBody');
  if (!tbody) return;
  if (!ordersData.length) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:40px;color:var(--text-muted);">No orders currently in queue.</td></tr>';
    return;
  }
  const pillClass = {completed:'active', preparing:'warning', pending:'inactive'};
  tbody.innerHTML = ordersData.map(o => \`<tr>
    <td><strong>#\${o.id}</strong></td>
    <td>\${o.brand?.name || 'Store #' + o.brand_id}</td>
    <td>\${o.user_phone}</td>
    <td>\${o.item_name}</td>
    <td>\${o.quantity}</td>
    <td><span class="status-badge \${pillClass[o.status] || 'inactive'}">● \${o.status}</span></td>
    <td>\${new Date(o.created_at).toLocaleTimeString()}</td>
    <td><div class="view-btn">Update →</div></td>
  </tr>\`).join('');
}

function renderReservationsTable() {
  const tbody = document.getElementById('reservationsTableBody');
  if (!tbody) return;
  if (!reservationsData.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:40px;color:var(--text-muted);">No reservations currently.</td></tr>';
    return;
  }
  tbody.innerHTML = reservationsData.map(r => \`<tr>
    <td><strong>#\${r.id}</strong></td>
    <td>\${r.brand?.name || 'Restaurant #' + r.brand_id}</td>
    <td>\${r.user_phone}</td>
    <td>\${r.guest_count} guests</td>
    <td>\${r.reservation_time ? new Date(r.reservation_time).toLocaleString() : new Date(r.created_at).toLocaleString()}</td>
    <td><span class="status-badge \${r.status === 'confirmed' ? 'active' : 'warning'}">● \${r.status || 'pending'}</span></td>
    <td><div class="view-btn">Manage →</div></td>
  </tr>\`).join('');
}

// ─── ACTIVITY FEED ───
function renderActivityFeed() {
  const el = document.getElementById('activityFeed');
  if (!el) return;
  const items = [
    {icon:'📶', bg:'#EFF6FF', color:'#2563EB', title:'New WiFi Connection', desc:'Guest +1555•••8877 connected — Ground Floor', time:'Just now'},
    {icon:'📦', bg:'#F0FDF4', color:'#16A34A', title:'Order Placed', desc:'2x Caramel Macchiato at Starbucks', time:'2 min ago'},
    {icon:'📅', bg:'#F5F3FF', color:'#7C3AED', title:'Reservation Created', desc:'Table for 4 at Din Tai Fung — 7:30 PM', time:'5 min ago'},
    {icon:'📱', bg:'#FFF7ED', color:'#EA580C', title:'QR Code Scanned', desc:'Nike store QR — 1st Floor, East Wing', time:'8 min ago'},
    {icon:'🎟️', bg:'#F0FDFA', color:'#0D9488', title:'Coupon Redeemed', desc:'AXIO20 — 20% off at Nike', time:'12 min ago'},
    {icon:'🚶', bg:'#FFFBEB', color:'#D97706', title:'Floor Entry Detected', desc:'ESP32 Gateway — 2nd Floor probe', time:'15 min ago'},
  ];
  el.innerHTML = items.map(a => \`
    <div class="activity-item">
      <div class="activity-icon" style="background:\${a.bg};color:\${a.color};">\${a.icon}</div>
      <div class="activity-content">
        <div class="activity-title">\${a.title}</div>
        <div class="activity-desc">\${a.desc}</div>
        <div class="activity-time">⏱ \${a.time}</div>
      </div>
    </div>\`).join('');
}

// ─── NOTIFICATIONS ───
function renderNotifications() {
  const el = document.getElementById('notifList');
  if (!el) return;
  const items = [
    {icon:'🔴', bg:'#FEE2E2', title:'Gateway Offline Alert', desc:'AP_FLOOR2_EAST — No heartbeat for 8 minutes', time:'3 min ago', unread:true},
    {icon:'🟡', bg:'#FEF9C3', title:'Low Coupon Balance', desc:'ZARA30 — Only 47 coupons remaining', time:'18 min ago', unread:true},
    {icon:'🔵', bg:'#EFF6FF', title:'High Footfall Alert', desc:'Ground Floor at 94% capacity — peak hour', time:'31 min ago', unread:true},
    {icon:'🟢', bg:'#F0FDF4', title:'Daily Target Achieved', desc:'Revenue crossed $20,000 — ₹16.5L milestone', time:'1h ago', unread:false},
    {icon:'⚙️', bg:'#F1F5F9', title:'Scheduled Backup Complete', desc:'Database snapshot created successfully', time:'2h ago', unread:false},
  ];
  el.innerHTML = items.map(n => \`
    <div class="notif-item">
      <div class="notif-icon" style="background:\${n.bg};">\${n.icon}</div>
      <div class="notif-content">
        <div class="notif-title">\${n.title}</div>
        <div class="notif-desc">\${n.desc}</div>
        <div class="notif-time">\${n.time}</div>
      </div>
      \${n.unread ? '<div class="unread-dot"></div>' : ''}</div>\`).join('');
}

// ─── GATEWAYS ───
function renderGateways() {
  const el = document.getElementById('gatewayList');
  if (!el) return;
  const gateways = [
    {name:'AP_GF_ENTRY', floor:'Ground', ip:'192.168.1.1', status:'online'},
    {name:'AP_GF_FOOD', floor:'Ground', ip:'192.168.1.2', status:'online'},
    {name:'AP_GF_WEST', floor:'Ground', ip:'192.168.1.3', status:'online'},
    {name:'AP_1F_MAIN', floor:'1st Floor', ip:'192.168.1.10', status:'online'},
    {name:'AP_1F_EAST', floor:'1st Floor', ip:'192.168.1.11', status:'warning'},
    {name:'AP_1F_WEST', floor:'1st Floor', ip:'192.168.1.12', status:'online'},
    {name:'AP_2F_MAIN', floor:'2nd Floor', ip:'192.168.1.20', status:'offline'},
    {name:'AP_2F_SOUTH', floor:'2nd Floor', ip:'192.168.1.21', status:'online'},
    {name:'AP_2F_FOOD', floor:'2nd Floor', ip:'192.168.1.22', status:'online'},
    {name:'AP_PARKING', floor:'Parking', ip:'192.168.1.50', status:'online'},
    {name:'AP_ATRIUM', floor:'Atrium', ip:'192.168.1.60', status:'offline'},
  ];
  const statusColor = {online:'var(--green)', offline:'var(--red)', warning:'var(--amber)'};
  el.innerHTML = gateways.map(g => \`
    <div class="gateway-item">
      <div class="gateway-dot \${g.status}"></div>
      <div class="gateway-name">\${g.name}</div>
      <div class="gateway-floor">\${g.floor}</div>
      <div class="gateway-ip">\${g.ip}</div>
      <div class="gateway-status" style="color:\${statusColor[g.status]};">\${g.status.charAt(0).toUpperCase() + g.status.slice(1)}</div>
    </div>\`).join('');

  document.getElementById('net-online').textContent = gateways.filter(g => g.status === 'online').length;
  document.getElementById('net-offline').textContent = gateways.filter(g => g.status === 'offline').length;
}

function refreshNetwork() { renderGateways(); }

// ─── ANALYTICS CHARTS ───
function renderAnalyticsCharts() {
  // Revenue Trend
  const rev = document.getElementById('revenueTrendChart');
  if (rev && !rev.dataset.rendered) {
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug'];
    const vals = [18200,21400,19800,24500,22900,27300,25800,24850];
    const max = Math.max(...vals);
    rev.style.alignItems = 'flex-end';
    rev.innerHTML = months.map((m, i) => \`
      <div class="bar-chart-col">
        <div style="font-size:10px;color:var(--text-secondary);margin-bottom:3px;">$\${(vals[i]/1000).toFixed(0)}k</div>
        <div class="bar-segment" style="height:\${(vals[i]/max)*100}%;background:linear-gradient(to top,\${i===7?'#2563EB':'#BFDBFE'},\${i===7?'#60A5FA':'#DBEAFE'});border-radius:5px 5px 0 0;"></div>
        <div class="bar-label">\${m}</div>
      </div>\`).join('');
    rev.dataset.rendered = 1;
  }

  // Floor Traffic
  const ft = document.getElementById('floorTrafficChart');
  if (ft && !ft.dataset.rendered) {
    const floors = [{label:'Ground', val:742, color:'#2563EB'},{label:'1st Floor', val:400, color:'#16A34A'},{label:'2nd Floor', val:286, color:'#D97706'}];
    const max = Math.max(...floors.map(f=>f.val));
    ft.style.alignItems='flex-end';
    ft.innerHTML = floors.map(f=>\`
      <div class="bar-chart-col" style="flex:1;">
        <div style="font-size:12px;font-weight:700;color:var(--text-secondary);margin-bottom:6px;">\${numFmt(f.val)} guests</div>
        <div class="bar-segment" style="height:\${(f.val/max)*90+10}%;background:\${f.color};border-radius:6px 6px 0 0;"></div>
        <div class="bar-label" style="font-size:12px;">\${f.label}</div>
      </div>\`).join('');
    ft.dataset.rendered = 1;
  }

  // Category Breakdown
  const cb = document.getElementById('catBreakdownChart');
  if (cb && !cb.dataset.rendered) {
    const cats = [
      {cat:'👕 Clothing & Fashion', pct:45, val:'$11,182', color:'#2563EB'},
      {cat:'🍔 Food & Dining',      pct:36, val:'$8,946',  color:'#16A34A'},
      {cat:'⌚ Accessories',        pct:12, val:'$2,982',  color:'#D97706'},
      {cat:'🎮 Electronics',        pct:4,  val:'$994',    color:'#7C3AED'},
      {cat:'📚 Others',             pct:3,  val:'$746',    color:'#94A3B8'},
    ];
    cb.innerHTML = cats.map(c => \`
      <div style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:600;margin-bottom:6px;">
          <span>\${c.cat}</span>
          <span style="color:var(--text-muted);">\${c.val} · \${c.pct}%</span>
        </div>
        <div class="progress-bar-bg" style="height:10px;">
          <div class="progress-bar-fill" style="width:\${c.pct}%;background:\${c.color};"></div>
        </div>
      </div>\`).join('');
    cb.dataset.rendered = 1;
  }
}

// ─── MALL OVERVIEW REFRESH ───
function renderMallOverview() {
  const moStores = document.getElementById('mo-stores');
  if (moStores) moStores.textContent = storesData.length || 11;
}

// ─── STORE DETAIL MODAL ───
async function openStoreModal(brandId) {
  document.getElementById('storeModal').classList.add('open');
  const store = storesData.find(s => s.id === brandId);
  document.getElementById('modalStoreName').textContent = (store?.name || 'Store') + ' — Analytics';

  const statsEl = document.getElementById('modalStats');
  const offerEl = document.getElementById('modalOfferSection');

  statsEl.innerHTML = \`
    <div class="modal-stat"><div class="modal-stat-val">\${numFmt(Math.floor(Math.random()*400+100))}</div><div class="modal-stat-label">Visitors Today</div></div>
    <div class="modal-stat"><div class="modal-stat-val">\${Math.floor(Math.random()*80+10)}</div><div class="modal-stat-label">Orders</div></div>
    <div class="modal-stat"><div class="modal-stat-val" style="color:var(--blue);">\${store?.final_score || Math.floor(Math.random()*30+65)}</div><div class="modal-stat-label">Ranking Score</div></div>
    <div class="modal-stat"><div class="modal-stat-val" style="color:var(--green);">$\${numFmt(Math.floor(Math.random()*3000+800))}</div><div class="modal-stat-label">Revenue</div></div>\`;

  offerEl.innerHTML = \`
    <div style="margin-top:16px;">
      <label style="font-size:11.5px;font-weight:700;color:var(--text-muted);text-transform:uppercase;display:block;margin-bottom:6px;">Active Offer Banner</label>
      <input id="modalOffer" type="text" value="\${store?.active_offer || ''}" placeholder="Enter active offer..."
        style="width:100%;height:38px;border:1px solid var(--border);border-radius:8px;padding:0 12px;font-size:13px;outline:none;margin-bottom:10px;">
      <div class="btn-primary" onclick="saveOffer(\${brandId})" style="width:100%;justify-content:center;">Save Offer & Sync</div>
      <div id="offerSaveMsg" style="font-size:12px;font-weight:600;color:var(--green);margin-top:8px;"></div>
    </div>\`;

  try {
    const res = await fetch('/api/dashboard/store/' + brandId);
    if (res.ok) {
      const d = await res.json();
      if (d.sales_today !== undefined) {
        statsEl.innerHTML = \`
          <div class="modal-stat"><div class="modal-stat-val">\${numFmt(d.visitor_count || 0)}</div><div class="modal-stat-label">Visitors</div></div>
          <div class="modal-stat"><div class="modal-stat-val">\${numFmt(d.orders_count || 0)}</div><div class="modal-stat-label">Orders</div></div>
          <div class="modal-stat"><div class="modal-stat-val" style="color:var(--blue);">\${d.rank_score || store?.final_score || '—'}</div><div class="modal-stat-label">Ranking Score</div></div>
          <div class="modal-stat"><div class="modal-stat-val" style="color:var(--green);">$\${numFmt(d.sales_today || 0)}</div><div class="modal-stat-label">Revenue Today</div></div>\`;
      }
    }
  } catch {}
}

function closeModal() {
  document.getElementById('storeModal').classList.remove('open');
}

async function saveOffer(brandId) {
  const offer = document.getElementById('modalOffer')?.value;
  const msgEl = document.getElementById('offerSaveMsg');
  if (!offer) return;
  try {
    const res = await fetch('/api/tenant/inventory/update', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({brand_id: brandId, active_offer: offer})
    });
    const d = await res.json();
    if (d.success) {
      if (msgEl) msgEl.textContent = '✅ Offer updated successfully!';
      await fetchBrands();
      renderStoresTable();
      renderTopStores();
    } else {
      if (msgEl) { msgEl.textContent = '❌ ' + d.error; msgEl.style.color = 'var(--red)'; }
    }
  } catch(e) {
    if (msgEl) { msgEl.textContent = '❌ ' + e.message; msgEl.style.color='var(--red)'; }
  }
}

// ─── BACKUP & GDPR ───
async function triggerBackup() {
  const el = document.getElementById('backupOut');
  if (el) el.textContent = '⏳ Creating snapshot...';
  try {
    const r = await fetch('/api/admin/backup', {method:'POST'});
    const d = await r.json();
    if (el) el.textContent = '✅ Backup created: ' + (d.filename || 'mall_backup.json');
  } catch(e) {
    if (el) el.textContent = '❌ Failed: ' + e.message;
  }
}

async function triggerGDPR() {
  const phone = document.getElementById('gdprPhone')?.value.trim();
  const el = document.getElementById('gdprOut');
  if (!phone) { alert('Enter a phone number.'); return; }
  if (el) el.textContent = '⏳ Processing...';
  try {
    const r = await fetch('/api/user/data', {
      method:'DELETE', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({phone_number: phone})
    });
    const d = await r.json();
    if (el) {
      el.textContent = d.success ? '✅ ' + d.message : '❌ ' + d.error;
      el.style.color = d.success ? 'var(--green)' : 'var(--red)';
    }
  } catch(e) {
    if (el) { el.textContent = '❌ ' + e.message; el.style.color='var(--red)'; }
  }
}

// ─── FALLBACK DATA ───
function getFallbackMallData() {
  return { connected_guests:1428, total_visitors:2847, store_visits:6523, total_revenue:24850, qr_scans:1204, avg_session:'18.4', active_brands:11, category_count:5 };
}

function getFallbackBrands() {
  return [
    {id:1, name:'Nike', floor:'1st', category:'clothing', tier_priority:1, active_offer:'20% Off All Footwear', final_score:92, trending_score:88},
    {id:2, name:'Starbucks', floor:'Ground', category:'food', tier_priority:2, active_offer:'Buy 1 Get 1 Free', final_score:87, trending_score:82},
    {id:3, name:'Zara', floor:'1st', category:'clothing', tier_priority:1, active_offer:'30% Off Summer Edit', final_score:85, trending_score:79},
    {id:4, name:'Din Tai Fung', floor:'2nd', category:'food', tier_priority:2, active_offer:'Set Lunch Special', final_score:81, trending_score:76},
    {id:5, name:'Taco Bell', floor:'Ground', category:'food', tier_priority:3, active_offer:'Combo Meal $9.99', final_score:74, trending_score:70},
    {id:6, name:'Uniqlo', floor:'1st', category:'clothing', tier_priority:2, active_offer:'LifeWear Sale', final_score:79, trending_score:73},
    {id:7, name:'Pandora', floor:'Ground', category:'accessories', tier_priority:1, active_offer:'Free Charm on $100+', final_score:76, trending_score:71},
    {id:8, name:'Sweetgreen', floor:'2nd', category:'food', tier_priority:3, active_offer:'Seasonal Bowl', final_score:68, trending_score:64},
    {id:9, name:'Fossil', floor:'Ground', category:'accessories', tier_priority:2, active_offer:'Watch Engraving Free', final_score:65, trending_score:61},
    {id:10, name:'Sunglass Hut', floor:'1st', category:'accessories', tier_priority:3, active_offer:'2nd Pair 50% Off', final_score:62, trending_score:58},
    {id:11, name:'H&M', floor:'2nd', category:'clothing', tier_priority:3, active_offer:'Member Day Sale', final_score:58, trending_score:54},
  ];
}
</script>

</body>
</html>`;
};
