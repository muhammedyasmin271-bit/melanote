// Complete app structure for AI context
module.exports = {
  appName: "Notion-like Productivity App",
  
  pages: [
    "Home - Dashboard with team statistics and quick actions",
    "Projects - Project management with CRUD operations",
    "Documents - File management (PDF, Excel, Word, Images, Videos, Links)",
    "Notes/Notepad - Personal note-taking with markdown",
    "Saved Notes - Saved note collection",
    "Meeting Notes - Meeting database view",
    "Meeting Templates - Reusable templates",
    "Reports - Analytics dashboard with charts",
    "Submit Report - Report submission",
    "Shared Reports - View shared reports",
    "Tasks - Task management (within projects)",
    "Trash - Deleted items",
    "Profile - User settings",
    "AI Assistant - AI chat interface",
    "User Management - Team management (managers only)",
    "Admin Dashboard - Company settings (admins only)"
  ],
  
  noNotificationsPage: "There is NO separate Notifications page. Notifications are in-app only.",
  
  features: [
    "Projects: Create, edit, delete, assign team, track status",
    "Documents: Upload PDF, Excel, Word, PowerPoint, Images, Videos, Links",
    "Notes: Markdown formatting, AI assistance, auto-save",
    "Meetings: Templates, attendees, action items",
    "Reports: Analytics, charts, KPIs, export data",
    "Tasks: Create, assign, track within projects",
    "AI: App-wide, page-specific, and inline text assistance"
  ]
};
