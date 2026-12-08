import React, { useEffect, useState } from 'react';
import { buildingFloors, DEFAULT_ROOMS_PER_FLOOR, MAX_ROOMS_PER_FLOOR } from '../shared/rooms';
import { request } from './api';
import { t } from './language';
import './room-layout.css';

export default function RoomLayout({ counts, onSaved }) {
  const [values, setValues] = useState({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [problem, setProblem] = useState(false);

  // การรีเฟรชสถานะเราเตอร์ต้องไม่ล้างค่าที่เจ้าของกำลังแก้
  const saved = buildingFloors.map((floor) => counts?.[floor] ?? DEFAULT_ROOMS_PER_FLOOR).join(',');
  useEffect(() => {
    setValues(Object.fromEntries(saved.split(',').map((count, index) => [index + 1, count])));
  }, [saved]);

  async function save(event) {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    setProblem(false);
    try {
      const counts = Object.fromEntries(buildingFloors.map((floor) => [floor, Number(values[floor])]));
      onSaved(await request('network/room-layout', { method: 'PUT', body: JSON.stringify({ counts }) }));
      setMessage('Room layout saved.');
    } catch (error) {
      setProblem(true);
      const [key, rooms] = error.message.split(': ');
      setMessage(t(key) + (rooms ? ' · ' + rooms : ''));
    } finally {
      setSaving(false);
    }
  }

  return (
    <details className="panel room-layout">
      <summary>{t('Edit rooms per floor')}</summary>
      <p>
        {t(
          'Rooms start at 01 on each floor. Reducing the count hides rooms at the end. Existing invoices stay payable.'
        )}
      </p>
      <form onSubmit={save}>
        <fieldset className="room-layout-fields" disabled={saving}>
          {buildingFloors.map((floor) => (
            <label key={floor}>
              {t('Floor ')}
              {floor}
              <input
                type="number"
                min="1"
                max={MAX_ROOMS_PER_FLOOR}
                required
                value={values[floor] ?? ''}
                onChange={(event) => setValues({ ...values, [floor]: event.target.value })}
              />
            </label>
          ))}
        </fieldset>
        <button type="submit" className="solid" disabled={saving}>
          {t('Save room layout')}
        </button>
      </form>
      {message && <p role={problem ? 'alert' : 'status'}>{t(message)}</p>}
    </details>
  );
}
