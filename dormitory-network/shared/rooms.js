export const DEFAULT_ROOMS_PER_FLOOR = 10;
export const MAX_ROOMS_PER_FLOOR = 20;
export const buildingFloors = [1, 2, 3, 4];

export function roomNumbers(counts = {}) {
  return buildingFloors.flatMap(floor =>
    Array.from({ length: counts[floor] ?? DEFAULT_ROOMS_PER_FLOOR }, (_, i) => floor * 100 + i + 1)
  );
}

// ฐานข้อมูลรุ่นเดิมไม่มีผังห้อง ให้คงห้องที่มีอุปกรณ์ แผนบิล หรือการตั้งค่าอยู่
export function roomCounts(db = {}) {
  const counts = Object.fromEntries(buildingFloors.map(floor => [floor, DEFAULT_ROOMS_PER_FLOOR]));
  if (db.roomCounts) return { ...counts, ...db.roomCounts };
  const existing = [
    ...(db.devices || []).map(device => device.room),
    ...Object.keys(db.billingPlans || {}),
    ...Object.keys(db.roomTargets || {}),
    ...Object.keys(db.wifi || {}),
    ...Object.keys(db.policies || {}),
  ];
  for (const id of existing) {
    const floor = Math.floor(Number(id) / 100);
    const index = Number(id) % 100;
    if (buildingFloors.includes(floor) && index <= MAX_ROOMS_PER_FLOOR) counts[floor] = Math.max(counts[floor], index);
  }
  return counts;
}

export function isActiveRoom(db, room) {
  return roomNumbers(roomCounts(db)).includes(room);
}
