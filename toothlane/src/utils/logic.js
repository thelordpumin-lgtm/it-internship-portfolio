// ฟังก์ชันพื้นฐาน แยกไว้เพื่อทดสอบและอธิบายง่าย
export function totalPoints(records) {
  return records.reduce((sum, item) => sum + item.points, 0);
}
export function addRecord(records, mission, photo, note) {
  if (records.some(item => item.missionId === mission.id)) return records;
  return [...records, { missionId: mission.id, points: mission.points, photo, note: note.trim(), date: new Date().toISOString() }];
}
export function validSave(value, missions) {
  if (!value || typeof value.name !== 'string' || !Array.isArray(value.records)) throw new Error('รูปแบบข้อมูลไม่ถูกต้อง');
  const ids = new Set();
  const records = value.records.filter(item => {
    const mission = missions.find(m => m.id === item?.missionId);
    if (!mission || ids.has(item.missionId) || typeof item.photo !== 'string' || typeof item.note !== 'string' || !Number.isFinite(Date.parse(item.date))) return false;
    ids.add(item.missionId); return true;
  }).map(item => ({ ...item, points: missions.find(m => m.id === item.missionId).points }));
  return { name: value.name, records };
}
