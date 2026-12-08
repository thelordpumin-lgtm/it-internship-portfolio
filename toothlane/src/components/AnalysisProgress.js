import { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useTheme } from '../theme';

// แสดงเวลาที่ผ่านไปจริง ไม่สร้างเปอร์เซ็นต์หรือเวลาสำเร็จที่ API ไม่ได้ส่งมา
export default function AnalysisProgress() {
  const { theme } = useTheme();
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const started = Date.now();
    const timer = setInterval(() => setSeconds(Math.floor((Date.now() - started) / 1000)), 1000);
    return () => clearInterval(timer);
  }, []);
  const color = theme === 'light' ? '#222222' : '#EEEEEE';
  return <View accessibilityRole="progressbar" accessibilityLabel={`กำลังวิเคราะห์ภาพ รอแล้ว ${seconds} วินาที`} style={{ padding: 20, marginVertical: 12, borderRadius: 18, borderWidth: 1, borderColor: theme === 'light' ? '#BBBBBB' : '#555555', alignItems: 'center', gap: 10 }}>
    <ActivityIndicator size="large" color={color} />
    <Text style={{ color, fontWeight: '700' }}>กำลังส่งภาพและรอ AI วิเคราะห์</Text>
    <Text style={{ color }}>รอแล้ว {seconds} วินาที</Text>
    <Text style={{ color, fontSize: 12, textAlign: 'center', lineHeight: 20 }}>{seconds >= 20 ? 'ใช้เวลานานกว่าปกติ กำลังรอคำตอบจากเซิร์ฟเวอร์' : 'กรุณารอสักครู่ ผลจะแสดงอัตโนมัติเมื่อพร้อม'}</Text>
  </View>;
}
