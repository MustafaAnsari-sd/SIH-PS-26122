// SiteSync AI - Export Utility for Primavera P6 XML, MS Project, and Excel CSV

export function exportToPrimaveraXML(activities, projectInfo) {
  const xmlHeader = `<?xml version="1.0" encoding="UTF-8"?>
<APPLY_SCHEDULE xmlns="http://www.primavera.com/pm/xml/schema/p6" version="22.12">
  <Project>
    <PROJ_ID>${projectInfo.id}</PROJ_ID>
    <PROJ_NAME>${projectInfo.name}</PROJ_NAME>
    <DATA_DATE>${projectInfo.currentDate}</DATA_DATE>
    <LAST_SYNC_BY>SiteSync AI v1.0</LAST_SYNC_BY>
    <Activities>`;

  const xmlBody = activities
    .map(
      (act) => `
      <Activity>
        <ACT_ID>${act.code}</ACT_ID>
        <ACT_NAME>${act.name.replace(/"/g, '&quot;')}</ACT_NAME>
        <DISCIPLINE>${act.discipline}</DISCIPLINE>
        <WBS_PATH>${act.wbsPath}</WBS_PATH>
        <PLAN_START>${act.planStart}</PLAN_START>
        <PLAN_FINISH>${act.planFinish}</PLAN_FINISH>
        <ACT_START>${act.actualStart || ""}</ACT_START>
        <ACT_FINISH>${act.actualFinish || ""}</ACT_FINISH>
        <STATUS>${act.status}</STATUS>
        <PERCENT_COMPLETE>${act.progress}%</PERCENT_COMPLETE>
        <VARIANCE_DAYS>${act.varianceDays}</VARIANCE_DAYS>
        <AI_CONFIDENCE>${act.confidence}%</AI_CONFIDENCE>
        <SOURCE_AUDIT>${act.sourceDoc || "Manual"}</SOURCE_AUDIT>
      </Activity>`
    )
    .join("");

  const xmlFooter = `
    </Activities>
  </Project>
</APPLY_SCHEDULE>`;

  const fullXml = xmlHeader + xmlBody + xmlFooter;
  downloadFile(fullXml, `SiteSync_${projectInfo.id}_PrimaveraP6_Update.xml`, "application/xml");
}

export function exportToCSV(activities, projectInfo) {
  const headers = [
    "Activity ID",
    "Activity Name",
    "Discipline",
    "WBS Path",
    "Area",
    "Planned Start",
    "Planned Finish",
    "Actual Start",
    "Actual Finish",
    "Status",
    "Progress %",
    "Variance (Days)",
    "AI Confidence",
    "Delay Reason",
    "Source Document",
    "Audit Verified By"
  ];

  const rows = activities.map((act) => [
    `"${act.code}"`,
    `"${act.name}"`,
    `"${act.discipline}"`,
    `"${act.wbsPath}"`,
    `"${act.area}"`,
    `"${act.planStart}"`,
    `"${act.planFinish}"`,
    `"${act.actualStart || ""}"`,
    `"${act.actualFinish || ""}"`,
    `"${act.status}"`,
    `"${act.progress}%"`,
    `"${act.varianceDays > 0 ? "+" + act.varianceDays : act.varianceDays}"`,
    `"${act.confidence}%"`,
    `"${act.delayReason || "None"}"`,
    `"${act.sourceDoc || "Site Log"}"`,
    `"${act.auditVerifiedBy || "AI Auto-Match"}"`
  ]);

  const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  downloadFile(csvContent, `SiteSync_${projectInfo.id}_Actual_Progress_Schedule.csv`, "text/csv;charset=utf-8;");
}

export function exportToMSProjectJSON(activities, projectInfo) {
  const jsonContent = JSON.stringify(
    {
      schema: "MS_Project_Sync_v2",
      project: projectInfo,
      exportTimestamp: new Date().toISOString(),
      tasks: activities
    },
    null,
    2
  );
  downloadFile(jsonContent, `SiteSync_${projectInfo.id}_MSProject_Export.json`, "application/json");
}

function downloadFile(content, fileName, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
