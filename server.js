<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, interactive-widget=resizes-content" />
  <title>Nadeem — نديم</title>
  <style>
    :root {
      --bg-app: #f3f5f9;
      --bg-card: #ffffff;
      --bg-subtle: #eef1f6;
      --bg-input: #f7f8fb;
      --text-main: #111827;
      --text-secondary: #4b5563;
      --text-muted: #6b7280;
      --border: #e5e7eb;
      --primary: #4f46e5;
      --primary-hover: #4338ca;
      --primary-soft: rgba(79, 70, 229, 0.12);
      --accent: #0ea5e9;
      --danger: #ef4444;
      --danger-soft: rgba(239, 68, 68, 0.12);
      --success: #10b981;
      --success-soft: rgba(16, 185, 129, 0.12);
      --warning: #f59e0b;
      --warning-soft: rgba(245, 158, 11, 0.14);
      --shadow-sm: 0 2px 8px rgba(15, 23, 42, 0.05);
      --shadow-md: 0 8px 24px rgba(15, 23, 42, 0.12);
      --radius-sm: 10px;
      --radius-md: 14px;
      --radius-lg: 20px;
      --radius-full: 9999px;
      --nav-height: 66px;
      --header-height: 58px;
      --tab-mauve-bg: #f3ebff;
      --tab-mauve-border: #d4b8ff;
      --tab-mauve-active-bg: #e2cbff;
      --tab-mauve-text: #2e1065;
      --tab-mauve-muted: #4c1d95;
      --tab-mauve-active-text: #19053d;
      --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Arabic", Tahoma, Arial, sans-serif;
    }

    [data-theme="dark"] {
      --bg-app: #0b0f17;
      --bg-card: #131a26;
      --bg-subtle: #1c2536;
      --bg-input: #18202f;
      --text-main: #f3f4f6;
      --text-secondary: #cbd5e1;
      --text-muted: #94a3b8;
      --border: #243044;
      --primary: #6366f1;
      --primary-hover: #818cf8;
      --primary-soft: rgba(99, 102, 241, 0.18);
      --accent: #38bdf8;
      --danger: #f87171;
      --danger-soft: rgba(248, 113, 113, 0.16);
      --success: #34d399;
      --success-soft: rgba(52, 211, 153, 0.16);
      --warning: #fbbf24;
      --warning-soft: rgba(251, 191, 36, 0.16);
      --tab-mauve-bg: rgba(168, 130, 250, 0.20);
      --tab-mauve-border: rgba(216, 180, 254, 0.36);
      --tab-mauve-active-bg: rgba(216, 180, 254, 0.34);
      --tab-mauve-text: #f7f2ff;
      --tab-mauve-muted: #e9d8ff;
      --tab-mauve-active-text: #ffffff;
      --shadow-sm: 0 2px 10px rgba(0, 0, 0, 0.35);
      --shadow-md: 0 12px 30px rgba(0, 0, 0, 0.55);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-tap-highlight-color: transparent;
    }

    html, body {
      height: 100%;
      background-color: var(--bg-app);
      color: var(--text-main);
      font-family: var(--font-sans);
      line-height: 1.5;
      overflow-x: hidden;
    }

    button, input, textarea, select {
      font-family: inherit;
      color: inherit;
    }

    button {
      border: none;
      background: transparent;
      cursor: pointer;
    }

    button:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible {
      outline: 2px solid var(--primary);
      outline-offset: 2px;
    }

    img, video {
      display: block;
      max-width: 100%;
    }

    .app-shell {
      max-width: 540px;
      min-height: 100dvh;
      margin: 0 auto;
      background-color: var(--bg-app);
      display: flex;
      flex-direction: column;
      position: relative;
      box-shadow: var(--shadow-md);
    }

    .top-header {
      position: sticky;
      top: 0;
      z-index: 30;
      height: var(--header-height);
      background-color: var(--bg-card);
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 14px;
      gap: 8px;
    }

    .brand-group {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .brand-logo {
      width: 38px;
      height: 38px;
      border-radius: 12px;
      background: linear-gradient(135deg, #4c1d95, #7e22ce);
      color: #ffffff;
      font-weight: 800;
      font-size: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      overflow: hidden;
      border: 1.5px solid var(--tab-mauve-border);
      box-shadow: var(--shadow-sm);
    }

    .brand-logo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .brand-title {
      font-size: 17px;
      font-weight: 800;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .icon-btn {
      position: relative;
      width: 38px;
      height: 38px;
      border-radius: var(--radius-full);
      background-color: var(--bg-subtle);
      color: var(--text-main);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 17px;
      transition: transform 0.14s ease, background-color 0.14s ease;
    }

    .icon-btn:active {
      transform: scale(0.94);
    }

    .circle-badge {
      position: absolute;
      top: -3px;
      inset-inline-end: -3px;
      min-width: 18px;
      height: 18px;
      padding: 0 4px;
      border-radius: var(--radius-full);
      background-color: var(--danger);
      color: #ffffff;
      font-size: 10px;
      font-weight: 800;
      font-variant-numeric: tabular-nums;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      line-height: 1;
      border: 2px solid var(--bg-card);
    }

    .circle-badge.inline-badge {
      position: static;
      border-color: transparent;
      flex-shrink: 0;
    }

    .live-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: var(--radius-full);
      background-color: var(--success-soft);
      color: var(--success);
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
    }

    .live-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background-color: var(--success);
      flex-shrink: 0;
    }

    .main-content {
      flex: 1;
      padding: 12px 12px calc(var(--nav-height) + 18px);
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    html.chat-lock, body.chat-lock {
      overflow: hidden;
      overscroll-behavior: none;
      height: var(--vv-height, 100dvh);
    }

    .main-content.chat-full-active {
      padding: 0;
      gap: 0;
      height: var(--vv-height, 100dvh);
      overflow: hidden;
    }

    .card {
      background-color: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 12px;
      box-shadow: var(--shadow-sm);
    }

    .section-title {
      font-size: 14px;
      font-weight: 800;
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .muted {
      color: var(--text-muted);
      font-size: 12px;
    }

    /* Auth Screen */
    .auth-wrapper {
      flex: 1;
      padding: 20px 16px 28px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 14px;
    }

    .auth-hero {
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding: 8px 4px;
    }

    .auth-hero .brand-logo {
      width: 54px;
      height: 54px;
      border-radius: 16px;
      font-size: 24px;
    }

    .auth-tabs {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 6px;
      background-color: var(--tab-mauve-bg);
      padding: 5px;
      border-radius: var(--radius-md);
      border: 1px solid var(--tab-mauve-border);
    }

    .auth-tab-btn {
      padding: 8px 6px;
      border-radius: var(--radius-sm);
      font-size: 12px;
      font-weight: 800;
      color: var(--tab-mauve-muted);
      text-align: center;
      transition: background-color 0.15s ease, color 0.15s ease;
    }

    .auth-tab-btn.active {
      background-color: var(--tab-mauve-active-bg);
      color: var(--tab-mauve-active-text);
      box-shadow: var(--shadow-sm);
      border: 1px solid var(--tab-mauve-border);
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 5px;
      margin-bottom: 10px;
    }

    .form-label {
      font-size: 12px;
      font-weight: 700;
      color: var(--text-secondary);
    }

    .input, .textarea, .select {
      width: 100%;
      background-color: var(--bg-input);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      padding: 10px 12px;
      font-size: 13px;
      color: var(--text-main);
    }

    .textarea {
      min-height: 90px;
      resize: vertical;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 9px 14px;
      border-radius: var(--radius-sm);
      font-size: 13px;
      font-weight: 700;
      transition: opacity 0.14s ease, transform 0.12s ease, background-color 0.14s ease;
      white-space: nowrap;
    }

    .btn:active {
      transform: scale(0.97);
    }

    .btn-primary {
      background-color: var(--primary);
      color: #ffffff;
    }

    .btn-primary:hover {
      background-color: var(--primary-hover);
    }

    .btn-secondary {
      background-color: var(--bg-subtle);
      color: var(--text-main);
      border: 1px solid var(--border);
    }

    .btn-danger-soft {
      background-color: var(--danger-soft);
      color: var(--danger);
    }

    .btn-success-soft {
      background-color: var(--success-soft);
      color: var(--success);
    }

    .btn-sm {
      padding: 6px 10px;
      font-size: 12px;
      border-radius: 8px;
    }

    .btn-block {
      width: 100%;
    }

    .otp-box {
      padding: 10px 12px;
      border-radius: var(--radius-sm);
      background-color: var(--primary-soft);
      color: var(--primary);
      font-size: 12px;
      font-weight: 700;
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
    }

    /* Quick Composer (Facebook-style on Home) */
    .composer-row {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 10px;
    }

    .composer-trigger {
      flex: 1;
      text-align: start;
      padding: 10px 14px;
      border-radius: var(--radius-full);
      background-color: var(--bg-input);
      border: 1px solid var(--border);
      color: var(--text-muted);
      font-size: 13px;
    }

    .composer-actions {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 6px;
      border-top: 1px solid var(--border);
      padding-top: 8px;
    }

    /* Stories */
    .stories-row {
      display: flex;
      gap: 12px;
      overflow-x: auto;
      padding-bottom: 4px;
      scrollbar-width: none;
    }

    .stories-row::-webkit-scrollbar {
      display: none;
    }

    .story-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 5px;
      min-width: 66px;
      max-width: 74px;
      text-align: center;
      flex-shrink: 0;
    }

    .story-ring {
      width: 58px;
      height: 58px;
      border-radius: 50%;
      padding: 2.5px;
      background: linear-gradient(135deg, var(--primary), var(--accent));
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }

    .story-ring.add-ring {
      background: var(--bg-subtle);
      border: 1.5px dashed var(--primary);
    }

    .story-avatar {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background-color: var(--bg-card);
      color: var(--text-main);
      font-weight: 800;
      font-size: 15px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border: 2px solid var(--bg-card);
    }

    .story-plus {
      position: absolute;
      bottom: -2px;
      inset-inline-end: -2px;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background-color: var(--primary);
      color: #ffffff;
      font-size: 13px;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 2px solid var(--bg-card);
    }

    .story-label {
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 72px;
    }

    /* Filter Tabs & Pills (Light Mauve + High Contrast) */
    .mode-tabs.three {
      grid-template-columns: repeat(3, 1fr);
    }

    .mode-tabs {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
      background-color: var(--tab-mauve-bg);
      padding: 5px;
      border-radius: var(--radius-md);
      border: 1px solid var(--tab-mauve-border);
    }

    .mode-tab {
      padding: 7px 6px;
      border-radius: var(--radius-sm);
      font-size: 12px;
      font-weight: 800;
      color: var(--tab-mauve-muted);
      text-align: center;
      white-space: nowrap;
      transition: background-color 0.15s ease, color 0.15s ease;
    }

    .mode-tab.active {
      background-color: var(--tab-mauve-active-bg);
      color: var(--tab-mauve-active-text);
      box-shadow: var(--shadow-sm);
      border: 1px solid var(--tab-mauve-border);
    }

    .pills-row {
      display: flex;
      gap: 7px;
      overflow-x: auto;
      padding-bottom: 2px;
      scrollbar-width: none;
    }

    .pills-row::-webkit-scrollbar {
      display: none;
    }

    .pill {
      padding: 6px 13px;
      border-radius: var(--radius-full);
      background-color: var(--tab-mauve-bg);
      border: 1px solid var(--tab-mauve-border);
      font-size: 12px;
      font-weight: 800;
      color: var(--tab-mauve-text);
      white-space: nowrap;
      flex-shrink: 0;
      transition: background-color 0.15s ease, color 0.15s ease;
    }

    .pill.active {
      background-color: var(--tab-mauve-active-bg);
      border-color: var(--primary);
      color: var(--tab-mauve-active-text);
      box-shadow: var(--shadow-sm);
    }

    /* Posts */
    .post-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 8px;
    }

    .author-info {
      display: flex;
      align-items: center;
      gap: 9px;
      min-width: 0;
    }

    .author-link-btn {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      min-width: 0;
      text-align: start;
    }

    .avatar-circle {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--primary), var(--accent));
      color: #ffffff;
      font-weight: 800;
      font-size: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      overflow: hidden;
      position: relative;
    }

    .avatar-circle.sm {
      width: 34px;
      height: 34px;
      font-size: 12px;
    }

    .avatar-circle.lg {
      width: 74px;
      height: 74px;
      font-size: 26px;
    }

    .avatar-circle img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .online-dot {
      position: absolute;
      bottom: 0;
      inset-inline-end: 0;
      width: 11px;
      height: 11px;
      border-radius: 50%;
      background-color: var(--success);
      border: 2px solid var(--bg-card);
    }

    .author-meta {
      min-width: 0;
    }

    .author-name {
      font-size: 13px;
      font-weight: 800;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .author-sub {
      font-size: 11px;
      color: var(--text-muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .more-dots-btn {
      width: 34px;
      height: 34px;
      border-radius: var(--radius-full);
      background-color: var(--bg-subtle);
      color: var(--text-main);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      font-weight: 800;
      letter-spacing: 1px;
      flex-shrink: 0;
    }

    .post-feeling {
      font-size: 11.5px;
      color: var(--primary);
      background-color: var(--primary-soft);
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 8px;
      border-radius: var(--radius-full);
      margin-bottom: 6px;
      font-weight: 700;
    }

    .post-text {
      font-size: 13.5px;
      white-space: pre-wrap;
      word-break: break-word;
      margin-bottom: 10px;
    }

    .post-media-box {
      border-radius: var(--radius-md);
      overflow: hidden;
      border: 1px solid var(--border);
      background-color: var(--bg-subtle);
      margin-bottom: 10px;
    }

    .post-media-box img {
      width: 100%;
      max-height: 340px;
      object-fit: cover;
      cursor: zoom-in;
    }

    .post-media-box video {
      width: 100%;
      max-height: 340px;
      background-color: #000000;
    }

    .reactions-bar {
      display: flex;
      gap: 6px;
      padding: 6px 0 8px;
      overflow-x: auto;
      scrollbar-width: none;
    }

    .react-chip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 9px;
      border-radius: var(--radius-full);
      background-color: var(--bg-subtle);
      font-size: 11.5px;
      font-weight: 700;
      border: 1px solid transparent;
    }

    .react-chip.active {
      background-color: var(--primary-soft);
      border-color: var(--primary);
      color: var(--primary);
    }

    .post-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1px solid var(--border);
      padding-top: 8px;
      gap: 4px;
    }

    .action-btn {
      flex: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      padding: 6px 4px;
      border-radius: var(--radius-sm);
      font-size: 12px;
      font-weight: 700;
      color: var(--text-secondary);
      font-variant-numeric: tabular-nums;
    }

    .action-btn:hover {
      background-color: var(--bg-subtle);
    }

    .action-btn.liked {
      color: var(--primary);
    }

    .action-btn.saved {
      color: var(--primary);
    }

    /* FULL-SCREEN CHAT UI (Messenger-style) */
    .full-chat-shell {
      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      height: var(--vv-height, 100dvh);
      width: 100%;
      max-width: 540px;
      background-color: var(--bg-card);
      z-index: 40;
      overflow: hidden;
    }

    .chat-list-header {
      padding: 12px 14px;
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      background-color: var(--bg-card);
    }

    .chat-list-scroll {
      flex: 1;
      overflow-y: auto;
      padding: 10px 12px calc(var(--nav-height) + 16px);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .chat-row-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px;
      border-radius: var(--radius-md);
      text-align: start;
      width: 100%;
      transition: background-color 0.14s ease;
    }

    .chat-row-item:hover {
      background-color: var(--bg-subtle);
    }

    .chat-row-meta {
      flex: 1;
      min-width: 0;
    }

    .chat-row-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }

    .chat-row-preview {
      font-size: 12px;
      color: var(--text-muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      margin-top: 2px;
    }

    .chat-row-preview.unread {
      color: var(--text-main);
      font-weight: 700;
    }

    .chat-room-header {
      height: 60px;
      padding: 0 10px;
      border-bottom: 1px solid var(--border);
      background-color: var(--bg-card);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-shrink: 0;
    }

    .chat-messages-area {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      overscroll-behavior: contain;
      padding: 12px;
      background-color: var(--bg-app);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .chat-pinned-bar {
      padding: 7px 12px;
      background-color: var(--tab-mauve-bg);
      border-bottom: 1px solid var(--tab-mauve-border);
      color: var(--tab-mauve-text);
      font-size: 12px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-shrink: 0;
    }

    .chat-messages-area.theme-mauve {
      background: linear-gradient(180deg, #f5efff 0%, #ede2ff 100%);
    }

    [data-theme="dark"] .chat-messages-area.theme-mauve {
      background: linear-gradient(180deg, #1a1229 0%, #241838 100%);
    }

    .chat-messages-area.theme-ocean {
      background: linear-gradient(180deg, #e8f6ff 0%, #dcf0ff 100%);
    }

    [data-theme="dark"] .chat-messages-area.theme-ocean {
      background: linear-gradient(180deg, #0d1d2c 0%, #12273b 100%);
    }

    .chat-messages-area.theme-mint {
      background: linear-gradient(180deg, #e9fbf4 0%, #d8f6ea 100%);
    }

    [data-theme="dark"] .chat-messages-area.theme-mint {
      background: linear-gradient(180deg, #0d241c 0%, #123126 100%);
    }

    .chat-messages-area.font-sm .msg-bubble {
      font-size: 12.5px;
    }

    .chat-messages-area.font-lg .msg-bubble {
      font-size: 15.5px;
    }

    .msg-bubble {
      max-width: 80%;
      padding: 9px 12px;
      border-radius: 16px;
      font-size: 13.5px;
      word-break: break-word;
      position: relative;
      box-shadow: var(--shadow-sm);
    }

    .msg-pin-mini {
      font-size: 10.5px;
      opacity: 0.75;
      margin-top: 3px;
      display: inline-block;
      cursor: pointer;
    }

    .msg-bubble.me {
      align-self: flex-start;
      background: linear-gradient(135deg, var(--primary), var(--primary-hover));
      color: #ffffff;
      border-bottom-right-radius: 4px;
    }

    .msg-bubble.them {
      align-self: flex-end;
      background-color: var(--bg-card);
      border: 1px solid var(--border);
      color: var(--text-main);
      border-bottom-left-radius: 4px;
    }

    .msg-bubble img, .msg-bubble video {
      margin-top: 6px;
      border-radius: 10px;
      max-height: 220px;
    }

    .msg-footer {
      font-size: 10px;
      opacity: 0.78;
      margin-top: 4px;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 4px;
    }

    .chat-composer-bar {
      padding: 8px 10px 10px;
      background-color: var(--bg-card);
      border-top: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      gap: 6px;
      flex-shrink: 0;
    }

    .chat-composer-controls {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .quick-emoji-row {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding-bottom: 2px;
    }

    .quick-emoji-btn {
      font-size: 17px;
      padding: 2px 6px;
      border-radius: 8px;
      background-color: var(--bg-subtle);
    }

    /* Profile Styling (Enhanced Facebook-style) */
    .profile-banner {
      height: 112px;
      border-radius: var(--radius-md);
      background: linear-gradient(135deg, var(--primary), var(--accent));
      margin-bottom: -40px;
      position: relative;
      overflow: hidden;
    }

    .profile-cover-tag {
      position: absolute;
      top: 10px;
      inset-inline-end: 10px;
      padding: 4px 10px;
      border-radius: var(--radius-full);
      background: rgba(15, 23, 42, 0.45);
      color: #ffffff;
      font-size: 11px;
      font-weight: 700;
      backdrop-filter: blur(4px);
    }

    .profile-top-bar {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 10px;
      padding: 0 4px;
    }

    .profile-top-bar .avatar-circle.lg {
      border: 4px solid var(--bg-card);
    }

    .profile-badges-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }

    .info-chip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 9px;
      border-radius: var(--radius-full);
      background-color: var(--bg-subtle);
      color: var(--text-secondary);
      font-size: 11px;
      font-weight: 700;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin: 12px 0;
      text-align: center;
    }

    .stat-box {
      background-color: var(--bg-subtle);
      border-radius: var(--radius-sm);
      padding: 8px 6px;
    }

    .stat-num {
      font-size: 16px;
      font-weight: 800;
      font-variant-numeric: tabular-nums;
    }

    .stat-lbl {
      font-size: 11px;
      color: var(--text-muted);
    }

    .profile-detail-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 13px;
    }

    .profile-detail-item {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--text-secondary);
    }

    .friends-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px;
    }

    .friend-card {
      background-color: var(--bg-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      padding: 10px;
      display: flex;
      align-items: center;
      gap: 8px;
      text-align: start;
    }

    .media-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px;
    }

    .media-tile {
      border-radius: var(--radius-sm);
      overflow: hidden;
      border: 1px solid var(--border);
      background-color: var(--bg-subtle);
      aspect-ratio: 16 / 10;
    }

    .media-tile img, .media-tile video {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    /* Full Facebook-style Settings */
    .settings-group-title {
      font-size: 11.5px;
      font-weight: 800;
      color: var(--primary);
      text-transform: uppercase;
      margin: 12px 0 6px;
      padding: 0 2px;
    }

    .setting-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 0;
      border-bottom: 1px solid var(--border);
    }

    .setting-row:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    .switch {
      position: relative;
      display: inline-block;
      width: 44px;
      height: 24px;
      flex-shrink: 0;
    }

    .switch input {
      opacity: 0;
      width: 0;
      height: 0;
    }

    .slider {
      position: absolute;
      inset: 0;
      background-color: var(--border);
      border-radius: var(--radius-full);
      transition: 0.2s;
      cursor: pointer;
    }

    .slider::before {
      content: "";
      position: absolute;
      width: 18px;
      height: 18px;
      inset-inline-start: 3px;
      bottom: 3px;
      background-color: #ffffff;
      border-radius: 50%;
      transition: 0.2s;
    }

    .switch input:checked + .slider {
      background-color: var(--primary);
    }

    .switch input:checked + .slider::before {
      transform: translateX(20px);
    }

    [dir="rtl"] .switch input:checked + .slider::before {
      transform: translateX(-20px);
    }

    /* Menu Action List */
    .menu-action-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .menu-action-item {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 11px 12px;
      border-radius: var(--radius-sm);
      background-color: var(--bg-subtle);
      color: var(--text-main);
      font-size: 13px;
      font-weight: 700;
      text-align: start;
    }

    .menu-action-item.danger {
      background-color: var(--danger-soft);
      color: var(--danger);
    }

    /* Bottom Nav */
    .bottom-nav {
      position: fixed;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 100%;
      max-width: 540px;
      height: var(--nav-height);
      background-color: var(--tab-mauve-bg);
      border-top: 1px solid var(--tab-mauve-border);
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      padding: 4px 4px;
      gap: 2px;
      z-index: 35;
    }

    .nav-btn {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      font-size: 10.5px;
      font-weight: 800;
      color: var(--tab-mauve-muted);
      padding: 4px 2px;
      border-radius: 10px;
      transition: background-color 0.15s ease, color 0.15s ease;
    }

    .nav-btn .nav-icon {
      position: relative;
      font-size: 18px;
      line-height: 1;
    }

    .nav-btn.active {
      background-color: var(--tab-mauve-active-bg);
      color: var(--tab-mauve-active-text);
      box-shadow: var(--shadow-sm);
    }

    /* Modal / Sheet */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background-color: rgba(0, 0, 0, 0.58);
      z-index: 60;
      display: flex;
      align-items: flex-end;
      justify-content: center;
    }

    .modal-sheet {
      width: 100%;
      max-width: 540px;
      max-height: 90dvh;
      background-color: var(--bg-card);
      border-top-left-radius: var(--radius-lg);
      border-top-right-radius: var(--radius-lg);
      padding: 14px 14px 24px;
      overflow-y: auto;
      box-shadow: var(--shadow-md);
    }

    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-bottom: 10px;
      margin-bottom: 12px;
      border-bottom: 1px solid var(--border);
      position: sticky;
      top: -14px;
      background-color: var(--bg-card);
      z-index: 5;
      padding-top: 6px;
    }

    .story-viewer-overlay {
      position: fixed;
      inset: 0;
      background-color: #090d16;
      color: #ffffff;
      z-index: 75;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 16px;
      max-width: 540px;
      margin: 0 auto;
    }

    .story-progress-track {
      height: 3px;
      background-color: rgba(255, 255, 255, 0.3);
      border-radius: 99px;
      overflow: hidden;
      margin-bottom: 12px;
    }

    .story-progress-fill {
      height: 100%;
      width: 100%;
      background-color: #ffffff;
    }

    .story-stage {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 12px;
      border-radius: var(--radius-md);
      padding: 16px;
      margin: 8px 0;
    }

    .lightbox-overlay {
      position: fixed;
      inset: 0;
      background-color: rgba(0, 0, 0, 0.92);
      z-index: 80;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 16px;
      gap: 12px;
    }

    .lightbox-overlay img {
      max-width: 100%;
      max-height: 80dvh;
      border-radius: var(--radius-md);
      object-fit: contain;
    }

    .toast-banner {
      position: fixed;
      bottom: calc(var(--nav-height) + 14px);
      left: 50%;
      transform: translateX(-50%);
      background-color: #111827;
      color: #ffffff;
      padding: 9px 16px;
      border-radius: var(--radius-full);
      font-size: 12.5px;
      font-weight: 700;
      z-index: 90;
      box-shadow: var(--shadow-md);
      max-width: calc(100% - 28px);
      text-align: center;
    }

    .empty-state {
      text-align: center;
      padding: 28px 14px;
      color: var(--text-muted);
      font-size: 13px;
    }
  </style>
</head>
<body>
  <div id="app" class="app-shell"></div>

  <script>
    (function () {
      "use strict";

      const STORAGE_KEY = "nadeem_social_state_v6";
      const APP_ICON_SRC = "1000159717.jpg";

      const favLink = document.createElement("link");
      favLink.rel = "icon";
      favLink.type = "image/jpeg";
      favLink.href = APP_ICON_SRC;
      document.head.appendChild(favLink);

      const DB_NAME = "nadeem_db_v7";
      const DB_VERSION = 1;
      const DB_STORE = "app_state";
      const REMOTE_SYNC_KEY = "nadeem_remote_db_config_v7";

      const memoryFallback = {};
      function safeGetItem(key) {
        try {
          if (window.localStorage) {
            return window.localStorage.getItem(key);
          }
        } catch (e) {}
        return Object.prototype.hasOwnProperty.call(memoryFallback, key) ? memoryFallback[key] : null;
      }

      function safeSetItem(key, value) {
        try {
          if (window.localStorage) {
            window.localStorage.setItem(key, value);
            return true;
          }
        } catch (e) {}
        memoryFallback[key] = value;
        return false;
      }

      const NadeemDB = (() => {
        let dbInstance = null;
        let syncStatus = "local_ready"; // local_ready | idb_synced | remote_synced | remote_error

        function openDB() {
          return new Promise((resolve) => {
            if (dbInstance) {
              resolve(dbInstance);
              return;
            }
            if (!window.indexedDB) {
              resolve(null);
              return;
            }
            try {
              const req = window.indexedDB.open(DB_NAME, DB_VERSION);
              req.onupgradeneeded = (evt) => {
                const db = evt.target.result;
                if (!db.objectStoreNames.contains(DB_STORE)) {
                  db.createObjectStore(DB_STORE, { keyPath: "id" });
                }
              };
              req.onsuccess = (evt) => {
                dbInstance = evt.target.result;
                resolve(dbInstance);
              };
              req.onerror = () => resolve(null);
            } catch (e) {
              resolve(null);
            }
          });
        }

        async function putStateToIDB(snapshotObj) {
          const db = await openDB();
          if (!db) return false;
          return new Promise((resolve) => {
            try {
              const tx = db.transaction(DB_STORE, "readwrite");
              const store = tx.objectStore(DB_STORE);
              store.put({
                id: STORAGE_KEY,
                updatedAt: new Date().toISOString(),
                data: snapshotObj
              });
              tx.oncomplete = () => {
                syncStatus = "idb_synced";
                resolve(true);
              };
              tx.onerror = () => resolve(false);
            } catch (e) {
              resolve(false);
            }
          });
        }

        async function getStateFromIDB() {
          const db = await openDB();
          if (!db) return null;
          return new Promise((resolve) => {
            try {
              const tx = db.transaction(DB_STORE, "readonly");
              const store = tx.objectStore(DB_STORE);
              const req = store.get(STORAGE_KEY);
              req.onsuccess = () => {
                const rec = req.result;
                resolve(rec && rec.data ? rec.data : null);
              };
              req.onerror = () => resolve(null);
            } catch (e) {
              resolve(null);
            }
          });
        }

        function getRemoteConfig() {
          try {
            const raw = safeGetItem(REMOTE_SYNC_KEY);
            return raw ? JSON.parse(raw) : { endpoint: "", apiKey: "", autoSync: false };
          } catch (e) {
            return { endpoint: "", apiKey: "", autoSync: false };
          }
        }

        function setRemoteConfig(cfg) {
          safeSetItem(REMOTE_SYNC_KEY, JSON.stringify({
            endpoint: String((cfg && cfg.endpoint) || "").trim(),
            apiKey: String((cfg && cfg.apiKey) || "").trim(),
            autoSync: Boolean(cfg && cfg.autoSync)
          }));
        }

        async function pushRemote(snapshotObj) {
          const cfg = getRemoteConfig();
          if (!cfg.endpoint) return { ok: false, reason: "no_endpoint" };
          try {
            const headers = { "Content-Type": "application/json" };
            if (cfg.apiKey) headers["Authorization"] = "Bearer " + cfg.apiKey;
            const res = await fetch(cfg.endpoint, {
              method: "PUT",
              headers,
              body: JSON.stringify({
                app: "nadeem",
                key: STORAGE_KEY,
                updatedAt: new Date().toISOString(),
                state: snapshotObj
              })
            });
            if (!res.ok) {
              syncStatus = "remote_error";
              return { ok: false, reason: "http_" + res.status };
            }
            syncStatus = "remote_synced";
            return { ok: true };
          } catch (e) {
            syncStatus = "remote_error";
            return { ok: false, reason: "network_error" };
          }
        }

        async function pullRemote() {
          const cfg = getRemoteConfig();
          if (!cfg.endpoint) return { ok: false, reason: "no_endpoint" };
          try {
            const headers = {};
            if (cfg.apiKey) headers["Authorization"] = "Bearer " + cfg.apiKey;
            const res = await fetch(cfg.endpoint, { method: "GET", headers });
            if (!res.ok) return { ok: false, reason: "http_" + res.status };
            const json = await res.json();
            const remoteState = (json && json.state) ? json.state : json;
            if (remoteState && typeof remoteState === "object") {
              syncStatus = "remote_synced";
              return { ok: true, state: remoteState };
            }
            return { ok: false, reason: "invalid_payload" };
          } catch (e) {
            return { ok: false, reason: "network_error" };
          }
        }

        function exportJSONFile(snapshotObj) {
          const blob = new Blob([JSON.stringify(snapshotObj, null, 2)], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "nadeem-db-backup-" + new Date().toISOString().slice(0, 10) + ".json";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        }

        function getStatus() {
          return syncStatus;
        }

        return {
          putStateToIDB,
          getStateFromIDB,
          getRemoteConfig,
          setRemoteConfig,
          pushRemote,
          pullRemote,
          exportJSONFile,
          getStatus
        };
      })();

      const SERVER_URL_KEY = "nadeem_server_base_url_v1";

      const NadeemApiClient = (() => {
        let baseUrl = "https://nadeem-backend.onrender.com";

        function loadSavedBaseUrl() {
          try {
            const saved = safeGetItem(SERVER_URL_KEY);
            if (saved && String(saved).trim()) {
              baseUrl = String(saved).trim().replace(/\/+$/, "");
            }
          } catch (_) {}
          if (window.__NADEEM_SERVER_URL__) {
            baseUrl = String(window.__NADEEM_SERVER_URL__).trim().replace(/\/+$/, "");
          }
        }

        function configure(opts = {}) {
          if (opts && opts.baseUrl) {
            baseUrl = String(opts.baseUrl).trim().replace(/\/+$/, "");
            safeSetItem(SERVER_URL_KEY, baseUrl);
          }
        }

        async function request(path, options = {}) {
          const cleanPath = path.startsWith("/") ? path : `/${path}`;
          const url = `${baseUrl}${cleanPath}`;
          const headers = Object.assign(
            { "Content-Type": "application/json" },
            options.headers || {}
          );

          const res = await fetch(url, Object.assign({}, options, { headers }));
          const text = await res.text();
          let data = null;
          try {
            data = text ? JSON.parse(text) : null;
          } catch (_) {
            data = { raw: text };
          }

          if (!res.ok) {
            const err = new Error(`HTTP ${res.status}`);
            err.status = res.status;
            err.data = data;
            throw err;
          }
          return data;
        }

        loadSavedBaseUrl();

        return {
          configure,
          getBaseUrl: () => baseUrl,
          health: () => request("/api/health", { method: "GET" }),
          getPosts: () => request("/api/posts", { method: "GET" }),
          createPost: (payload) => request("/api/posts", {
            method: "POST",
            body: JSON.stringify(payload)
          }),
          submitReport: (payload) => request("/api/reports", {
            method: "POST",
            body: JSON.stringify(payload)
          }),
          pushSnapshot: (payload) => request("/api/sync/push", {
            method: "POST",
            body: JSON.stringify(payload)
          }),
          pullSnapshot: (userId) => request(`/api/sync/pull?userId=${encodeURIComponent(userId || "u_me")}`, {
            method: "GET"
          })
        };
      })();

      // Native WebView / Capacitor Bridge for Android/iOS wrapper exit & native hooks
      const NadeemNativeBridge = (() => {
        function isNativeWrapped() {
          return Boolean(
            window.NadeemAndroid ||
            (window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform())
          );
        }

        function exitNativeApp() {
          if (window.NadeemAndroid && typeof window.NadeemAndroid.exitApp === "function") {
            try {
              window.NadeemAndroid.exitApp();
              return true;
            } catch (_) {}
          }
          if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App && typeof window.Capacitor.Plugins.App.exitApp === "function") {
            try {
              window.Capacitor.Plugins.App.exitApp();
              return true;
            } catch (_) {}
          }
          return false;
        }

        return {
          isNativeWrapped,
          exitNativeApp
        };
      })();

      function createInitialState() {
        return {
          isAuthenticated: false,
          authTab: "login_email",
          otpSent: false,
          demoOtp: "4825",
          activeTab: "home",
          feedMode: "all", // all | following | trending | media
          selectedCategory: "all",
          searchQuery: "",
          searchFilter: "all",
          profileSubTab: "posts", // posts | about | friends | media | saved
          activeChatUserId: "u_salma",
          chatViewMode: "list", // list | room (full-screen chat room)
          chatSearchQuery: "",
          activeStoryId: null,
          lightboxSrc: null,
          modal: null,
          settings: {
            lang: "ar",
            theme: "light",
            // Preferences
            autoPlayMedia: true,
            reduceMotion: false,
            dataSaver: false,
            soundEffects: true,
            notifSoundTone: "chime", // chime | pulse | soft
            msgSoundTone: "pop",     // pop | chime | soft
            callRingTone: "ring",    // ring | pulse
            // Privacy & Audience
            privateAccount: false,
            defaultPostAudience: "public", // public | friends | only_me
            friendRequestPolicy: "everyone", // everyone | friends_of_friends
            showActiveStatus: true,
            readReceipts: true,
            searchByEmail: true,
            searchByPhone: false,
            // Security & Login
            twoFactorAuth: false,
            loginAlerts: true,
            saveLoginInfo: true,
            // Profile & Tagging
            allowTagging: true,
            reviewTagsBeforeShow: true,
            allowWallPosts: true,
            // Notifications
            notifLikes: true,
            notifComments: true,
            notifFollows: true,
            notifMessages: true,
            notifGroups: true,
            notifBirthdays: true,
            // Calls & Media
            allowCalls: true,
            hdMediaUpload: true,
            // Ads & Data
            personalizedAds: false
          },
          currentUser: {
            id: "u_me",
            nameAr: "نديم العلي",
            nameEn: "Nadeem Al-Ali",
            handle: "@nadeem_dev",
            email: "",
            phone: "",
            cityAr: "درعا",
            cityEn: "Daraa",
            hometownAr: "درعا، سوريا",
            hometownEn: "Daraa, Syria",
            workAr: "مؤسس ومطوّر تطبيق نديم",
            workEn: "Founder & Developer at Nadeem",
            educationAr: "علوم الحاسوب وهندسة البرمجيات",
            educationEn: "Computer Science & Software Engineering",
            relationshipAr: "غير محدد",
            relationshipEn: "Not specified",
            website: "https://nadeem.app",
            roleAr: "صانع محتوى ومطوّر تطبيق نديم",
            roleEn: "Creator & Nadeem App Builder",
            bioAr: "مؤسس مجتمع نديم • مشاركة الأفكار والصور والقصص اليومية.",
            bioEn: "Nadeem community creator • Sharing ideas, photos, and daily stories.",
            followers: 248,
            following: 112
          },
          users: [
            {
              id: "u_salma",
              nameAr: "سلمى حسن",
              nameEn: "Salma Hassan",
              handle: "@salma_h",
              cityAr: "دمشق",
              cityEn: "Damascus",
              roleAr: "مصممة واجهات وتجربة مستخدم",
              roleEn: "UI/UX Product Designer",
              bioAr: "مصممة واجهات وتجربة مستخدم ومهتمة بالتقنية وتفاصيل الهواتف الذكية.",
              bioEn: "UI/UX designer passionate about mobile craft and clean interfaces.",
              followers: 640,
              following: 215,
              followingMe: true,
              following: true,
              online: true
            },
            {
              id: "u_tariq",
              nameAr: "طارق منصور",
              nameEn: "Tariq Mansour",
              handle: "@tariq_m",
              cityAr: "عمّان",
              cityEn: "Amman",
              roleAr: "مصور فوتوغرافي وصانع محتوى مرئي",
              roleEn: "Photographer & Visual Storyteller",
              bioAr: "مصور فوتوغرافي وصانع محتوى مرئي يوثّق اللحظات اليومية والطبيعة.",
              bioEn: "Photographer and visual storyteller capturing daily life and light.",
              followers: 912,
              following: 184,
              followingMe: false,
              following: false,
              online: true
            },
            {
              id: "u_layla",
              nameAr: "ليلى كرم",
              nameEn: "Layla Karam",
              handle: "@layla_k",
              cityAr: "بيروت",
              cityEn: "Beirut",
              roleAr: "كاتبة وقارئة ومحررة محتوى",
              roleEn: "Writer, Reader & Editor",
              bioAr: "كاتبة وقارئة شغوفة بالكتب والثقافة والحوارات الهادئة.",
              bioEn: "Writer and reader focused on culture, books, and thoughtful notes.",
              followers: 530,
              following: 160,
              followingMe: true,
              following: true,
              online: false
            }
          ],
          blockedUserIds: [],
          reportedPostIds: [],
          savedPostIds: ["p1"],
          accountPassword: "password123",
          groups: [
            { id: "g1", nameAr: "مطوّرو نديم", nameEn: "Nadeem Developers", members: 1420, joined: true },
            { id: "g2", nameAr: "تصوير بالهاتف", nameEn: "Mobile Photography", members: 3890, joined: false },
            { id: "g3", nameAr: "قراءة وكتب", nameEn: "Books & Reading", members: 2150, joined: true }
          ],
          stories: [
            {
              id: "s1",
              authorId: "u_salma",
              textAr: "صباح الخير! نختبر اليوم واجهة نديم المطوّرة الجديدة.",
              textEn: "Good morning! Testing today's upgraded Nadeem interface.",
              bg: "linear-gradient(135deg, #4f46e5, #0ea5e9)",
              time: "منذ 25 د"
            },
            {
              id: "s2",
              authorId: "u_tariq",
              textAr: "لقطات سريعة من جولة اليوم بعدسة الهاتف.",
              textEn: "Quick shots from today's mobile walk.",
              bg: "linear-gradient(135deg, #0f766e, #2563eb)",
              time: "منذ ساعة"
            },
            {
              id: "s3",
              authorId: "u_layla",
              textAr: "ما الكتاب الذي تقرؤونه حالياً؟ شاركوني الترشيحات.",
              textEn: "What book are you reading right now? Share recommendations.",
              bg: "linear-gradient(135deg, #7c3aed, #db2777)",
              time: "منذ ساعتين"
            }
          ],
          posts: [
            {
              id: "p1",
              authorId: "u_salma",
              category: "tech",
              audience: "public",
              feeling: "سعيد 😊",
              textAr: "أهلاً بكم في مجتمع نديم! أصبح بإمكانكم الآن استخدام التفاعلات المتعددة والمحادثة الكاملة والملف الشخصي الموسّع.",
              textEn: "Welcome to Nadeem! Now you can enjoy multi-reactions, full-screen chat, and an expanded profile.",
              mediaType: "none",
              mediaUrl: "",
              likes: 24,
              liked: false,
              userReaction: null,
              reactions: { like: 16, love: 6, haha: 2, wow: 0 },
              trending: true,
              time: "منذ 15 د",
              comments: [
                { id: "c1", authorName: "طارق منصور", text: "واجهة واضحة ومريحة جداً!" }
              ]
            },
            {
              id: "p2",
              authorId: "u_tariq",
              category: "photography",
              audience: "public",
              feeling: "مبدع ✨",
              textAr: "إضاءة العصر الهادئة تمنح الصور تفاصيل جميلة حتى بدون معدات معقدة.",
              textEn: "Calm late-afternoon light brings rich detail even on a phone camera.",
              mediaType: "image",
              mediaUrl: "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1d4ed8"/><stop offset="55%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient></defs><rect width="800" height="450" fill="url(#g)"/><circle cx="610" cy="135" r="58" fill="#fef08a" opacity="0.88"/><path d="M0 325 Q220 230 430 320 T800 295 L800 450 L0 450 Z" fill="#0f172a" opacity="0.55"/><text x="46" y="395" fill="#ffffff" font-size="30" font-family="sans-serif" font-weight="bold">Nadeem Photo Feed</text></svg>'),
              likes: 41,
              liked: true,
              userReaction: "love",
              reactions: { like: 22, love: 15, haha: 1, wow: 3 },
              trending: true,
              time: "منذ 45 د",
              comments: []
            },
            {
              id: "p3",
              authorId: "u_layla",
              category: "lifestyle",
              audience: "friends",
              feeling: "هادئ ☕",
              textAr: "تنظيم الوقت اليومي بخطوات بسيطة يترك مساحة أكبر للقراءة والهدوء.",
              textEn: "Simple daily routines leave more room for reading and calm focus.",
              mediaType: "none",
              mediaUrl: "",
              likes: 19,
              liked: false,
              userReaction: null,
              reactions: { like: 14, love: 5, haha: 0, wow: 0 },
              trending: false,
              time: "منذ ساعتين",
              comments: []
            }
          ],
          chats: {
            u_salma: [
              { id: "m1", sender: "them", type: "text", text: "مرحباً نديم! هل جربت واجهة المحادثة الكاملة الجديدة؟", mediaUrl: "", time: "16:40", read: false },
              { id: "m2", sender: "me", type: "text", text: "أهلاً سلمى، نعم التصميم صار مريحاً جداً وسريعاً على الهاتف.", mediaUrl: "", time: "16:42", read: true }
            ],
            u_tariq: [
              { id: "m3", sender: "them", type: "text", text: "أرسلت لك الفكرة الجديدة للصور والقصص اليومية.", mediaUrl: "", time: "15:10", read: true }
            ],
            u_layla: [
              { id: "m4", sender: "them", type: "text", text: "سعيدة بانضمامي إلى مجتمع نديم.", mediaUrl: "", time: "14:05", read: true }
            ]
          },
          chatSettings: {
            u_salma: { muted: false, theme: "default", fontSize: "md", disappearing: false, pinnedText: "" },
            u_tariq: { muted: false, theme: "default", fontSize: "md", disappearing: false, pinnedText: "" },
            u_layla: { muted: false, theme: "default", fontSize: "md", disappearing: false, pinnedText: "" }
          },
          notifications: [
            { id: "n1", type: "like", actorId: "u_salma", textAr: "أعجبت سلمى حسن بمنشورك.", textEn: "Salma Hassan liked your post.", unread: true, time: "منذ 10 د" },
            { id: "n2", type: "follow", actorId: "u_tariq", textAr: "بدأ طارق منصور بمتابعتك.", textEn: "Tariq Mansour started following you.", unread: true, time: "منذ 35 د" },
            { id: "n3", type: "msg", actorId: "u_layla", textAr: "أرسلت ليلى كرم رسالة جديدة.", textEn: "Layla Karam sent you a new message.", unread: false, time: "منذ ساعتين" }
          ]
        };
      }

      function loadState() {
        const fresh = createInitialState();
        const raw = safeGetItem(STORAGE_KEY);
        if (!raw) return fresh;
        try {
          const parsed = JSON.parse(raw);
          if (!parsed || typeof parsed !== "object") return fresh;
          const hasCreds = Boolean(
            (parsed && parsed.currentUser && String(parsed.currentUser.email || "").trim()) ||
            (parsed && parsed.currentUser && String(parsed.currentUser.phone || "").trim())
          );
          return {
            ...fresh,
            ...parsed,
            isAuthenticated: Boolean(parsed && parsed.isAuthenticated && hasCreds),
            modal: null,
            activeStoryId: null,
            lightboxSrc: null,
            settings: { ...fresh.settings, ...(parsed.settings || {}) },
            currentUser: { ...fresh.currentUser, ...(parsed.currentUser || {}) },
            users: Array.isArray(parsed.users) && parsed.users.length ? parsed.users : fresh.users,
            groups: Array.isArray(parsed.groups) && parsed.groups.length ? parsed.groups : fresh.groups,
            blockedUserIds: Array.isArray(parsed.blockedUserIds) ? parsed.blockedUserIds : [],
            reportedPostIds: Array.isArray(parsed.reportedPostIds) ? parsed.reportedPostIds : [],
            savedPostIds: Array.isArray(parsed.savedPostIds) ? parsed.savedPostIds : [],
            accountPassword: typeof parsed.accountPassword === "string" && parsed.accountPassword ? parsed.accountPassword : fresh.accountPassword,
            stories: Array.isArray(parsed.stories) && parsed.stories.length ? parsed.stories : fresh.stories,
            posts: Array.isArray(parsed.posts) && parsed.posts.length ? parsed.posts : fresh.posts,
            chats: parsed.chats && typeof parsed.chats === "object" ? parsed.chats : fresh.chats,
            chatSettings: parsed.chatSettings && typeof parsed.chatSettings === "object" ? parsed.chatSettings : fresh.chatSettings,
            notifications: Array.isArray(parsed.notifications) ? parsed.notifications : fresh.notifications
          };
        } catch (e) {
          return fresh;
        }
      }

      let state = loadState();
      let toastTimer = null;
      let toastMessage = "";

      function saveState() {
        const serialized = JSON.stringify(state);
        safeSetItem(STORAGE_KEY, serialized);
      NadeemDB.putStateToIDB(state);
        const rCfg = NadeemDB.getRemoteConfig();
        if (rCfg.autoSync && rCfg.endpoint) {
          NadeemDB.pushRemote(state);
        }
      }

      const SoundEngine = (() => {
        let ctx = null;
        let ringInterval = null;

        function getContext() {
          if (!state.settings || !state.settings.soundEffects) return null;
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return null;
          if (!ctx) {
            ctx = new AudioCtx();
          }
          if (ctx.state === "suspended") {
            ctx.resume().catch(() => {});
          }
          return ctx;
        }

        function toneStep(ac, freq, duration, startOffset, type = "sine", gainPeak = 0.12) {
          const osc = ac.createOscillator();
          const gain = ac.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, ac.currentTime + startOffset);

          gain.gain.setValueAtTime(0.0001, ac.currentTime + startOffset);
          gain.gain.exponentialRampToValueAtTime(gainPeak, ac.currentTime + startOffset + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + startOffset + duration);

          osc.connect(gain);
          gain.connect(ac.destination);

          osc.start(ac.currentTime + startOffset);
          osc.stop(ac.currentTime + startOffset + duration + 0.02);
        }

        function playNotif() {
          const ac = getContext();
          if (!ac) return;
          const mode = (state.settings && state.settings.notifSoundTone) || "chime";
          if (mode === "pulse") {
            toneStep(ac, 660, 0.11, 0, "triangle", 0.13);
            toneStep(ac, 880, 0.14, 0.13, "triangle", 0.13);
          } else if (mode === "soft") {
            toneStep(ac, 523.25, 0.2, 0, "sine", 0.09);
          } else {
            toneStep(ac, 587.33, 0.12, 0, "sine", 0.11);
            toneStep(ac, 783.99, 0.16, 0.12, "sine", 0.11);
            toneStep(ac, 1046.5, 0.2, 0.24, "sine", 0.1);
          }
        }

        function playMessage(incoming = false) {
          const ac = getContext();
          if (!ac) return;
          const mode = (state.settings && state.settings.msgSoundTone) || "pop";
          if (mode === "chime") {
            toneStep(ac, incoming ? 659.25 : 523.25, 0.13, 0, "sine", 0.11);
            toneStep(ac, incoming ? 987.77 : 783.99, 0.16, 0.11, "sine", 0.1);
          } else if (mode === "soft") {
            toneStep(ac, incoming ? 480 : 420, 0.12, 0, "sine", 0.08);
          } else {
            toneStep(ac, incoming ? 740 : 560, 0.08, 0, "sine", 0.12);
            toneStep(ac, incoming ? 980 : 720, 0.09, 0.07, "sine", 0.1);
          }
        }

        function playCallTick() {
          const ac = getContext();
          if (!ac) return;
          const mode = (state.settings && state.settings.callRingTone) || "ring";
          if (mode === "pulse") {
            toneStep(ac, 440, 0.15, 0, "triangle", 0.12);
            toneStep(ac, 440, 0.15, 0.2, "triangle", 0.12);
          } else {
            toneStep(ac, 523.25, 0.16, 0, "sine", 0.11);
            toneStep(ac, 659.25, 0.2, 0.18, "sine", 0.11);
          }
        }

        function startRingtone() {
          stopRingtone();
          playCallTick();
          ringInterval = setInterval(() => {
            playCallTick();
          }, 1600);
        }

        function stopRingtone() {
          if (ringInterval) {
            clearInterval(ringInterval);
            ringInterval = null;
          }
        }

        return {
          playNotif,
          playMessage,
          startRingtone,
          stopRingtone
        };
      })();

      function showToast(msg) {
        toastMessage = msg;
        if (toastTimer) clearTimeout(toastTimer);
        render();
        toastTimer = setTimeout(() => {
          toastMessage = "";
          render();
        }, 2600);
      }

      function isAr() {
        return state.settings.lang === "ar";
      }

      function t(arText, enText) {
        return isAr() ? arText : enText;
      }

      function applyDocumentDirectionAndTheme() {
        const lang = state.settings.lang === "en" ? "en" : "ar";
        const dir = lang === "ar" ? "rtl" : "ltr";
        document.documentElement.lang = lang;
        document.documentElement.dir = dir;
        document.body.dir = dir;
        if (state.settings.theme === "dark") {
          document.documentElement.setAttribute("data-theme", "dark");
        } else {
          document.documentElement.removeAttribute("data-theme");
        }
        const lockChat = state.isAuthenticated && state.activeTab === "chat";
        document.documentElement.classList.toggle("chat-lock", lockChat);
        document.body.classList.toggle("chat-lock", lockChat);
      }

      function updateVisualViewportHeight() {
        const h = (window.visualViewport && window.visualViewport.height)
          ? Math.round(window.visualViewport.height)
          : window.innerHeight;
        document.documentElement.style.setProperty("--vv-height", h + "px");
        if (state.isAuthenticated && state.activeTab === "chat" && state.chatViewMode === "room") {
          const area = document.getElementById("chatMessagesArea");
          if (area) area.scrollTop = area.scrollHeight;
        }
      }

      if (window.visualViewport) {
        window.visualViewport.addEventListener("resize", updateVisualViewportHeight);
        window.visualViewport.addEventListener("scroll", () => {
          if (state.isAuthenticated && state.activeTab === "chat") {
            window.scrollTo(0, 0);
          }
        });
      }
      window.addEventListener("resize", updateVisualViewportHeight);
      updateVisualViewportHeight();

      function isBlocked(userId) {
        return state.blockedUserIds.includes(userId);
      }

      function getUserById(userId) {
        if (userId === state.currentUser.id) {
          return { ...state.currentUser, online: true, followingMe: false, following: false };
        }
        return state.users.find((u) => u.id === userId) || {
          id: userId,
          nameAr: "مستخدم نديم",
          nameEn: "Nadeem User",
          handle: "@user",
          cityAr: "",
          cityEn: "",
          roleAr: "",
          roleEn: "",
          bioAr: "",
          bioEn: "",
          followers: 0,
          following: 0,
          online: false
        };
      }

      function getUserDisplayName(user) {
        if (!user) return "";
        return isAr() ? (user.nameAr || user.nameEn) : (user.nameEn || user.nameAr);
      }

      function getUserBio(user) {
        if (!user) return "";
        return isAr() ? (user.bioAr || user.bioEn) : (user.bioEn || user.bioAr);
      }

      function getUserCity(user) {
        if (!user) return "";
        return isAr() ? (user.cityAr || user.cityEn) : (user.cityEn || user.cityAr);
      }

      function getUserRole(user) {
        if (!user) return "";
        return isAr() ? (user.roleAr || user.roleEn) : (user.roleEn || user.roleAr);
      }

      function getUnreadNotificationsCount() {
        return state.notifications.filter((n) => n.unread && !isBlocked(n.actorId)).length;
      }

      function getUnreadChatsCount() {
        let count = 0;
        for (const u of state.users) {
          if (isBlocked(u.id)) continue;
          const msgs = state.chats[u.id] || [];
          const last = msgs[msgs.length - 1];
          if (last && last.sender === "them" && !last.read) {
            count += 1;
          }
        }
        return count;
      }

      function escapeHtml(str) {
        return String(str || "")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }

      function escapeAttr(str) {
        return escapeHtml(str).replace(/'/g, "&#39;");
      }

      // Actions
      function toggleBlockUser(userId) {
        if (!userId || userId === state.currentUser.id) return;
        const user = getUserById(userId);
        const name = getUserDisplayName(user);
        if (isBlocked(userId)) {
          state.blockedUserIds = state.blockedUserIds.filter((id) => id !== userId);
          showToast(t(`تم إلغاء حظر ${name}`, `Unblocked ${name}`));
        } else {
          state.blockedUserIds.push(userId);
          const target = state.users.find((u) => u.id === userId);
          if (target) target.following = false;
          if (state.modal && state.modal.userId === userId) state.modal = null;
          if (state.activeChatUserId === userId) state.chatViewMode = "list";
          showToast(t(`تم حظر ${name}`, `Blocked ${name}`));
        }
        saveState();
        render();
      }

      function deletePost(postId) {
        state.posts = state.posts.filter((p) => p.id !== postId);
        state.savedPostIds = state.savedPostIds.filter((id) => id !== postId);
        state.modal = null;
        saveState();
        showToast(t("تم حذف المنشور", "Post deleted"));
      }

      function toggleFollowUser(userId) {
        if (isBlocked(userId)) return;
        const user = state.users.find((u) => u.id === userId);
        if (!user) return;
        user.following = !user.following;
        user.followers = Math.max(0, (user.followers || 0) + (user.following ? 1 : -1));
        state.currentUser.following = Math.max(0, (state.currentUser.following || 0) + (user.following ? 1 : -1));
        saveState();
        render();
      }

      function toggleGroupJoin(groupId) {
        const g = state.groups.find((x) => x.id === groupId);
        if (!g) return;
        g.joined = !g.joined;
        g.members += g.joined ? 1 : -1;
        saveState();
        showToast(g.joined ? t("انضممت إلى المجموعة", "Joined group") : t("غادرت المجموعة", "Left group"));
      }

      function setPostReaction(postId, type) {
        const post = state.posts.find((p) => p.id === postId);
        if (!post) return;
        if (!post.reactions) post.reactions = { like: post.likes || 0, love: 0, haha: 0, wow: 0 };

        if (post.userReaction === type) {
          post.reactions[type] = Math.max(0, (post.reactions[type] || 0) - 1);
          post.userReaction = null;
          post.liked = false;
        } else {
          if (post.userReaction) {
            post.reactions[post.userReaction] = Math.max(0, (post.reactions[post.userReaction] || 0) - 1);
          }
          post.reactions[type] = (post.reactions[type] || 0) + 1;
          post.userReaction = type;
          post.liked = true;
        }
        post.likes = Object.values(post.reactions).reduce((a, b) => a + (Number(b) || 0), 0);
        saveState();
        render();
      }

      function toggleSavePost(postId) {
        const exists = state.savedPostIds.includes(postId);
        if (exists) {
          state.savedPostIds = state.savedPostIds.filter((id) => id !== postId);
          showToast(t("تمت الإزالة من المحفوظات", "Removed from saved"));
        } else {
          state.savedPostIds.push(postId);
          showToast(t("تم حفظ المنشور", "Post saved"));
        }
        saveState();
        render();
      }

      function addComment(postId, text) {
        const clean = (text || "").trim();
        if (!clean) return;
        const post = state.posts.find((p) => p.id === postId);
        if (!post) return;
        post.comments.push({
          id: "c_" + Date.now(),
          authorName: getUserDisplayName(state.currentUser),
          text: clean
        });
        saveState();
        render();
      }

      let isNetworkOnline = typeof navigator !== "undefined" ? Boolean(navigator.onLine) : true;
      window.addEventListener("online", () => {
        isNetworkOnline = true;
        render();
        showToast(t("عاد الاتصال بالإنترنت", "Back online"));
      });
      window.addEventListener("offline", () => {
        isNetworkOnline = false;
        render();
        showToast(t("أنت غير متصل بالإنترنت — يتم الحفظ محلياً", "Offline — saving locally"));
      });

      function cleanupExpiredMessages(silent = true) {
        const now = Date.now();
        let removedAny = false;
        if (!state.chats || typeof state.chats !== "object") return false;
        for (const uid of Object.keys(state.chats)) {
          const list = state.chats[uid];
          if (!Array.isArray(list)) continue;
          const nextList = list.filter((m) => {
            if (!m || !m.expiresAt) return true;
            const keep = Number(m.expiresAt) > now;
            if (!keep) removedAny = true;
            return keep;
          });
          if (nextList.length !== list.length) {
            state.chats[uid] = nextList;
          }
        }
        if (removedAny) {
          saveState();
          if (!silent) render();
        }
        return removedAny;
      }

      function editPost(postId, newText) {
        const clean = (newText || "").trim();
        if (!clean) return;
        const post = state.posts.find((p) => p.id === postId);
        if (!post || post.authorId !== state.currentUser.id) return;
        post.textAr = clean;
        post.textEn = clean;
        post.edited = true;
        state.modal = null;
        saveState();
        showToast(t("تم تحديث المنشور", "Post updated"));
      }

      function reportPost(postId, reason) {
        if (!postId) return;
        if (!Array.isArray(state.reportedPostIds)) state.reportedPostIds = [];
        if (!state.reportedPostIds.includes(postId)) {
          state.reportedPostIds.push(postId);
        }
        const cleanReason = reason || t("محتوى مخالف", "policy violation");
        state.modal = null;
        saveState();
        showToast(t(
          "تم استلام بلاغك (" + cleanReason + ") وسيتم مراجعته",
          "Report submitted (" + cleanReason + ")"
        ));
        if (window.NadeemApiClient && typeof window.NadeemApiClient.submitReport === "function") {
          window.NadeemApiClient.submitReport({
            postId,
            reason: cleanReason,
            reporterId: state.currentUser ? state.currentUser.id : "u_me",
            createdAt: new Date().toISOString()
          }).catch(() => {});
        }
      }

      function deleteMessage(userId, messageId) {
        if (!userId || !messageId || !Array.isArray(state.chats[userId])) return;
        state.chats[userId] = state.chats[userId].filter((m) => m.id !== messageId);
        saveState();
        render();
        showToast(t("تم حذف الرسالة", "Message deleted"));
      }

      function createGroup(nameText) {
        const clean = (nameText || "").trim();
        if (!clean) return;
        if (!Array.isArray(state.groups)) state.groups = [];
        state.groups.unshift({
          id: "g_" + Date.now(),
          nameAr: clean,
          nameEn: clean,
          members: 1,
          joined: true
        });
        saveState();
        render();
        showToast(t("تم إنشاء المجموعة والانضمام إليها", "Group created & joined"));
      }

      function sendChatMessage(userId, text, mediaType, mediaUrl) {
        if (!userId || isBlocked(userId)) return;
        const cleanText = (text || "").trim();
        if (!cleanText && !mediaUrl) return;
        if (!Array.isArray(state.chats[userId])) state.chats[userId] = [];
        const now = new Date();
        const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

        const threadSettings = (state.chatSettings && state.chatSettings[userId]) || {};
        const expiresAt = threadSettings.disappearing ? Date.now() + 30000 : null;
        state.chats[userId].push({
          id: "m_" + Date.now(),
          sender: "me",
          type: mediaUrl ? (mediaType || "image") : "text",
          text: cleanText,
          mediaUrl: mediaUrl || "",
          time: timeStr,
          read: true,
          expiresAt: expiresAt
        });
        SoundEngine.playMessage(false);

        setTimeout(() => {
          if (isBlocked(userId)) return;
          const replyText = mediaUrl
            ? t("وصلت الوسائط بنجاح، شكراً لمشاركتها!", "Media received, thanks for sharing!")
            : t("تم استلام رسالتك في نديم.", "Got your message on Nadeem.");
          const isMutedThread = Boolean(state.chatSettings && state.chatSettings[userId] && state.chatSettings[userId].muted);
          state.chats[userId].push({
            id: "r_" + Date.now(),
            sender: "them",
            type: "text",
            text: replyText,
            mediaUrl: "",
            time: timeStr,
            read: state.activeTab === "chat" && state.chatViewMode === "room" && state.activeChatUserId === userId
          });
          if (!isMutedThread && state.settings.notifMessages) {
            SoundEngine.playMessage(true);
          }
          saveState();
          render();
        }, 450);

        saveState();
        render();
      }

      function readMediaFile(file, callback) {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (evt) {
          const result = evt.target && evt.target.result ? String(evt.target.result) : "";
          const isVideo = file.type && file.type.startsWith("video/");
          callback(isVideo ? "video" : "image", result);
        };
        reader.readAsDataURL(file);
      }

      // Render Auth Screen
      function renderAuthScreen() {
        const tab = state.authTab;
        return `
          <div class="auth-wrapper">
            <div class="auth-hero">
              <div class="brand-logo"><img src="${APP_ICON_SRC}" alt="Nadeem" onerror="this.style.display='none';this.parentNode.textContent='ن';" /></div>
              <h1 style="font-size:22px;font-weight:800;">${t("مرحباً بك في نديم (Nadeem)", "Welcome to Nadeem")}</h1>
              <p class="muted">${t("سجّل دخولك أو أنشئ حساباً جديداً للبدء بالمشاركة والمراسلة والمكالمات.", "Sign in or create an account to start posting, messaging, and calling.")}</p>
            </div>

            <div class="auth-tabs" role="tablist">
              <button type="button" class="auth-tab-btn ${tab === "login_email" ? "active" : ""}" data-auth-tab="login_email">${t("البريد وكلمة المرور", "Email & Password")}</button>
              <button type="button" class="auth-tab-btn ${tab === "login_phone" ? "active" : ""}" data-auth-tab="login_phone">${t("رقم الهاتف", "Phone Number")}</button>
              <button type="button" class="auth-tab-btn ${tab === "signup" ? "active" : ""}" data-auth-tab="signup">${t("إنشاء حساب", "Create Account")}</button>
            </div>

            <div class="card">
              ${tab === "login_email" ? `
                <form id="loginEmailForm">
                  <div class="form-group">
                    <label class="form-label" for="loginEmail">${t("البريد الإلكتروني", "Email Address")}</label>
                    <input id="loginEmail" class="input" type="email" placeholder="name@example.com" autocomplete="email" required />
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="loginPassword">${t("كلمة المرور", "Password")}</label>
                    <input id="loginPassword" class="input" type="password" placeholder="••••••••" autocomplete="current-password" required />
                  </div>
                  <button type="submit" class="btn btn-primary btn-block">${t("تسجيل الدخول", "Sign In")}</button>
                </form>
              ` : ""}

              ${tab === "login_phone" ? `
                <form id="loginPhoneForm">
                  <div class="form-group">
                    <label class="form-label" for="loginPhone">${t("رقم الهاتف", "Phone Number")}</label>
                    <input id="loginPhone" class="input" type="tel" placeholder="+9639XXXXXXXX" autocomplete="tel" required />
                  </div>
                  ${state.otpSent ? `
                    <div class="otp-box">
                      <span>${t("رمز التحقق التجريبي:", "Demo OTP:")} <strong>${escapeHtml(state.demoOtp)}</strong></span>
                      <button type="button" id="resendOtpBtn" class="btn btn-secondary btn-sm">${t("إعادة إرسال", "Resend")}</button>
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="otpInput">${t("أدخل رمز التحقق", "Enter OTP")}</label>
                      <input id="otpInput" class="input" type="text" inputmode="numeric" placeholder="${t("أدخل الرمز المرسل", "Enter verification code")}" required />
                    </div>
                    <button type="submit" class="btn btn-primary btn-block">${t("تحقق وتسجيل الدخول", "Verify & Sign In")}</button>
                  ` : `
                    <button type="button" id="sendOtpBtn" class="btn btn-primary btn-block">${t("إرسال رمز التحقق", "Send Verification Code")}</button>
                  `}
                </form>
              ` : ""}

              ${tab === "signup" ? `
                <form id="signupForm">
                  <div class="form-group">
                    <label class="form-label" for="signupName">${t("الاسم الكامل", "Full Name")}</label>
                    <input id="signupName" class="input" type="text" required />
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="signupHandle">${t("اسم المستخدم", "Username")}</label>
                    <input id="signupHandle" class="input" type="text" placeholder="@nadeem_user" required />
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="signupEmail">${t("البريد الإلكتروني", "Email Address")}</label>
                    <input id="signupEmail" class="input" type="email" required />
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="signupPassword">${t("كلمة المرور", "Password")}</label>
                    <input id="signupPassword" class="input" type="password" minlength="6" required />
                  </div>
                  <button type="submit" class="btn btn-primary btn-block">${t("إنشاء الحساب والدخول", "Create Account")}</button>
                </form>
