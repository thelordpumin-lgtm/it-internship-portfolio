// Events arrive newest first from the local audit log. Apply the rules in time order.
export function triageEvents(events) {
  const failures = new Map();
  return [...events].reverse().map(row => {
    const at = Date.parse(row.at);
    const recent = (failures.get(row.sourceIp) || []).filter(t => t >= at - 10 * 60_000);
    let priority = row.status >= 400 && row.status < 500 ? 'Low' : null;
    let basis = priority ? "Request denied" : '';
    if (row.sourceIp && row.event === 'sign_in_failed') recent.push(at);
    if (row.event === 'sign_in_limited' || (row.event === 'sign_in_failed' && recent.length >= 5)) {
      priority = 'Medium';
      basis = row.event === 'sign_in_limited' ? "Sign-in rate limit reached" : "Repeated sign-in failures from one source within ten minutes";
    }
    if (row.event === 'sign_in_ok') {
      if (recent.length >= 5) {
        priority = 'High';
        basis = "Successful sign-in following repeated failures from the same source";
      }
      recent.length = 0;
    }
    if (row.sourceIp) failures.set(row.sourceIp, recent);
    return { ...row, priority, basis };
  }).reverse();
}

// Coalesce repeated signals from the same peer; a successful sign-in can escalate an open incident.
export function dormAlerts(events, now = Date.now()) {
  const incidents = [];
  const latest = new Map();
  for (const row of triageEvents(events).reverse()) {
    const at = Date.parse(row.at);
    if (!['Medium','High'].includes(row.priority) || !Number.isFinite(at) || at > now) continue;
    const peer = row.sourceIp || '';
    let incident = latest.get(peer);
    if (!incident || at - Date.parse(incident.lastSeen) > 10 * 60_000) {
      incident = {id:row.at + '/' + peer, at:row.at, priority:row.priority, basis:row.basis, sourceIp:row.sourceIp};
      latest.set(peer,incident);
      incidents.push(incident);
    }
    incident.lastSeen = row.at;
    if (row.priority === 'High' || incident.priority !== 'High' || Date.parse(incident.at) < now - 45 * 60_000) {
      incident.priority = row.priority;
      incident.basis = row.basis;
      incident.at = row.at;
    }
  }
  return incidents.filter(row=>Date.parse(row.at) >= now - 45 * 60_000).sort((a,b)=>Date.parse(b.at)-Date.parse(a.at));
}
