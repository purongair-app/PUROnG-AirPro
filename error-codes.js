// PUROnG AirPro & Service — ฐานข้อมูลโค้ดเสียครบทั้ง 28 ยี่ห้อ (อัปเดตล่าสุด)
const ERROR_BRANDS = [
  "Daikin",
  "Mitsubishi Electric",
  "Mitsubishi Heavy Duty",
  "Carrier",
  "LG",
  "Samsung",
  "Panasonic",
  "Haier",
  "Gree",
  "TCL",
  "Midea",
  "Hisense",
  "Hitachi",
  "Toshiba",
  "York",
  "Saijo Denki",
  "Fujiaire",
  "Central Air",
  "Aminex",
  "Beko",
  "Sharp",
  "Eminent",
  "Trane",
  "Fujitsu",
  "Sanden",
  "Bosch",
  "Aux",
  "Colt"
];

window.ERROR_CODES_BY_BRAND = {
  "Daikin": [
    {
      "id": "Daikin-0",
      "brand": "Daikin",
      "model": "FTKC / FTVS Inverter",
      "code": "U0",
      "symptom": "ขาดแคลนสารทำความเย็น / แรงดันตกผิดปกติ",
      "fix": "ซ่อมจุดรั่ว แวคคั่ม และเติมน้ำยาตามน้ำหนัก (ตรวจเซ็นเซอร์ท่อ)",
      "check": "ตรวจแรงดันน้ำยาและหาจุดรั่วตามแฟร์นัท/คอยล์",
      "repair": "ซ่อมจุดรั่ว แวคคั่ม และเติมน้ำยาตามน้ำหนัก"
    },
    {
      "id": "Daikin-1",
      "brand": "Daikin",
      "model": "FTKC / FTVS Inverter",
      "code": "U2",
      "symptom": "แรงดันไฟตกหรือไฟกระชาก (Voltage Drop)",
      "fix": "แก้ระบบไฟบ้าน/เบรกเกอร์ ตรวจบอร์ดอินเวอร์เตอร์ (ตรวจสายไฟหลวม)",
      "check": "วัดไฟเมนขณะคอมเพรสเซอร์เดิน",
      "repair": "แก้ระบบไฟบ้าน/เบรกเกอร์ ตรวจบอร์ดอินเวอร์เตอร์"
    },
    {
      "id": "Daikin-2",
      "brand": "Daikin",
      "model": "FTKC / FTVS Inverter",
      "code": "U4",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนล้มเหลว",
      "fix": "ซ่อมสายสัญญาณหรือเปลี่ยนบอร์ด (ตรวจจุดต่อสายกลางทาง)",
      "check": "ตรวจสายเชื่อมต่อ 1-2-3 และฟิวส์บอร์ด",
      "repair": "ซ่อมสายสัญญาณหรือเปลี่ยนบอร์ด"
    },
    {
      "id": "Daikin-3",
      "brand": "Daikin",
      "model": "FTKC / FTVS Inverter",
      "code": "A6",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นติดขัดหรือเสีย",
      "fix": "เปลี่ยนมอเตอร์พัดลมคอยล์เย็น (ล้างฝุ่นเกาะใบพัด)",
      "check": "หมุนใบพัด ตรวจไฟเลี้ยง DC และสัญญาณรอบ",
      "repair": "เปลี่ยนมอเตอร์พัดลมคอยล์เย็น"
    },
    {
      "id": "Daikin-4",
      "brand": "Daikin",
      "model": "FTKC / FTVS Inverter",
      "code": "L5",
      "symptom": "กระแสเกินชั่วขณะ / คอมเพรสเซอร์อินเวอร์เตอร์ล็อก",
      "fix": "ตรวจ IPM และคอมเพรสเซอร์ เปลี่ยนตัวที่เสีย (ตรวจการระบายความร้อน)",
      "check": "วัดค่าขดลวด U-V-W และฉนวนลงกราวด์",
      "repair": "ตรวจ IPM และคอมเพรสเซอร์ เปลี่ยนตัวที่เสีย"
    },
    {
      "id": "Daikin-5",
      "brand": "Daikin",
      "model": "FTKC / FTVS Inverter",
      "code": "H9",
      "symptom": "เซ็นเซอร์อุณหภูมิภายนอก (Outdoor Air) เสีย",
      "fix": "เปลี่ยนเซ็นเซอร์ Outdoor (ตรวจขั้วต่อบอร์ด)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ภายนอก",
      "repair": "เปลี่ยนเซ็นเซอร์ Outdoor"
    },
    {
      "id": "Daikin-6",
      "brand": "Daikin",
      "model": "FTKC / FTVS / SkyAir",
      "code": "A1",
      "symptom": "บอร์ด Indoor PCB ผิดปกติ",
      "fix": "เปลี่ยนบอร์ด Indoor PCB",
      "check": "ตรวจไฟเลี้ยงและรีเซ็ตระบบ เปลี่ยนบอร์ด Indoor หากค้าง",
      "repair": "ตรวจความชื้นและฟิวส์บนบอร์ดคอยล์เย็น"
    },
    {
      "id": "Daikin-7",
      "brand": "Daikin",
      "model": "FTKC / FTVS / SkyAir",
      "code": "A5",
      "symptom": "ป้องกันน้ำแข็งเกาะคอยล์เย็น / ความร้อนสูง (High Temp)",
      "fix": "ล้างแผงคอยล์เย็นและเช็กน้ำยา",
      "check": "ล้างคอยล์เย็น ตรวจฟิลเตอร์ และตรวจระดับน้ำยา",
      "repair": "เช็กพัดลมคอยล์เย็นและเซ็นเซอร์ท่อ"
    },
    {
      "id": "Daikin-8",
      "brand": "Daikin",
      "model": "SkyAir / VRV",
      "code": "E1",
      "symptom": "แผงวงจรควบคุม (PCB) คอยล์ร้อนผิดปกติ",
      "fix": "ซ่อม/เปลี่ยนบอร์ดควบคุมคอยล์ร้อน",
      "check": "ตรวจไฟตกไฟกระชาก ความชื้น และรอยไหม้บนบอร์ด Outdoor",
      "repair": "ตรวจจุดต่อสายไฟและอุปกรณ์ป้องกันบนบอร์ด"
    },
    {
      "id": "Daikin-9",
      "brand": "Daikin",
      "model": "SkyAir / VRV",
      "code": "E3",
      "symptom": "สวิตช์แรงดันสูง (HPS) ทำงาน",
      "fix": "ระบายน้ำยาส่วนเกิน/ล้างคอยล์ร้อน",
      "check": "ล้างคอยล์ร้อน ตรวจพัดลม และตรวจน้ำยาเกิน",
      "repair": "วัดแรงดัน High Side และตรวจสิ่งกีดขวาง"
    },
    {
      "id": "Daikin-10",
      "brand": "Daikin",
      "model": "SkyAir / VRV",
      "code": "E4",
      "symptom": "สวิตช์แรงดันต่ำ (LPS) ทำงาน",
      "fix": "ซ่อมจุดรั่ว แวคคั่มเติมน้ำยา",
      "check": "ตรวจรอยรั่วของน้ำยา วาล์วเปิดไม่สุด และตัวกรอง",
      "repair": "วัดแรงดัน Low Side และตรวจแฟร์นัท"
    },
    {
      "id": "Daikin-11",
      "brand": "Daikin",
      "model": "SkyAir / VRV",
      "code": "E5",
      "symptom": "คอมเพรสเซอร์ Inverter โอเวอร์โหลด / สตาร์ทล้มเหลว",
      "fix": "ตรวจแยกบอร์ดกับคอมเพรสเซอร์",
      "check": "วัดฉนวนคอมเพรสเซอร์ ตรวจ IPM และแรงดันไฟ",
      "repair": "ตรวจกระแสขณะสตาร์ทและสาย U-V-W"
    },
    {
      "id": "Daikin-12",
      "brand": "Daikin",
      "model": "SkyAir / VRV",
      "code": "E7",
      "symptom": "มอเตอร์พัดลมคอยล์ร้อนผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์พัดลม Outdoor",
      "check": "ตรวจใบพัดลม ไฟเลี้ยง DC และขั้วต่อ",
      "repair": "หมุนใบพัดและตรวจสัญญาณรอบพัดลม"
    },
    {
      "id": "Daikin-13",
      "brand": "Daikin",
      "model": "SkyAir / VRV",
      "code": "F3",
      "symptom": "อุณหภูมิท่อ Discharge สูงผิดปกติ",
      "fix": "แก้ไขระบบน้ำยาและตรวจ EEV",
      "check": "ตรวจน้ำยาขาด/อุดตัน และวาล์วขยาย",
      "repair": "วัดอุณหภูมิท่อ Discharge และแรงดัน"
    },
    {
      "id": "Daikin-14",
      "brand": "Daikin",
      "model": "SkyAir / VRV",
      "code": "H3",
      "symptom": "สวิตช์แรงดันสูงผิดปกติ",
      "fix": "เปลี่ยน HPS หรือบอร์ด Outdoor",
      "check": "ตรวจสัญญาณ HPS และสายเชื่อมต่อ",
      "repair": "วัดความต่อเนื่องสวิตช์แรงดันสูง"
    },
    {
      "id": "Daikin-15",
      "brand": "Daikin",
      "model": "SkyAir / VRV",
      "code": "H6",
      "symptom": "เซ็นเซอร์ตรวจจับตำแหน่งคอมเพรสเซอร์ผิดปกติ",
      "fix": "ซ่อม/เปลี่ยนบอร์ด Inverter",
      "check": "ตรวจสายสัญญาณและวงจรขับคอมเพรสเซอร์",
      "repair": "ตรวจบอร์ด Inverter และขั้วต่อ"
    },
    {
      "id": "Daikin-16",
      "brand": "Daikin",
      "model": "SkyAir / VRV",
      "code": "J3",
      "symptom": "เซ็นเซอร์ท่อ Discharge ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ Discharge",
      "check": "วัดค่า R เซ็นเซอร์ Discharge และตรวจปลั๊ก",
      "repair": "เช็กคราบความชื้นและสายขาด"
    },
    {
      "id": "Daikin-17",
      "brand": "Daikin",
      "model": "SkyAir / VRV",
      "code": "J6",
      "symptom": "เซ็นเซอร์คอยล์เย็น (Heat Exchanger) ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์คอยล์เย็น",
      "check": "วัดค่า R เซ็นเซอร์คอยล์เย็น",
      "repair": "ตรวจจุดเสียบบนบอร์ด Indoor"
    },
    {
      "id": "Daikin-18",
      "brand": "Daikin",
      "model": "SkyAir / VRV",
      "code": "L8",
      "symptom": "กระแสคอมเพรสเซอร์เกิน (Thermal / CT)",
      "fix": "แก้สาเหตุโอเวอร์โหลด/เปลี่ยนบอร์ด",
      "check": "ตรวจกระแสรัน การระบายความร้อน และระบบไฟ",
      "repair": "วัดกระแสและตรวจวงจร CT บนบอร์ด"
    },
    {
      "id": "Daikin-19",
      "brand": "Daikin",
      "model": "SkyAir / VRV",
      "code": "P4",
      "symptom": "เซ็นเซอร์ Fin / Heat Sink ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ Fin",
      "check": "วัดค่า R เซ็นเซอร์ระบายความร้อน Inverter",
      "repair": "ตรวจปลั๊กและซิลิโคนระบายความร้อน"
    },
    {
      "id": "Daikin-20",
      "brand": "Daikin",
      "model": "SkyAir / VRV",
      "code": "U5",
      "symptom": "การสื่อสารระหว่างรีโมทและบอร์ด Indoor ขัดข้อง",
      "fix": "เปลี่ยนสายหรือรีโมท/บอร์ด",
      "check": "ตรวจสายรีโมท/สัญญาณรบกวน และรีเซ็ตระบบ",
      "repair": "ตรวจจุดต่อสายและตัวรับสัญญาณ"
    },
    {
      "id": "Daikin-21",
      "brand": "Daikin",
      "model": "SkyAir / VRV",
      "code": "U7",
      "symptom": "การสื่อสารระหว่าง Indoor / Outdoor / BS Unit ผิดปกติ",
      "fix": "แก้ไขระบบสื่อสารตามคู่มือ",
      "check": "ตรวจสายสื่อสารและแอดเดรสระบบ",
      "repair": "ตรวจไฟเลี้ยงและจุดต่อร่วม"
    },
    {
      "id": "Daikin-upd-R32-01",
      "brand": "Daikin",
      "model": "FTKM / FTKC R32 Inverter",
      "code": "U0 (R32)",
      "symptom": "ตรวจพบแรงดันน้ำยาตก / ขาดสารทำความเย็น R32",
      "fix": "ตรวจแฟร์นัท คอยล์เย็น-คอยล์ร้อน แวคคั่มและเติมน้ำยา R32 ตามน้ำหนัก",
      "check": "วัดแรงดันสมดุลและตรวจรอยรั่วด้วยน้ำยาฟองสบู่/เครื่องตรวจรั่ว",
      "repair": "ซ่อมจุดรั่ว แวคคั่มลึก และชั่งน้ำหนักเติม R32"
    },
    {
      "id": "Daikin-upd-R32-02",
      "brand": "Daikin",
      "model": "FTKM / FTKC R32 Inverter",
      "code": "A6 (BLDC)",
      "symptom": "มอเตอร์พัดลมคอยล์เย็น BLDC หมุนสะดุดหรือรอบไม่ขึ้น",
      "fix": "ถอดตรวจฝุ่นเกาะใบพัด ตรวจปลั๊กมอเตอร์และไฟเลี้ยง DC",
      "check": "หมุนใบพัดด้วยมือ วัดไฟเลี้ยงและสัญญาณรอบบนบอร์ด Indoor",
      "repair": "เปลี่ยนมอเตอร์พัดลมคอยล์เย็นหรือบอร์ด Indoor"
    }
  ],
  "Mitsubishi Electric": [
    {
      "id": "Mitsubishi Electric-0",
      "brand": "Mitsubishi Electric",
      "model": "MSZ-KP / MSY-GN (LED)",
      "code": "ไฟกระพริบ 1 ครั้ง (หยุด 2.5 วิ)",
      "symptom": "เซ็นเซอร์อุณหภูมิห้อง (Room Sensor) ขัดข้อง",
      "fix": "เปลี่ยนเซ็นเซอร์อุณหภูมิห้องแท้ (ตรวจสายไฟขาดหรือหลวม)",
      "check": "วัดค่า R เซ็นเซอร์ห้องและตรวจปลั๊กบนบอร์ด Indoor",
      "repair": "เปลี่ยนเซ็นเซอร์อุณหภูมิห้องแท้"
    },
    {
      "id": "Mitsubishi Electric-1",
      "brand": "Mitsubishi Electric",
      "model": "MSZ-KP / MSY-GN (LED)",
      "code": "ไฟกระพริบ 2 ครั้ง",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็น (Pipe Sensor) ขัดข้อง",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อคอยล์เย็น (ตรวจน้ำแข็งเกาะแผง)",
      "check": "วัดค่า R เซ็นเซอร์ท่อคอยล์เย็น",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อคอยล์เย็น"
    },
    {
      "id": "Mitsubishi Electric-2",
      "brand": "Mitsubishi Electric",
      "model": "MSZ-KP / MSY-GN (LED)",
      "code": "ไฟกระพริบ 3 ครั้ง",
      "symptom": "เซ็นเซอร์คอยล์ร้อน / ท่อ Outdoor ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ฝั่ง Outdoor (ตรวจคราบน้ำ/สนิม)",
      "check": "ตรวจสายเซ็นเซอร์คอยล์ร้อนและขั้วต่อ",
      "repair": "เปลี่ยนเซ็นเซอร์ฝั่ง Outdoor"
    },
    {
      "id": "Mitsubishi Electric-3",
      "brand": "Mitsubishi Electric",
      "model": "MSZ-KP / MSY-GN (LED)",
      "code": "ไฟกระพริบ 5 ครั้ง",
      "symptom": "ปั๊มน้ำทิ้งขัดข้อง / ลูกลอยค้าง (รุ่นมีปั๊ม)",
      "fix": "ล้างถาด/ปั๊มน้ำทิ้ง หรือเปลี่ยนลูกลอย (ตรวจระดับท่อน้ำทิ้ง)",
      "check": "ทดสอบระบบระบายน้ำและสวิตช์ลูกลอย",
      "repair": "ล้างถาด/ปั๊มน้ำทิ้ง หรือเปลี่ยนลูกลอย"
    },
    {
      "id": "Mitsubishi Electric-4",
      "brand": "Mitsubishi Electric",
      "model": "MSZ-KP / MSY-GN (LED)",
      "code": "ไฟกระพริบ 6 ครั้ง",
      "symptom": "การสื่อสาร Indoor–Outdoor ผิดปกติ",
      "fix": "ย้ำขั้วต่อและเปลี่ยนสายสัญญาณ (ตรวจบอร์ดสื่อสาร)",
      "check": "ตรวจสาย S1-S2-S3 และแรงดันไฟสื่อสาร",
      "repair": "ย้ำขั้วต่อและเปลี่ยนสายสัญญาณ"
    },
    {
      "id": "Mitsubishi Electric-5",
      "brand": "Mitsubishi Electric",
      "model": "MSZ-KP / MSY-GN (LED)",
      "code": "ไฟกระพริบ 14 ครั้ง",
      "symptom": "บอร์ด Indoor ผิดปกติ (EEPROM / วงจรหลัก)",
      "fix": "เปลี่ยนบอร์ด Indoor (ตรวจไฟกระชาก)",
      "check": "รีเซ็ตไฟเมน ตรวจภาคจ่ายไฟบอร์ด",
      "repair": "เปลี่ยนบอร์ด Indoor"
    },
    {
      "id": "Mitsubishi Electric-6",
      "brand": "Mitsubishi Electric",
      "model": "Mr. Slim / Wired",
      "code": "E0",
      "symptom": "รับ-ส่งสัญญาณรีโมทกับบอร์ด Indoor ขัดข้อง",
      "fix": "เปลี่ยนรีโมทหรือบอร์ด Indoor",
      "check": "ตรวจสายส่งสัญญาณและทดลองรีโมทสำรอง",
      "repair": "ตรวจจุดต่อ CN และสัญญาณรบกวน"
    },
    {
      "id": "Mitsubishi Electric-7",
      "brand": "Mitsubishi Electric",
      "model": "Mr. Slim / Wired",
      "code": "E3 / E4 / E5",
      "symptom": "การส่งสัญญาณรีโมทและบอร์ด Indoor ผิดปกติ",
      "fix": "ซ่อมสายสัญญาณ/บอร์ด",
      "check": "ตรวจสายสัญญาณรบกวนและรีเซ็ตไฟเมน",
      "repair": "ตรวจจุดต่อสายและบอร์ดสื่อสาร"
    },
    {
      "id": "Mitsubishi Electric-8",
      "brand": "Mitsubishi Electric",
      "model": "Mr. Slim / Wired",
      "code": "E6 / E7 / E8 / E9",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ย้ำขั้วต่อ/เปลี่ยนสายสัญญาณ",
      "check": "ตรวจสายเชื่อมต่อ 3 เส้นและขั้วต่อหลวม",
      "repair": "วัดไฟ DC สื่อสารและฟิวส์บอร์ด"
    },
    {
      "id": "Mitsubishi Electric-9",
      "brand": "Mitsubishi Electric",
      "model": "Mr. Slim / Wired",
      "code": "EA / Eb",
      "symptom": "ต่อสาย Indoor–Outdoor ผิด หรือจำนวนเครื่องเกิน",
      "fix": "เดินสายใหม่ให้ถูกต้อง",
      "check": "ตรวจลำดับสายไฟและจำนวนเครื่องต่อระบบ",
      "repair": "ตรวจจุดต่อ S1-S2-S3"
    },
    {
      "id": "Mitsubishi Electric-10",
      "brand": "Mitsubishi Electric",
      "model": "Mr. Slim / Wired",
      "code": "EC",
      "symptom": "Startup Time Over / เริ่มระบบเกินเวลา",
      "fix": "ตรวจสอบระบบตามคู่มือรุ่น",
      "check": "รีเซ็ตไฟเมน ตรวจแรงดันและวาล์ว",
      "repair": "ตรวจการทำงานคอยล์ร้อนและเซ็นเซอร์"
    },
    {
      "id": "Mitsubishi Electric-11",
      "brand": "Mitsubishi Electric",
      "model": "Mr. Slim / Wired",
      "code": "Ed",
      "symptom": "Serial Communication Error (Outdoor)",
      "fix": "ซ่อม/เปลี่ยนบอร์ด Outdoor",
      "check": "ตรวจสาย CN4 และขั้วต่อบอร์ด Outdoor",
      "repair": "ตรวจคราบความชื้นและสายหลวม"
    },
    {
      "id": "Mitsubishi Electric-12",
      "brand": "Mitsubishi Electric",
      "model": "Mr. Slim / Wired",
      "code": "P1",
      "symptom": "เซ็นเซอร์อุณหภูมิลมกลับ (RT1) ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ RT1",
      "check": "วัดค่า R เทียบตารางอุณหภูมิ",
      "repair": "ตรวจปลั๊กเซ็นเซอร์บนบอร์ด"
    },
    {
      "id": "Mitsubishi Electric-13",
      "brand": "Mitsubishi Electric",
      "model": "Mr. Slim / Wired",
      "code": "P2",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็น (RT2) ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ RT2",
      "check": "วัดค่า R เทียบตารางอุณหภูมิ",
      "repair": "ตรวจตำแหน่งแนบท่อ"
    },
    {
      "id": "Mitsubishi Electric-14",
      "brand": "Mitsubishi Electric",
      "model": "Mr. Slim / Wired",
      "code": "P4",
      "symptom": "เซ็นเซอร์น้ำทิ้ง (Drain Sensor) ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์น้ำทิ้ง",
      "check": "วัดค่า R และตรวจขั้วต่อ",
      "repair": "ตรวจถาดน้ำทิ้งและสายไฟ"
    },
    {
      "id": "Mitsubishi Electric-15",
      "brand": "Mitsubishi Electric",
      "model": "Mr. Slim / Wired",
      "code": "P5",
      "symptom": "ปั๊มน้ำทิ้งขัดข้อง / ลูกลอยทำงาน",
      "fix": "เปลี่ยนปั๊มน้ำทิ้งหรือบอร์ด",
      "check": "ล้างปั๊มน้ำทิ้ง ตรวจระดับน้ำและฮีตเตอร์",
      "repair": "วัดความต้านทานเซ็นเซอร์น้ำทิ้ง"
    },
    {
      "id": "Mitsubishi Electric-16",
      "brand": "Mitsubishi Electric",
      "model": "Mr. Slim / Wired",
      "code": "P6",
      "symptom": "ป้องกันน้ำแข็งเกาะคอยล์เย็น (Freeze/Overheat)",
      "fix": "ล้างแอร์และเช็กน้ำยา",
      "check": "ล้างฟิลเตอร์/คอยล์เย็น ตรวจพัดลมและน้ำยา",
      "repair": "วัดแรงดันและตรวจการไหลของลม"
    },
    {
      "id": "Mitsubishi Electric-17",
      "brand": "Mitsubishi Electric",
      "model": "Mr. Slim / Wired",
      "code": "P8",
      "symptom": "อุณหภูมิท่อ/ระบบคอยล์ร้อนผิดปกติ",
      "fix": "แก้ไขจุดต่อ/เปลี่ยนเซ็นเซอร์",
      "check": "ตรวจวาล์วปิด-เปิด สายไฟ และเซ็นเซอร์",
      "repair": "ตรวจการต่อท่อร่วมในระบบ Multi"
    },
    {
      "id": "Mitsubishi Electric-18",
      "brand": "Mitsubishi Electric",
      "model": "Mr. Slim / Wired",
      "code": "U2",
      "symptom": "เซ็นเซอร์เปลือกคอมเพรสเซอร์ (TH32) / ความร้อนสูง",
      "fix": "แก้ไขระบบน้ำยา/เปลี่ยนเซ็นเซอร์",
      "check": "ตรวจน้ำยาและการระบายความร้อน Outdoor",
      "repair": "วัดค่า R เซ็นเซอร์และกระแส"
    },
    {
      "id": "ME-upd-01",
      "brand": "Mitsubishi Electric",
      "model": "MSZ-KP / MSY-GR Inverter",
      "code": "LED 1 ครั้ง (ห้อง)",
      "symptom": "เซ็นเซอร์อุณหภูมิห้อง (RT12) ขาด/ช็อต หรือค่าเพี้ยน",
      "fix": "ตรวจปลั๊ก CN บนบอร์ด Indoor และวัดค่าความต้านทานเทียบตาราง",
      "check": "ตรวจสายขาดจากหนูกัดและคราบความชื้นที่ขั้วต่อ",
      "repair": "เปลี่ยนเซ็นเซอร์อุณหภูมิห้องแท้"
    },
    {
      "id": "ME-upd-02",
      "brand": "Mitsubishi Electric",
      "model": "MSZ-KP / MSY-GR Inverter",
      "code": "LED 6 ครั้ง (สื่อสาร)",
      "symptom": "การสื่อสารระหว่าง Indoor–Outdoor ขาดหาย",
      "fix": "ย้ำขั้วต่อ S1-S2-S3 ตรวจสายไฟกลางทางและฟิวส์บอร์ด",
      "check": "วัดแรงดันไฟสื่อสารและตรวจรอยไหม้บนบอร์ด",
      "repair": "เปลี่ยนสายสัญญาณหรือซ่อมบอร์ดสื่อสาร"
    }
  ],
  "Mitsubishi Heavy Duty": [
    {
      "id": "Mitsubishi Heavy Duty-0",
      "brand": "Mitsubishi Heavy Duty",
      "model": "SRH19,25XX",
      "code": "Timer ค้าง / RUN กระพริบ 1 ครั้ง",
      "symptom": "เซ็นเซอร์วัดอุณหภูมิที่คอยล์เย็น (กระเปาะแนบคอยล์) ผิดปกติ",
      "fix": "ถอดแผงหน้ากาก ตรวจจุดเสียบสายและเปลี่ยนเซ็นเซอร์ท่อ (ตรวจสายไฟหนูกัดและคราบความชื้นบนบอร์ด)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อคอยล์เย็นและตรวจขั้วต่อ",
      "repair": "ถอดแผงหน้ากาก ตรวจจุดเสียบสายและเปลี่ยนเซ็นเซอร์ท่อ"
    },
    {
      "id": "Mitsubishi Heavy Duty-1",
      "brand": "Mitsubishi Heavy Duty",
      "model": "SRH19,25XX",
      "code": "Timer ค้าง / RUN กระพริบ 2 ครั้ง",
      "symptom": "เซ็นเซอร์วัดอุณหภูมิลมกลับ (เซ็นเซอร์หัวไม้ขีด) ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ลมกลับและทดสอบการทำงาน (ตรวจตำแหน่งคลิปยึดเซ็นเซอร์ไม่ให้หลุด)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ลมกลับเทียบตารางรุ่น",
      "repair": "เปลี่ยนเซ็นเซอร์ลมกลับและทดสอบการทำงาน"
    },
    {
      "id": "Mitsubishi Heavy Duty-2",
      "brand": "Mitsubishi Heavy Duty",
      "model": "SRH19,25XX",
      "code": "Timer ค้าง / RUN กระพริบ 6 ครั้ง",
      "symptom": "มอเตอร์พัดลมคอยล์เย็น หรือแผงวงจรคอยล์เย็นเสีย",
      "fix": "ถอดเช็กมอเตอร์พัดลม/บอร์ด เปลี่ยนตัวที่เสีย (ตรวจลูกปืนและฝุ่นสะสมบนกรงกระรอก)",
      "check": "หมุนใบพัดด้วยมือ ตรวจสัญญาณ FG และไฟเลี้ยงมอเตอร์",
      "repair": "ถอดเช็กมอเตอร์พัดลม/บอร์ด เปลี่ยนตัวที่เสีย"
    },
    {
      "id": "Mitsubishi Heavy Duty-3",
      "brand": "Mitsubishi Heavy Duty",
      "model": "SRH19,25XX",
      "code": "Timer กระพริบ 2 / RUN ค้าง",
      "symptom": "น้ำยาน้อย, เซ็นเซอร์ดิสชาร์จเสีย หรือเซอร์วิสวาล์วเปิดไม่สุด",
      "fix": "เปิดเซอร์วิสวาล์วให้สุด ตรวจรอยรั่ว แวคคั่มเติมน้ำยา (ตรวจค่าเซ็นเซอร์ท่อ Discharge)",
      "check": "เช็กแรงดันระบบ ตรวจวาล์วทางดูด-ทางจ่าย และเซ็นเซอร์",
      "repair": "เปิดเซอร์วิสวาล์วให้สุด ตรวจรอยรั่ว แวคคั่มเติมน้ำยา"
    },
    {
      "id": "Mitsubishi Heavy Duty-4",
      "brand": "Mitsubishi Heavy Duty",
      "model": "SRH19,25XX",
      "code": "Timer กระพริบ 6 / RUN ค้าง",
      "symptom": "แผง Supply เสีย, สายสัญญาณเสีย หรือแผงวงจรเสีย",
      "fix": "ย้ำขั้วต่อ เปลี่ยนสายสัญญาณ หรือซ่อม/เปลี่ยนบอร์ด (ตรวจจุดต่อสายกลางทางและคราบออกไซด์)",
      "check": "วัดไฟ AC/DC ขั้วต่อระหว่าง Indoor-Outdoor และฟิวส์",
      "repair": "ย้ำขั้วต่อ เปลี่ยนสายสัญญาณ หรือซ่อม/เปลี่ยนบอร์ด"
    },
    {
      "id": "Mitsubishi Heavy Duty-5",
      "brand": "Mitsubishi Heavy Duty",
      "model": "SRH19,25XX",
      "code": "Timer กระพริบ 1 / RUN กระพริบตลอด",
      "symptom": "เซ็นเซอร์วัดอุณหภูมิ Outdoor เสีย (LED Outdoor ไม่สว่าง)",
      "fix": "เปลี่ยนเซ็นเซอร์ Outdoor และทดสอบรัน (ตรวจสายไฟภายนอกโดนแดดกรอบหรือขาด)",
      "check": "วัดค่า R เซ็นเซอร์ภายนอกและตรวจปลั๊กเสียบบอร์ด",
      "repair": "เปลี่ยนเซ็นเซอร์ Outdoor และทดสอบรัน"
    },
    {
      "id": "Mitsubishi Heavy Duty-6",
      "brand": "Mitsubishi Heavy Duty",
      "model": "SRH19,25XX",
      "code": "Timer กระพริบ 2 / RUN กระพริบตลอด",
      "symptom": "เซ็นเซอร์วัดอุณหภูมิที่แผงคอนเดนเซอร์เสีย (LED Outdoor ไม่สว่าง)",
      "fix": "เปลี่ยนเซ็นเซอร์แผงคอยล์ร้อน (ตรวจคราบน้ำ/สนิมที่ขั้วต่อ)",
      "check": "วัดค่า R เซ็นเซอร์คอยล์ร้อนและขั้วต่อ",
      "repair": "เปลี่ยนเซ็นเซอร์แผงคอยล์ร้อน"
    },
    {
      "id": "Mitsubishi Heavy Duty-7",
      "brand": "Mitsubishi Heavy Duty",
      "model": "SRH19,25XX",
      "code": "Timer กระพริบ 4 / RUN กระพริบตลอด",
      "symptom": "เซ็นเซอร์ที่ท่อดิสชาร์จเสีย (LED Outdoor ไม่สว่าง)",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อดิสชาร์จ (ตรวจความร้อนสะสมที่ท่อคอมเพรสเซอร์)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ Discharge",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อดิสชาร์จ"
    },
    {
      "id": "Mitsubishi Heavy Duty-8",
      "brand": "Mitsubishi Heavy Duty",
      "model": "SRK25/35GZ-L1, SRK13/22ZEV-S",
      "code": "Timer กระพริบ 1 / RUN ค้าง (LED Out = Timer)",
      "symptom": "Power TR / ภาคจ่ายไฟอินเวอร์เตอร์ผิดปกติ",
      "fix": "ซ่อมหรือเปลี่ยนบอร์ดภาคจ่ายไฟ / Power TR (ตรวจระบบไฟบ้านและเบรกเกอร์ก่อนจ่ายไฟ)",
      "check": "ตรวจไฟเลี้ยงภาคจ่ายไฟและรอยไหม้บนบอร์ดคอยล์ร้อน",
      "repair": "ซ่อมหรือเปลี่ยนบอร์ดภาคจ่ายไฟ / Power TR"
    },
    {
      "id": "Mitsubishi Heavy Duty-9",
      "brand": "Mitsubishi Heavy Duty",
      "model": "SRK25/35GZ-L1, SRK13/22ZEV-S",
      "code": "Timer กระพริบ 2 / RUN ค้าง (LED Out = Timer)",
      "symptom": "รันแคป, น้ำยาน้อย, แคปทิ้ว/สแตรนเนอร์ตัน หรือ EEV ปิด",
      "fix": "ล้าง/เปลี่ยนกรองสแตรนเนอร์ ตรวจ EEV แวคคั่มเติมน้ำยา (ตรวจรอยรั่วตามจุดแฟร์นัท)",
      "check": "วัดแรงดันและตรวจการไหลของสารทำความเย็น",
      "repair": "ล้าง/เปลี่ยนกรองสแตรนเนอร์ ตรวจ EEV แวคคั่มเติมน้ำยา"
    },
    {
      "id": "Mitsubishi Heavy Duty-10",
      "brand": "Mitsubishi Heavy Duty",
      "model": "SRK25/35GZ-L1, SRK13/22ZEV-S",
      "code": "Timer กระพริบ 3 / RUN ค้าง (LED Out = Timer)",
      "symptom": "แผงวงจร Outdoor เสีย",
      "fix": "เปลี่ยนบอร์ด Outdoor ตามรหัสรุ่น (ตรวจความชื้นและน้ำเข้ากล่องคอนโทรล)",
      "check": "ตรวจไฟ DC Bus และสัญญาณควบคุมบนบอร์ดคอยล์ร้อน",
      "repair": "เปลี่ยนบอร์ด Outdoor ตามรหัสรุ่น"
    },
    {
      "id": "Mitsubishi Heavy Duty-11",
      "brand": "Mitsubishi Heavy Duty",
      "model": "SRK25/35GZ-L1, SRK13/22ZEV-S",
      "code": "Timer กระพริบ 5 / RUN ค้าง (LED Out = Timer)",
      "symptom": "แผงวงจร OUT เสีย / วงจรป้องกันทำงาน",
      "fix": "เปลี่ยนบอร์ดคอยล์ร้อนและทดสอบใหม่ (ตรวจการระบายความร้อนของคอยล์ร้อน)",
      "check": "ตรวจขั้วต่อเซ็นเซอร์และกระแสโหลดคอยล์ร้อน",
      "repair": "เปลี่ยนบอร์ดคอยล์ร้อนและทดสอบใหม่"
    },
    {
      "id": "Mitsubishi Heavy Duty-12",
      "brand": "Mitsubishi Heavy Duty",
      "model": "SRK25/35GZ-L1, SRK13/22ZEV-S",
      "code": "Timer กระพริบ 6 / RUN ค้าง (LED Out = Timer)",
      "symptom": "ไฟไม่เข้า, สื่อสารระหว่างเครื่องขัดข้อง หรือบอร์ด In/Out เสีย",
      "fix": "ซ่อมสายสัญญาณ ย้ำหางปลา หรือเปลี่ยนบอร์ดที่เสีย (ตรวจจุดต่อสายกลางทาง)",
      "check": "ตรวจสายสัญญาณ S1-S2-S3 และไฟเลี้ยงคอยล์ร้อน",
      "repair": "ซ่อมสายสัญญาณ ย้ำหางปลา หรือเปลี่ยนบอร์ดที่เสีย"
    },
    {
      "id": "Mitsubishi Heavy Duty-13",
      "brand": "Mitsubishi Heavy Duty",
      "model": "SRK25/35GZ-L1, SRK13/22ZEV-S",
      "code": "Timer กระพริบ 7 / RUN กระพริบ 7 (LED Out = 7)",
      "symptom": "คอมเพรสเซอร์เสีย (ไฟเขียวกระพริบ = อยู่ฝั่งแฟนคอยล์)",
      "fix": "เปลี่ยนคอมเพรสเซอร์และฟลัช/แวคคั่มระบบ (หมายเหตุ: รุ่นคอยล์ตัว V แนะนำคุยถอดล้างให้ถี่ขึ้น)",
      "check": "วัดความต้านทานขดลวดและฉนวนลงกราวด์คอมเพรสเซอร์",
      "repair": "เปลี่ยนคอมเพรสเซอร์และฟลัช/แวคคั่มระบบ"
    },
    {
      "id": "Mitsubishi Heavy Duty-14",
      "brand": "Mitsubishi Heavy Duty",
      "model": "SRK25/35GZ-L1, SRK13/22ZEV-S",
      "code": "Timer กระพริบ 2 / RUN กระพริบ 2 (LED Out = 2)",
      "symptom": "คอมเพรสเซอร์เสีย หรือแผงวงจร OUT เสีย",
      "fix": "ตรวจแยกบอร์ดกับคอมเพรสเซอร์ เปลี่ยนตัวที่เสีย (ตรวจแรงดันไฟตกขณะคอมเพรสเซอร์เริ่มเดิน)",
      "check": "ตรวจกระแสสตาร์ทและสัญญาณขับคอมเพรสเซอร์บนบอร์ด",
      "repair": "ตรวจแยกบอร์ดกับคอมเพรสเซอร์ เปลี่ยนตัวที่เสีย"
    },
    {
      "id": "MHD-upd-01",
      "brand": "Mitsubishi Heavy Duty",
      "model": "SRK-ZSX / ZSP Inverter",
      "code": "LED Out 3 / E39",
      "symptom": "อุณหภูมิท่อ Discharge สูงเกินเกณฑ์",
      "fix": "ตรวจการระบายความร้อนคอยล์ร้อน ปริมาณน้ำยา และเซ็นเซอร์ท่อ",
      "check": "วัดแรงดัน High Side และอุณหภูมิท่อ Discharge",
      "repair": "ล้างแผง/แก้จุดรั่ว/เปลี่ยนเซ็นเซอร์ Discharge"
    }
  ],
  "Carrier": [
    {
      "id": "Carrier-0",
      "brand": "Carrier",
      "model": "XPower / Inverter",
      "code": "EC 01 / E1",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจขั้วต่อ)",
      "check": "วัดค่า R เซ็นเซอร์ห้อง",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Carrier-1",
      "brand": "Carrier",
      "model": "XPower / Inverter",
      "code": "EC 07 / E7",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจสิ่งกีดขวาง)",
      "check": "ตรวจแรงดันและรอบหมุนพัดลม",
      "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"
    },
    {
      "id": "Carrier-2",
      "brand": "Carrier",
      "model": "XPower / Inverter",
      "code": "EC 53 / P0",
      "symptom": "อุณหภูมิโมดูล IPM / คอยล์ร้อนสูงเกิน",
      "fix": "ทาซิลิโคนระบายความร้อนใหม่ ล้างแผง (ตรวจกระแสคอมเพรสเซอร์)",
      "check": "ล้างคอยล์ร้อน ตรวจพัดลม Outdoor และซิลิโคน IPM",
      "repair": "ทาซิลิโคนระบายความร้อนใหม่ ล้างแผง"
    },
    {
      "id": "Carrier-3",
      "brand": "Carrier",
      "model": "XPower / Inverter",
      "code": "EC 57",
      "symptom": "กระแสคอมเพรสเซอร์สูงผิดปกติ",
      "fix": "ตรวจระบบน้ำยาและบอร์ดอินเวอร์เตอร์ (ตรวจไฟบ้าน)",
      "check": "วัดกระแสและแรงดันน้ำยา",
      "repair": "ตรวจระบบน้ำยาและบอร์ดอินเวอร์เตอร์"
    },
    {
      "id": "Carrier-4",
      "brand": "Carrier",
      "model": "XPower / Duct / Cassette",
      "code": "E0",
      "symptom": "EEPROM บอร์ด Indoor ผิดปกติ",
      "fix": "เปลี่ยนบอร์ด Indoor",
      "check": "รีเซ็ตไฟเมนและตรวจบอร์ด Indoor",
      "repair": "ตรวจไฟเลี้ยงและรอยชื้น"
    },
    {
      "id": "Carrier-5",
      "brand": "Carrier",
      "model": "XPower / Duct / Cassette",
      "code": "E1",
      "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง",
      "fix": "ซ่อมสาย/เปลี่ยนบอร์ด",
      "check": "ตรวจสายสัญญาณและจุดต่อขั้ว",
      "repair": "วัดไฟสื่อสาร"
    },
    {
      "id": "Carrier-6",
      "brand": "Carrier",
      "model": "XPower / Duct / Cassette",
      "code": "E3",
      "symptom": "รอบพัดลมคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์/บอร์ด",
      "check": "ตรวจใบพัด มอเตอร์ และบอร์ด",
      "repair": "วัดไฟเลี้ยงพัดลม"
    },
    {
      "id": "Carrier-7",
      "brand": "Carrier",
      "model": "XPower / Duct / Cassette",
      "code": "E4 / E5",
      "symptom": "เซ็นเซอร์ห้อง (T1) / เซ็นเซอร์ท่อ (T2) ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ที่เสีย",
      "check": "วัดค่า R เซ็นเซอร์ T1/T2",
      "repair": "ตรวจปลั๊กบนบอร์ด"
    },
    {
      "id": "Carrier-8",
      "brand": "Carrier",
      "model": "XPower / Duct / Cassette",
      "code": "EC",
      "symptom": "ตรวจพบน้ำยารั่ว (Refrigerant Leakage)",
      "fix": "ซ่อมรั่วและเติมน้ำยา",
      "check": "ตรวจรอยรั่วตามแฟร์นัทและคอยล์",
      "repair": "ทดสอบแรงดัน/แวคคั่ม"
    },
    {
      "id": "Carrier-9",
      "brand": "Carrier",
      "model": "XPower / Duct / Cassette",
      "code": "F1 / F2 / F3",
      "symptom": "เซ็นเซอร์ Outdoor Ambient / Coil / Discharge ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ที่เสีย",
      "check": "วัดค่า R เซ็นเซอร์ T4/T3/T5",
      "repair": "ตรวจขั้วต่อ Outdoor"
    },
    {
      "id": "Carrier-10",
      "brand": "Carrier",
      "model": "XPower / Duct / Cassette",
      "code": "F4 / F5",
      "symptom": "EEPROM Outdoor / พัดลม Outdoor ผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์/บอร์ด",
      "check": "ตรวจบอร์ดและมอเตอร์พัดลม Outdoor",
      "repair": "วัดไฟเลี้ยงและรอบพัดลม"
    },
    {
      "id": "Carrier-11",
      "brand": "Carrier",
      "model": "XPower / Duct / Cassette",
      "code": "P0 / P1 / P2",
      "symptom": "IPM Fault / แรงดันไฟผิดปกติ / คอมเพรสเซอร์ร้อนจัด",
      "fix": "แก้ไขระบบไฟ/ระบายความร้อน",
      "check": "ตรวจไฟบ้าน ล้างคอยล์ร้อน และซิลิโคน IPM",
      "repair": "วัดกระแสและฉนวนคอมเพรสเซอร์"
    },
    {
      "id": "Carrier-12",
      "brand": "Carrier",
      "model": "XPower / Duct / Cassette",
      "code": "P4",
      "symptom": "Inverter Compressor Drive Error",
      "fix": "ซ่อม/เปลี่ยนบอร์ด Inverter",
      "check": "ตรวจสาย U-V-W และบอร์ด Inverter",
      "repair": "วัดค่าขดลวดคอมเพรสเซอร์"
    },
    {
      "id": "Carrier-upd-01",
      "brand": "Carrier",
      "model": "XPower Gold / Color Inverter",
      "code": "EC 52",
      "symptom": "อุณหภูมิท่อ Discharge สูงหรือระบายความร้อนไม่ทัน",
      "fix": "ล้างคอยล์ร้อน ตรวจพัดลม Outdoor และตรวจปริมาณน้ำยา",
      "check": "วัดกระแสคอมเพรสเซอร์และแรงดันระบบ",
      "repair": "แก้ไขการระบายความร้อน/ปรับน้ำยาตามสเปก"
    }
  ],
  "LG": [
    {
      "id": "LG-0",
      "brand": "LG",
      "model": "Dual Inverter",
      "code": "CH 01",
      "symptom": "เซ็นเซอร์อุณหภูมิลมกลับ (Indoor Air) ขัดข้อง",
      "fix": "เปลี่ยนเซ็นเซอร์ลมกลับ (ตรวจปลั๊กบอร์ด)",
      "check": "วัดค่า R เซ็นเซอร์ห้อง",
      "repair": "เปลี่ยนเซ็นเซอร์ลมกลับ"
    },
    {
      "id": "LG-1",
      "brand": "LG",
      "model": "Dual Inverter",
      "code": "CH 05",
      "symptom": "การสื่อสาร Indoor–Outdoor ขาดหาย",
      "fix": "ย้ำสายหรือเปลี่ยนบอร์ด (ตรวจไฟเลี้ยง)",
      "check": "ตรวจสายเชื่อมต่อและขั้วต่อ",
      "repair": "ย้ำสายหรือเปลี่ยนบอร์ด"
    },
    {
      "id": "LG-2",
      "brand": "LG",
      "model": "Dual Inverter",
      "code": "CH 06",
      "symptom": "เซ็นเซอร์ท่อจ่ายคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อ (ตรวจน้ำแข็งเกาะ)",
      "check": "วัดค่า R เซ็นเซอร์ท่อ",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อ"
    },
    {
      "id": "LG-3",
      "brand": "LG",
      "model": "Dual Inverter",
      "code": "CH 21 / CH 32",
      "symptom": "กระแส DC Peak สูง / Discharge ร้อนจัด",
      "fix": "แก้ไขระบบน้ำยา/บอร์ดอินเวอร์เตอร์ (ตรวจคอยล์ร้อน)",
      "check": "ตรวจน้ำยา การอุดตัน และ IPM",
      "repair": "แก้ไขระบบน้ำยา/บอร์ดอินเวอร์เตอร์"
    },
    {
      "id": "LG-4",
      "brand": "LG",
      "model": "Dual Inverter / Commercial",
      "code": "CH 02",
      "symptom": "เซ็นเซอร์ท่อขาเข้าคอยล์เย็น (In Pipe) ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ In Pipe",
      "check": "วัดค่า R เซ็นเซอร์ท่อขาเข้า",
      "repair": "ตรวจปลั๊กบนบอร์ด Indoor"
    },
    {
      "id": "LG-5",
      "brand": "LG",
      "model": "Dual Inverter / Commercial",
      "code": "CH 03",
      "symptom": "การสื่อสารระหว่างรีโมทและบอร์ด Indoor ขัดข้อง",
      "fix": "ซ่อมสาย/เปลี่ยนรีโมท",
      "check": "ตรวจสายรีโมทและขั้วต่อ",
      "repair": "ตรวจสัญญาณรบกวน"
    },
    {
      "id": "LG-6",
      "brand": "LG",
      "model": "Dual Inverter / Commercial",
      "code": "CH 04",
      "symptom": "ระบบระบายน้ำทิ้งขัดข้อง / ถาดน้ำเต็ม",
      "fix": "ล้างระบบน้ำทิ้ง/เปลี่ยนปั๊ม",
      "check": "ล้างท่อน้ำทิ้งและตรวจปั๊มน้ำทิ้ง",
      "repair": "ทดสอบสวิตช์ลูกลอย"
    },
    {
      "id": "LG-7",
      "brand": "LG",
      "model": "Dual Inverter / Commercial",
      "code": "CH 07",
      "symptom": "โหมดการทำงานของเครื่องในกลุ่มไม่ตรงกัน",
      "fix": "ปรับโหมดให้สอดคล้องกัน",
      "check": "ตั้งโหมด Cooling / Heat ให้ตรงกันทั้งระบบ",
      "repair": "ตรวจการตั้งค่า Multi/VRF"
    },
    {
      "id": "LG-8",
      "brand": "LG",
      "model": "Dual Inverter / Commercial",
      "code": "CH 10",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นไม่มีสัญญาณรอบ (BLDC)",
      "fix": "เปลี่ยนมอเตอร์พัดลมหรือบอร์ด",
      "check": "ตรวจใบพัด ไฟเลี้ยง และฮอลล์เซ็นเซอร์",
      "repair": "หมุนใบพัดและตรวจบอร์ด Indoor"
    },
    {
      "id": "LG-9",
      "brand": "LG",
      "model": "Dual Inverter / Commercial",
      "code": "CH 12",
      "symptom": "เซ็นเซอร์ท่อขาออกคอยล์เย็น (Out Pipe) ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ Out Pipe",
      "check": "วัดค่า R เซ็นเซอร์ท่อขาออก",
      "repair": "ตรวจปลั๊กและฉนวน"
    },
    {
      "id": "LG-10",
      "brand": "LG",
      "model": "Dual Inverter / Commercial",
      "code": "CH 23",
      "symptom": "แรงดันไฟ DC Link สูงหรือต่ำผิดปกติ",
      "fix": "แก้ระบบไฟ/ตรวจบอร์ด Outdoor",
      "check": "วัดไฟ AC เข้าและวงจรภาคจ่ายไฟ",
      "repair": "ตรวจเบรกเกอร์และสายหลวม"
    },
    {
      "id": "LG-11",
      "brand": "LG",
      "model": "Dual Inverter / Commercial",
      "code": "CH 26",
      "symptom": "ตำแหน่งมอเตอร์คอมเพรสเซอร์ผิดปกติ",
      "fix": "ตรวจแยกบอร์ด/คอมเพรสเซอร์",
      "check": "ตรวจสาย U-V-W และบอร์ดขับ",
      "repair": "วัดฉนวนคอมเพรสเซอร์"
    },
    {
      "id": "LG-12",
      "brand": "LG",
      "model": "Dual Inverter / Commercial",
      "code": "CH 29",
      "symptom": "กระแสคอมเพรสเซอร์ Inverter เกินพิกัด",
      "fix": "แก้ไขระบบน้ำยา/เปลี่ยนบอร์ด",
      "check": "ล้างคอยล์ร้อน ตรวจน้ำยาและ IPM",
      "repair": "วัดกระแสขณะรัน"
    },
    {
      "id": "LG-13",
      "brand": "LG",
      "model": "Dual Inverter / Commercial",
      "code": "CH 41 / CH 44 / CH 45",
      "symptom": "เซ็นเซอร์ Discharge / Condenser / Suction ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ที่เสีย",
      "check": "วัดค่า R เซ็นเซอร์ฝั่ง Outdoor",
      "repair": "ตรวจขั้วต่อและคราบน้ำ"
    },
    {
      "id": "LG-14",
      "brand": "LG",
      "model": "Dual Inverter / Commercial",
      "code": "CH 46 / CH 47 / CH 48",
      "symptom": "เซ็นเซอร์ Outdoor Air / Inverter Fin ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ Outdoor",
      "check": "วัดค่า R เซ็นเซอร์คอยล์ร้อน",
      "repair": "ตรวจซิลิโคนระบายความร้อน"
    },
    {
      "id": "LG-upd-01",
      "brand": "LG",
      "model": "Dual Inverter Voice / UV Nano",
      "code": "CH 38",
      "symptom": "ระดับน้ำยาทำความเย็นต่ำกว่าเกณฑ์ (Low Refrigerant)",
      "fix": "ตรวจรอยรั่วตามจุดแฟร์และคอยล์ แวคคั่มเติมน้ำยาใหม่",
      "check": "วัดแรงดันขณะรันและตรวจคราบน้ำมันตามจุดต่อ",
      "repair": "ซ่อมจุดรั่วและเติมน้ำยาตามน้ำหนัก"
    }
  ],
  "Samsung": [
    {
      "id": "Samsung-0",
      "brand": "Samsung",
      "model": "WindFree / Inverter",
      "code": "E1 21",
      "symptom": "เซ็นเซอร์อุณหภูมิห้อง Indoor ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจขั้วต่อ)",
      "check": "วัดค่า R เซ็นเซอร์ห้อง",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Samsung-1",
      "brand": "Samsung",
      "model": "WindFree / Inverter",
      "code": "E1 54",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์พัดลม Indoor (ตรวจฝุ่น/ใบพัด)",
      "check": "ตรวจรอบพัดลมและไฟเลี้ยง",
      "repair": "เปลี่ยนมอเตอร์พัดลม Indoor"
    },
    {
      "id": "Samsung-2",
      "brand": "Samsung",
      "model": "WindFree / Inverter",
      "code": "E4 61",
      "symptom": "พัดลมคอยล์ร้อนทำงานผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์พัดลม Outdoor (ตรวจบอร์ด)",
      "check": "ตรวจมอเตอร์/ใบพัด Outdoor",
      "repair": "เปลี่ยนมอเตอร์พัดลม Outdoor"
    },
    {
      "id": "Samsung-3",
      "brand": "Samsung",
      "model": "WindFree / Inverter",
      "code": "E4 64",
      "symptom": "กระแส IPM / คอมเพรสเซอร์เกินพิกัด",
      "fix": "ตรวจ IPM และแก้ไขระบบน้ำยา (ตรวจไฟบ้าน)",
      "check": "วัดฉนวนคอมเพรสเซอร์และแรงดันระบบ",
      "repair": "ตรวจ IPM และแก้ไขระบบน้ำยา"
    },
    {
      "id": "Samsung-4",
      "brand": "Samsung",
      "model": "WindFree / Inverter",
      "code": "E1 22",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็น (Eva-In) ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ Eva-In",
      "check": "วัดค่า R เซ็นเซอร์ท่อ",
      "repair": "ตรวจปลั๊กบนบอร์ด Indoor"
    },
    {
      "id": "Samsung-5",
      "brand": "Samsung",
      "model": "WindFree / Inverter",
      "code": "E1 23",
      "symptom": "เซ็นเซอร์ท่อขาออกคอยล์เย็น (Eva-Out) ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ Eva-Out",
      "check": "วัดค่า R เซ็นเซอร์ท่อ",
      "repair": "ตรวจปลั๊กบนบอร์ด Indoor"
    },
    {
      "id": "Samsung-6",
      "brand": "Samsung",
      "model": "WindFree / Inverter",
      "code": "E1 85 / E1 86",
      "symptom": "การเชื่อมต่อสายไฟ Indoor–Outdoor ผิดพลาด",
      "fix": "เดินสายใหม่ให้ถูกต้อง",
      "check": "ตรวจสายสัญญาณและจุดต่อขั้ว",
      "repair": "รีเซ็ตไฟเมน"
    },
    {
      "id": "Samsung-7",
      "brand": "Samsung",
      "model": "WindFree / Inverter",
      "code": "E2 02",
      "symptom": "การสื่อสารรีโมท/บอร์ดแสดงผลขัดข้อง",
      "fix": "เปลี่ยนสายแพ/บอร์ด",
      "check": "ตรวจสายแพหน้ากากและบอร์ด",
      "repair": "ตรวจคราบความชื้น"
    },
    {
      "id": "Samsung-8",
      "brand": "Samsung",
      "model": "WindFree / Inverter",
      "code": "E4 16",
      "symptom": "อุณหภูมิท่อ Discharge สูงเกินกำหนด",
      "fix": "แก้ไขระบบน้ำยา/ล้างคอยล์ร้อน",
      "check": "ตรวจน้ำยา การอุดตัน และพัดลม Outdoor",
      "repair": "วัดแรงดันและอุณหภูมิท่อ"
    },
    {
      "id": "Samsung-9",
      "brand": "Samsung",
      "model": "WindFree / Inverter",
      "code": "E4 22",
      "symptom": "น้ำยาขาด / ระบบปิดวาล์ว",
      "fix": "ซ่อมรั่ว แวคคั่มเติมน้ำยา",
      "check": "ตรวจเซอร์วิสวาล์วและรอยรั่ว",
      "repair": "วัดแรงดันระบบ"
    },
    {
      "id": "Samsung-10",
      "brand": "Samsung",
      "model": "WindFree / Inverter",
      "code": "E4 40 / E4 41",
      "symptom": "ข้อจำกัดโหมดทำความเย็น/ความร้อนตามอุณหภูมิ",
      "fix": "ใช้งานตามช่วงอุณหภูมิคู่มือ",
      "check": "ตรวจอุณหภูมิภายนอกและการตั้งค่า",
      "repair": "ตรวจการระบายลม"
    },
    {
      "id": "Samsung-11",
      "brand": "Samsung",
      "model": "WindFree / Inverter",
      "code": "E4 58",
      "symptom": "พัดลมคอยล์ร้อนรอบผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์พัดลม Outdoor",
      "check": "ตรวจใบพัดและมอเตอร์ Outdoor",
      "repair": "วัดไฟเลี้ยงพัดลม"
    },
    {
      "id": "Samsung-12",
      "brand": "Samsung",
      "model": "WindFree / Inverter",
      "code": "E4 62 / E4 65",
      "symptom": "กระแสคอมเพรสเซอร์/วงจรขับผิดปกติ",
      "fix": "ตรวจแยกบอร์ด/คอมเพรสเซอร์",
      "check": "วัดฉนวนคอมเพรสเซอร์และไฟบ้าน",
      "repair": "ตรวจ IPM บนบอร์ด"
    },
    {
      "id": "Samsung-13",
      "brand": "Samsung",
      "model": "WindFree / Inverter",
      "code": "E5 54 / E5 55",
      "symptom": "เซ็นเซอร์น้ำยา/ท่อรั่ว (Refrigerant Leak)",
      "fix": "ซ่อมรั่วและเติมน้ำยาใหม่",
      "check": "ตรวจรอยรั่วตามจุดแฟร์และคอยล์",
      "repair": "แวคคั่มและทดสอบแรงดัน"
    },
    {
      "id": "Samsung-upd-01",
      "brand": "Samsung",
      "model": "WindFree Inverter",
      "code": "E4 75",
      "symptom": "อุณหภูมิเซ็นเซอร์คอยล์ร้อน / ท่อส่งสูงผิดปกติ",
      "fix": "ล้างคอยล์ร้อน ตรวจพัดลมระบายความร้อน และเซ็นเซอร์ Outdoor",
      "check": "วัดค่า R เซ็นเซอร์และตรวจสิ่งกีดขวางหน้าเครื่อง",
      "repair": "เปลี่ยนเซ็นเซอร์หรือซ่อมระบบระบายความร้อน"
    }
  ],
  "Panasonic": [
    {
      "id": "Panasonic-0",
      "brand": "Panasonic",
      "model": "nanoe X / Inverter",
      "code": "H11",
      "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง",
      "fix": "ซ่อมสายสัญญาณ/บอร์ด (ตรวจขั้วต่อ)",
      "check": "ตรวจสายเชื่อมต่อและฟิวส์บอร์ด",
      "repair": "ซ่อมสายสัญญาณ/บอร์ด"
    },
    {
      "id": "Panasonic-1",
      "brand": "Panasonic",
      "model": "nanoe X / Inverter",
      "code": "H14",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายขาด)",
      "check": "วัดค่า R เซ็นเซอร์ห้อง",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Panasonic-2",
      "brand": "Panasonic",
      "model": "nanoe X / Inverter",
      "code": "H19",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นล็อก / รอบตก",
      "fix": "เปลี่ยนมอเตอร์พัดลม Indoor (ล้างคอยล์เย็น)",
      "check": "ตรวจใบพัดและมอเตอร์ DC",
      "repair": "เปลี่ยนมอเตอร์พัดลม Indoor"
    },
    {
      "id": "Panasonic-3",
      "brand": "Panasonic",
      "model": "nanoe X / Inverter",
      "code": "F93",
      "symptom": "รอบคอมเพรสเซอร์ผิดปกติ / IPM ตัด",
      "fix": "ตรวจบอร์ดอินเวอร์เตอร์/คอมเพรสเซอร์ (ตรวจน้ำยา)",
      "check": "วัดกระแสและฉนวนคอมเพรสเซอร์",
      "repair": "ตรวจบอร์ดอินเวอร์เตอร์/คอมเพรสเซอร์"
    },
    {
      "id": "Panasonic-4",
      "brand": "Panasonic",
      "model": "nanoe X / Inverter",
      "code": "H15",
      "symptom": "เซ็นเซอร์อุณหภูมิคอมเพรสเซอร์ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์คอมเพรสเซอร์",
      "check": "วัดค่า R เซ็นเซอร์คอมเพรสเซอร์",
      "repair": "ตรวจปลั๊กบนบอร์ด Outdoor"
    },
    {
      "id": "Panasonic-5",
      "brand": "Panasonic",
      "model": "nanoe X / Inverter",
      "code": "H16",
      "symptom": "วงจร CT ตรวจจับกระแส Outdoor ผิดปกติ",
      "fix": "เปลี่ยนบอร์ด Outdoor",
      "check": "ตรวจบอร์ด Outdoor และสายไฟ",
      "repair": "วัดกระแสรันเทียบคีมแอมป์"
    },
    {
      "id": "Panasonic-6",
      "brand": "Panasonic",
      "model": "nanoe X / Inverter",
      "code": "H21",
      "symptom": "สวิตช์ลูกลอย / ระบบน้ำทิ้งขัดข้อง",
      "fix": "แก้ไขระบบระบายน้ำ",
      "check": "ล้างถาดน้ำทิ้งและปั๊มน้ำทิ้ง",
      "repair": "ตรวจสวิตช์ลูกลอย"
    },
    {
      "id": "Panasonic-7",
      "brand": "Panasonic",
      "model": "nanoe X / Inverter",
      "code": "H23 / H24",
      "symptom": "เซ็นเซอร์คอยล์เย็น 1 / 2 ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อ",
      "check": "วัดค่า R เซ็นเซอร์ท่อ Indoor",
      "repair": "ตรวจปลั๊กและฉนวน"
    },
    {
      "id": "Panasonic-8",
      "brand": "Panasonic",
      "model": "nanoe X / Inverter",
      "code": "H27 / H28",
      "symptom": "เซ็นเซอร์ Outdoor Air / Coil ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ Outdoor",
      "check": "วัดค่า R เซ็นเซอร์คอยล์ร้อน",
      "repair": "ตรวจคราบน้ำ/สนิม"
    },
    {
      "id": "Panasonic-9",
      "brand": "Panasonic",
      "model": "nanoe X / Inverter",
      "code": "H33",
      "symptom": "การต่อสาย Indoor–Outdoor ผิดพลาด",
      "fix": "เดินสายใหม่ให้ถูกต้อง",
      "check": "ตรวจลำดับสายไฟและขั้วต่อ",
      "repair": "วัดแรงดันจุดต่อ"
    },
    {
      "id": "Panasonic-10",
      "brand": "Panasonic",
      "model": "nanoe X / Inverter",
      "code": "H97",
      "symptom": "มอเตอร์พัดลมคอยล์ร้อนล็อก / ติดขัด",
      "fix": "เปลี่ยนมอเตอร์พัดลม Outdoor",
      "check": "ตรวจสิ่งกีดขวางและรอบพัดลม",
      "repair": "วัดไฟเลี้ยง DC"
    },
    {
      "id": "Panasonic-11",
      "brand": "Panasonic",
      "model": "nanoe X / Inverter",
      "code": "H98",
      "symptom": "ป้องกันแรงดันสูงฝั่ง Indoor (High Pressure)",
      "fix": "ล้างแอร์และตรวจระบบลม",
      "check": "ล้างฟิลเตอร์/คอยล์เย็นและตรวจการไหลลม",
      "repair": "ตรวจสิ่งกีดขวางหน้าแอร์"
    },
    {
      "id": "Panasonic-12",
      "brand": "Panasonic",
      "model": "nanoe X / Inverter",
      "code": "H99",
      "symptom": "ป้องกันน้ำแข็งเกาะคอยล์เย็น (Anti-Freeze)",
      "fix": "ล้างแอร์/เติมน้ำยาตามสเปก",
      "check": "ล้างแอร์ ตรวจน้ำยา และพัดลม Indoor",
      "repair": "วัดแรงดันและอุณหภูมิท่อ"
    },
    {
      "id": "Panasonic-13",
      "brand": "Panasonic",
      "model": "nanoe X / Inverter",
      "code": "F11",
      "symptom": "วาล์ว 4 ทางสลับโหมดผิดปกติ",
      "fix": "เปลี่ยนคอยล์/บอร์ด",
      "check": "ตรวจคอยล์โซลินอยด์และบอร์ด",
      "repair": "วัดไฟเลี้ยงวาล์ว 4 ทาง"
    },
    {
      "id": "Panasonic-14",
      "brand": "Panasonic",
      "model": "nanoe X / Inverter",
      "code": "F91",
      "symptom": "วงจรสารทำความเย็นผิดปกติ (น้ำยาขาด/ตัน)",
      "fix": "ซ่อมรั่ว/เติมน้ำยา",
      "check": "ตรวจรอยรั่วและแรงดันน้ำยา",
      "repair": "แวคคั่มและเช็กวาล์ว"
    },
    {
      "id": "Panasonic-15",
      "brand": "Panasonic",
      "model": "nanoe X / Inverter",
      "code": "F95 / F96 / F97 / F98",
      "symptom": "ป้องกัน High Pressure / IPM ร้อน / คอมฯ ร้อน / กระแสเกิน",
      "fix": "แก้ไขการระบายความร้อน/ระบบไฟ",
      "check": "ล้างคอยล์ร้อน ตรวจน้ำยา และซิลิโคน IPM",
      "repair": "วัดกระแสและอุณหภูมิ Outdoor"
    },
    {
      "id": "Pana-upd-01",
      "brand": "Panasonic",
      "model": "XU / PU Inverter R32",
      "code": "F90",
      "symptom": "วงจร PFC / แรงดัน DC สูงผิดปกติบนบอร์ด Outdoor",
      "fix": "ตรวจแรงดันไฟบ้านและวงจร PFC บนบอร์ดคอยล์ร้อน",
      "check": "วัดไฟ AC ขาเข้าและตรวจรอยไหม้/คาปาซิเตอร์บวม",
      "repair": "ซ่อม/เปลี่ยนบอร์ด Outdoor"
    }
  ],
  "Haier": [
    {
      "id": "Haier-0",
      "brand": "Haier",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "HAIER-SYS-01",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Haier-1",
      "brand": "Haier",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "HAIER-SYS-02",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"
    },
    {
      "id": "Haier-2",
      "brand": "Haier",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "HAIER-FAN-IN",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)",
      "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ",
      "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"
    },
    {
      "id": "Haier-3",
      "brand": "Haier",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "HAIER-COMM-01",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)",
      "check": "ตรวจสายสัญญาณและจุดต่อขั้ว",
      "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"
    },
    {
      "id": "Haier-4",
      "brand": "Haier",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "HAIER-INV-OVC",
      "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด",
      "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)",
      "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์",
      "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"
    },
    {
      "id": "Haier-5",
      "brand": "Haier",
      "model": "Inverter / Smart",
      "code": "E1",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ห้อง",
      "check": "วัดค่า R เซ็นเซอร์ห้อง",
      "repair": "ตรวจปลั๊กบอร์ด Indoor"
    },
    {
      "id": "Haier-6",
      "brand": "Haier",
      "model": "Inverter / Smart",
      "code": "E2",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อ",
      "check": "วัดค่า R เซ็นเซอร์ท่อ",
      "repair": "ตรวจน้ำแข็งเกาะแผง"
    },
    {
      "id": "Haier-7",
      "brand": "Haier",
      "model": "Inverter / Smart",
      "code": "E7",
      "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง",
      "fix": "ซ่อมสาย/เปลี่ยนบอร์ด",
      "check": "ตรวจสายสัญญาณและจุดต่อ",
      "repair": "วัดไฟสื่อสาร"
    },
    {
      "id": "Haier-8",
      "brand": "Haier",
      "model": "Inverter / Smart",
      "code": "F1 / F2",
      "symptom": "เซ็นเซอร์คอยล์ร้อน / โมดูล IPM ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์/บอร์ด",
      "check": "วัดค่า R และตรวจซิลิโคน IPM",
      "repair": "ตรวจพัดลม Outdoor"
    }
  ],
  "Gree": [
    {
      "id": "Gree-0",
      "brand": "Gree",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "GREE-SYS-01",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Gree-1",
      "brand": "Gree",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "GREE-SYS-02",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"
    },
    {
      "id": "Gree-2",
      "brand": "Gree",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "GREE-FAN-IN",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)",
      "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ",
      "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"
    },
    {
      "id": "Gree-3",
      "brand": "Gree",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "GREE-COMM-01",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)",
      "check": "ตรวจสายสัญญาณและจุดต่อขั้ว",
      "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"
    },
    {
      "id": "Gree-4",
      "brand": "Gree",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "GREE-INV-OVC",
      "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด",
      "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)",
      "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์",
      "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"
    },
    {
      "id": "Gree-5",
      "brand": "Gree",
      "model": "Inverter / Commercial",
      "code": "F0",
      "symptom": "น้ำยาขาด / ระบบสารทำความเย็นผิดปกติ",
      "fix": "ซ่อมรั่วและเติมน้ำยา",
      "check": "ตรวจรอยรั่วและแรงดันน้ำยา",
      "repair": "แวคคั่มและชั่งน้ำหนักน้ำยา"
    },
    {
      "id": "Gree-6",
      "brand": "Gree",
      "model": "Inverter / Commercial",
      "code": "F1 / F2",
      "symptom": "เซ็นเซอร์อุณหภูมิห้อง (F1) / เซ็นเซอร์ท่อ (F2) ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ที่เสีย",
      "check": "วัดค่า R เซ็นเซอร์ NTC",
      "repair": "ตรวจปลั๊กบนบอร์ด Indoor"
    },
    {
      "id": "Gree-7",
      "brand": "Gree",
      "model": "Inverter / Commercial",
      "code": "E1",
      "symptom": "ป้องกันแรงดันสูง (High Pressure)",
      "fix": "ระบายน้ำยาเกิน/ล้างแผง",
      "check": "ล้างคอยล์ร้อน ตรวจพัดลม และปริมาณน้ำยา",
      "repair": "วัดแรงดัน High Side"
    },
    {
      "id": "Gree-8",
      "brand": "Gree",
      "model": "Inverter / Commercial",
      "code": "E6",
      "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง",
      "fix": "ย้ำขั้วต่อ/เปลี่ยนสาย",
      "check": "ตรวจสายสัญญาณและออปโต้บนบอร์ด",
      "repair": "วัดไฟ DC สื่อสาร"
    },
    {
      "id": "Gree-9",
      "brand": "Gree",
      "model": "Inverter / Commercial",
      "code": "H1",
      "symptom": "โหมดละลายน้ำแข็ง (Defrost)",
      "fix": "ปกติในโหมดฮีต/ตรวจเซ็นเซอร์",
      "check": "ตรวจสภาพอากาศและเซ็นเซอร์คอยล์ร้อน",
      "repair": "ตรวจการทำงานวาล์ว 4 ทาง"
    },
    {
      "id": "Gree-10",
      "brand": "Gree",
      "model": "Inverter / Commercial",
      "code": "H6 / U8",
      "symptom": "สัญญาณรอบพัดลม Indoor / Zero-crossing ผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์/บอร์ด",
      "check": "ตรวจมอเตอร์พัดลมและไฟเลี้ยง AC",
      "repair": "ตรวจบอร์ด Indoor"
    }
  ],
  "TCL": [
    {
      "id": "TCL-0",
      "brand": "TCL",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "TCL-SYS-01",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "TCL-1",
      "brand": "TCL",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "TCL-SYS-02",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"
    },
    {
      "id": "TCL-2",
      "brand": "TCL",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "TCL-FAN-IN",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)",
      "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ",
      "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"
    },
    {
      "id": "TCL-3",
      "brand": "TCL",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "TCL-COMM-01",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)",
      "check": "ตรวจสายสัญญาณและจุดต่อขั้ว",
      "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"
    },
    {
      "id": "TCL-4",
      "brand": "TCL",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "TCL-INV-OVC",
      "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด",
      "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)",
      "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์",
      "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"
    },
    {
      "id": "TCL-5",
      "brand": "TCL",
      "model": "Inverter / GentleCool",
      "code": "E6",
      "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง",
      "fix": "ซ่อมสาย/เปลี่ยนบอร์ด",
      "check": "ตรวจสายสัญญาณและขั้วต่อ",
      "repair": "วัดไฟสื่อสาร"
    },
    {
      "id": "TCL-6",
      "brand": "TCL",
      "model": "Inverter / GentleCool",
      "code": "E7",
      "symptom": "เซ็นเซอร์อุณหภูมิ Outdoor ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ Outdoor",
      "check": "วัดค่า R เซ็นเซอร์คอยล์ร้อน",
      "repair": "ตรวจคราบความชื้น"
    },
    {
      "id": "TCL-7",
      "brand": "TCL",
      "model": "Inverter / GentleCool",
      "code": "P4",
      "symptom": "อุณหภูมิท่อ Discharge / Inverter สูง",
      "fix": "แก้ไขระบบน้ำยา/ระบายความร้อน",
      "check": "ล้างคอยล์ร้อน ตรวจน้ำยาและพัดลม",
      "repair": "วัดแรงดันและกระแส"
    }
  ],
  "Midea": [
    {
      "id": "Midea-0",
      "brand": "Midea",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "MIDEA-SYS-01",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Midea-1",
      "brand": "Midea",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "MIDEA-SYS-02",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"
    },
    {
      "id": "Midea-2",
      "brand": "Midea",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "MIDEA-FAN-IN",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)",
      "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ",
      "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"
    },
    {
      "id": "Midea-3",
      "brand": "Midea",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "MIDEA-COMM-01",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)",
      "check": "ตรวจสายสัญญาณและจุดต่อขั้ว",
      "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"
    },
    {
      "id": "Midea-4",
      "brand": "Midea",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "MIDEA-INV-OVC",
      "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด",
      "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)",
      "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์",
      "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"
    },
    {
      "id": "Midea-5",
      "brand": "Midea",
      "model": "Inverter / Xtreme Save",
      "code": "E1 / EL01",
      "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง",
      "fix": "ย้ำขั้วต่อ/เปลี่ยนสาย",
      "check": "ตรวจสายสัญญาณ 3 เส้นและไฟเลี้ยง Outdoor",
      "repair": "ตรวจจุดต่อและฟิวส์บอร์ด"
    },
    {
      "id": "Midea-6",
      "brand": "Midea",
      "model": "Inverter / Xtreme Save",
      "code": "E3",
      "symptom": "รอบพัดลมคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์/บอร์ด",
      "check": "ล้างกรงกระรอก ตรวจฮอลล์/มอเตอร์",
      "repair": "วัดไฟเลี้ยงพัดลม"
    },
    {
      "id": "Midea-7",
      "brand": "Midea",
      "model": "Inverter / Xtreme Save",
      "code": "EC",
      "symptom": "ตรวจพบน้ำยารั่ว / แรงดันผิดปกติ",
      "fix": "ซ่อมรั่วและเติมน้ำยา",
      "check": "ตรวจรอยรั่วตามจุดแฟร์และคอยล์",
      "repair": "แวคคั่มและเติมน้ำยา"
    },
    {
      "id": "Midea-8",
      "brand": "Midea",
      "model": "Inverter / Xtreme Save",
      "code": "P0",
      "symptom": "IPM โอเวอร์โหลด / Discharge ร้อนเกิน",
      "fix": "แก้การระบายความร้อน/ตรวจ IPM",
      "check": "ล้างคอยล์ร้อน ตรวจพัดลมและซิลิโคน IPM",
      "repair": "วัดกระแสและอุณหภูมิท่อ"
    },
    {
      "id": "Midea-9",
      "brand": "Midea",
      "model": "Inverter / Xtreme Save",
      "code": "P1",
      "symptom": "แรงดันไฟตกหรือไฟเกิน (Voltage Protection)",
      "fix": "แก้ระบบไฟ/ใช้ตัวปรับแรงดัน",
      "check": "วัดไฟเมน L-N ช่วงพีค",
      "repair": "ตรวจเบรกเกอร์และสายหลวม"
    },
    {
      "id": "Midea-10",
      "brand": "Midea",
      "model": "Inverter / Xtreme Save",
      "code": "P4",
      "symptom": "คอมเพรสเซอร์ Inverter สูญเสียการซิงโครไนซ์",
      "fix": "ตรวจแยกบอร์ด/คอมเพรสเซอร์",
      "check": "คายประจุ DC Bus ตรวจ U-V-W และขดลวด",
      "repair": "วัดฉนวนคอมเพรสเซอร์"
    }
  ],
  "Hisense": [
    {
      "id": "Hisense-0",
      "brand": "Hisense",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "HISENSE-SYS-01",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Hisense-1",
      "brand": "Hisense",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "HISENSE-SYS-02",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"
    },
    {
      "id": "Hisense-2",
      "brand": "Hisense",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "HISENSE-FAN-IN",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)",
      "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ",
      "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"
    },
    {
      "id": "Hisense-3",
      "brand": "Hisense",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "HISENSE-COMM-01",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)",
      "check": "ตรวจสายสัญญาณและจุดต่อขั้ว",
      "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"
    },
    {
      "id": "Hisense-4",
      "brand": "Hisense",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "HISENSE-INV-OVC",
      "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด",
      "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)",
      "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์",
      "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"
    },
    {
      "id": "Hisense-5",
      "brand": "Hisense",
      "model": "Inverter",
      "code": "E1 / E2",
      "symptom": "เซ็นเซอร์อุณหภูมิห้อง / คอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ที่เสีย",
      "check": "วัดค่า R เซ็นเซอร์",
      "repair": "ตรวจปลั๊กบอร์ด Indoor"
    },
    {
      "id": "Hisense-6",
      "brand": "Hisense",
      "model": "Inverter",
      "code": "E6",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ซ่อมสาย/เปลี่ยนบอร์ด",
      "check": "ตรวจสายสัญญาณและฟิวส์",
      "repair": "วัดไฟสื่อสาร"
    },
    {
      "id": "Hisense-7",
      "brand": "Hisense",
      "model": "Inverter",
      "code": "P0 / P4",
      "symptom": "IPM / คอมเพรสเซอร์ป้องกันความร้อนหรือกระแสเกิน",
      "fix": "แก้การระบายความร้อน/ตรวจบอร์ด",
      "check": "ล้างคอยล์ร้อน ตรวจไฟบ้านและน้ำยา",
      "repair": "วัดกระแสและฉนวน"
    }
  ],
  "Hitachi": [
    {
      "id": "Hitachi-0",
      "brand": "Hitachi",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "HITACHI-SYS-01",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Hitachi-1",
      "brand": "Hitachi",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "HITACHI-SYS-02",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"
    },
    {
      "id": "Hitachi-2",
      "brand": "Hitachi",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "HITACHI-FAN-IN",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)",
      "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ",
      "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"
    },
    {
      "id": "Hitachi-3",
      "brand": "Hitachi",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "HITACHI-COMM-01",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)",
      "check": "ตรวจสายสัญญาณและจุดต่อขั้ว",
      "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"
    },
    {
      "id": "Hitachi-4",
      "brand": "Hitachi",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "HITACHI-INV-OVC",
      "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด",
      "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)",
      "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์",
      "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"
    },
    {
      "id": "Hitachi-5",
      "brand": "Hitachi",
      "model": "Inverter / Euro",
      "code": "01 / 02",
      "symptom": "ป้องกัน High Pressure / วงจร Outdoor",
      "fix": "แก้ไขระบบน้ำยา/ระบายความร้อน",
      "check": "ล้างคอยล์ร้อน ตรวจน้ำยาและพัดลม",
      "repair": "วัดแรงดันและกระแส"
    },
    {
      "id": "Hitachi-6",
      "brand": "Hitachi",
      "model": "Inverter / Euro",
      "code": "03 / 04",
      "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง",
      "fix": "ซ่อมสาย/เปลี่ยนบอร์ด",
      "check": "ตรวจสายสัญญาณและจุดต่อ",
      "repair": "วัดไฟสื่อสาร"
    },
    {
      "id": "Hitachi-7",
      "brand": "Hitachi",
      "model": "Inverter / Euro",
      "code": "06 / 08",
      "symptom": "เซ็นเซอร์อุณหภูมิ / คอมเพรสเซอร์ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์/บอร์ด",
      "check": "วัดค่า R และฉนวนคอมเพรสเซอร์",
      "repair": "ตรวจบอร์ด Inverter"
    }
  ],
  "Toshiba": [
    {
      "id": "Toshiba-0",
      "brand": "Toshiba",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "TOSHIBA-SYS-01",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Toshiba-1",
      "brand": "Toshiba",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "TOSHIBA-SYS-02",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"
    },
    {
      "id": "Toshiba-2",
      "brand": "Toshiba",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "TOSHIBA-FAN-IN",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)",
      "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ",
      "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"
    },
    {
      "id": "Toshiba-3",
      "brand": "Toshiba",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "TOSHIBA-COMM-01",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)",
      "check": "ตรวจสายสัญญาณและจุดต่อขั้ว",
      "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"
    },
    {
      "id": "Toshiba-4",
      "brand": "Toshiba",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "TOSHIBA-INV-OVC",
      "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด",
      "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)",
      "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์",
      "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"
    },
    {
      "id": "Toshiba-5",
      "brand": "Toshiba",
      "model": "Inverter / Daiseikai",
      "code": "01 / 02",
      "symptom": "เซ็นเซอร์ห้อง / คอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ที่เสีย",
      "check": "วัดค่า R เซ็นเซอร์",
      "repair": "ตรวจปลั๊กบอร์ด Indoor"
    },
    {
      "id": "Toshiba-6",
      "brand": "Toshiba",
      "model": "Inverter / Daiseikai",
      "code": "03",
      "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง",
      "fix": "ซ่อมสาย/เปลี่ยนบอร์ด",
      "check": "ตรวจสายสัญญาณและจุดต่อ",
      "repair": "วัดไฟสื่อสาร"
    },
    {
      "id": "Toshiba-7",
      "brand": "Toshiba",
      "model": "Inverter / Daiseikai",
      "code": "1B / 1C",
      "symptom": "ป้องกันคอมเพรสเซอร์ / แรงดันผิดปกติ",
      "fix": "แก้ไขระบบตามคู่มือ",
      "check": "ตรวจน้ำยา ไฟบ้าน และพัดลม Outdoor",
      "repair": "วัดกระแสและแรงดัน"
    }
  ],
  "York": [
    {
      "id": "York-0",
      "brand": "York",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "YORK-SYS-01",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "York-1",
      "brand": "York",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "YORK-SYS-02",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"
    },
    {
      "id": "York-2",
      "brand": "York",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "YORK-FAN-IN",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)",
      "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ",
      "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"
    },
    {
      "id": "York-3",
      "brand": "York",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "YORK-COMM-01",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)",
      "check": "ตรวจสายสัญญาณและจุดต่อขั้ว",
      "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"
    },
    {
      "id": "York-4",
      "brand": "York",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "YORK-INV-OVC",
      "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด",
      "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)",
      "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์",
      "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"
    },
    {
      "id": "York-5",
      "brand": "York",
      "model": "Inverter / Commercial",
      "code": "E1 / E2",
      "symptom": "เซ็นเซอร์ห้อง / คอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ที่เสีย",
      "check": "วัดค่า R เซ็นเซอร์",
      "repair": "ตรวจปลั๊กบอร์ด Indoor"
    },
    {
      "id": "York-6",
      "brand": "York",
      "model": "Inverter / Commercial",
      "code": "E6 / P1",
      "symptom": "การสื่อสารขัดข้อง / แรงดันไฟผิดปกติ",
      "fix": "ซ่อมสาย/แก้ระบบไฟ",
      "check": "ตรวจสายสัญญาณและไฟเมน",
      "repair": "วัดไฟ L-N"
    },
    {
      "id": "York-7",
      "brand": "York",
      "model": "Inverter / Commercial",
      "code": "P4 / H5",
      "symptom": "IPM / คอมเพรสเซอร์ป้องกันกระแสเกิน",
      "fix": "แก้การระบายความร้อน/ตรวจบอร์ด",
      "check": "ล้างคอยล์ร้อน ตรวจน้ำยาและฉนวน",
      "repair": "วัดกระแสและแรงดัน"
    }
  ],
  "Saijo Denki": [
    {
      "id": "Saijo Denki-0",
      "brand": "Saijo Denki",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "SAIJO_DENKI-SYS-01",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Saijo Denki-1",
      "brand": "Saijo Denki",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "SAIJO_DENKI-SYS-02",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"
    },
    {
      "id": "Saijo Denki-2",
      "brand": "Saijo Denki",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "SAIJO_DENKI-FAN-IN",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)",
      "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ",
      "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"
    },
    {
      "id": "Saijo Denki-3",
      "brand": "Saijo Denki",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "SAIJO_DENKI-COMM-01",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)",
      "check": "ตรวจสายสัญญาณและจุดต่อขั้ว",
      "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"
    },
    {
      "id": "Saijo Denki-4",
      "brand": "Saijo Denki",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "SAIJO_DENKI-INV-OVC",
      "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด",
      "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)",
      "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์",
      "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"
    }
  ],
  "Fujiaire": [
    {
      "id": "Fujiaire-0",
      "brand": "Fujiaire",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "FUJIAIRE-SYS-01",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Fujiaire-1",
      "brand": "Fujiaire",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "FUJIAIRE-SYS-02",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"
    },
    {
      "id": "Fujiaire-2",
      "brand": "Fujiaire",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "FUJIAIRE-FAN-IN",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)",
      "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ",
      "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"
    },
    {
      "id": "Fujiaire-3",
      "brand": "Fujiaire",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "FUJIAIRE-COMM-01",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)",
      "check": "ตรวจสายสัญญาณและจุดต่อขั้ว",
      "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"
    },
    {
      "id": "Fujiaire-4",
      "brand": "Fujiaire",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "FUJIAIRE-INV-OVC",
      "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด",
      "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)",
      "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์",
      "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"
    }
  ],
  "Central Air": [
    {
      "id": "Central Air-0",
      "brand": "Central Air",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "CENTRAL_AIR-SYS-01",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Central Air-1",
      "brand": "Central Air",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "CENTRAL_AIR-SYS-02",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"
    },
    {
      "id": "Central Air-2",
      "brand": "Central Air",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "CENTRAL_AIR-FAN-IN",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)",
      "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ",
      "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"
    },
    {
      "id": "Central Air-3",
      "brand": "Central Air",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "CENTRAL_AIR-COMM-01",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)",
      "check": "ตรวจสายสัญญาณและจุดต่อขั้ว",
      "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"
    },
    {
      "id": "Central Air-4",
      "brand": "Central Air",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "CENTRAL_AIR-INV-OVC",
      "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด",
      "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)",
      "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์",
      "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"
    }
  ],
  "Aminex": [
    {
      "id": "Aminex-0",
      "brand": "Aminex",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "AMINEX-SYS-01",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Aminex-1",
      "brand": "Aminex",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "AMINEX-SYS-02",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"
    },
    {
      "id": "Aminex-2",
      "brand": "Aminex",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "AMINEX-FAN-IN",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)",
      "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ",
      "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"
    },
    {
      "id": "Aminex-3",
      "brand": "Aminex",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "AMINEX-COMM-01",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)",
      "check": "ตรวจสายสัญญาณและจุดต่อขั้ว",
      "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"
    },
    {
      "id": "Aminex-4",
      "brand": "Aminex",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "AMINEX-INV-OVC",
      "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด",
      "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)",
      "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์",
      "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"
    }
  ],
  "Beko": [
    {
      "id": "Beko-0",
      "brand": "Beko",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "BEKO-SYS-01",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Beko-1",
      "brand": "Beko",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "BEKO-SYS-02",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"
    },
    {
      "id": "Beko-2",
      "brand": "Beko",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "BEKO-FAN-IN",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)",
      "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ",
      "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"
    },
    {
      "id": "Beko-3",
      "brand": "Beko",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "BEKO-COMM-01",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)",
      "check": "ตรวจสายสัญญาณและจุดต่อขั้ว",
      "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"
    },
    {
      "id": "Beko-4",
      "brand": "Beko",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "BEKO-INV-OVC",
      "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด",
      "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)",
      "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์",
      "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"
    }
  ],
  "Sharp": [
    {
      "id": "Sharp-0",
      "brand": "Sharp",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "SHARP-SYS-01",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Sharp-1",
      "brand": "Sharp",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "SHARP-SYS-02",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"
    },
    {
      "id": "Sharp-2",
      "brand": "Sharp",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "SHARP-FAN-IN",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ",
      "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)",
      "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ",
      "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"
    },
    {
      "id": "Sharp-3",
      "brand": "Sharp",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "SHARP-COMM-01",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)",
      "check": "ตรวจสายสัญญาณและจุดต่อขั้ว",
      "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"
    },
    {
      "id": "Sharp-4",
      "brand": "Sharp",
      "model": "รุ่นมาตรฐาน / Inverter",
      "code": "SHARP-INV-OVC",
      "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด",
      "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)",
      "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์",
      "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"
    },
    {
      "id": "Sharp-5",
      "brand": "Sharp",
      "model": "J-Tech Inverter",
      "code": "U1 / U4",
      "symptom": "การสื่อสาร / วงจร Indoor–Outdoor ผิดปกติ",
      "fix": "ซ่อมสาย/เปลี่ยนบอร์ด",
      "check": "ตรวจสายสัญญาณและรีเซ็ตไฟเมน",
      "repair": "วัดไฟสื่อสาร"
    },
    {
      "id": "Sharp-6",
      "brand": "Sharp",
      "model": "J-Tech Inverter",
      "code": "H1 / H3",
      "symptom": "เซ็นเซอร์อุณหภูมิ / คอมเพรสเซอร์ผิดปกติ",
      "fix": "เปลี่ยนเซ็นเซอร์/บอร์ด",
      "check": "วัดค่า R และฉนวนคอมเพรสเซอร์",
      "repair": "ตรวจพัดลม Outdoor"
    },
    {
      "id": "Sharp-7",
      "brand": "Sharp",
      "model": "J-Tech Inverter",
      "code": "C1 / C5",
      "symptom": "ป้องกันน้ำแข็ง / ระบบทำความเย็นผิดปกติ",
      "fix": "ล้างแอร์/เติมน้ำยา",
      "check": "ล้างแอร์ ตรวจน้ำยาและพัดลม Indoor",
      "repair": "วัดแรงดันระบบ"
    }
  ],
  "Eminent": [
    {
      "id": "Eminent-0",
      "brand": "Eminent",
      "model": "รุ่นติดผนังธรรมดา (Fixed Speed)",
      "code": "E1",
      "symptom": "เซ็นเซอร์อุณหภูมิห้อง (Room Sensor) ขาด ช็อต หรือหลุด",
      "fix": "ตรวจปลั๊กเซ็นเซอร์บนบอร์ดและวัดค่าความต้านทาน เปลี่ยนตัวใหม่หากขาด/ช็อต",
      "check": "วัดค่า R เซ็นเซอร์ห้อง ตรวจสายไฟหนูกัดและขั้วต่อ",
      "repair": "เปลี่ยนเซ็นเซอร์อุณหภูมิห้องและทดสอบรัน"
    },
    {
      "id": "Eminent-1",
      "brand": "Eminent",
      "model": "รุ่นติดผนังธรรมดา (Fixed Speed)",
      "code": "E2",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็น / เซ็นเซอร์น้ำแข็ง (Coil Sensor) ผิดปกติ",
      "fix": "ตรวจตำแหน่งเสียบเซ็นเซอร์ท่อและล้างแผงคอยล์เย็น เปลี่ยนเซ็นเซอร์หากเสื่อม",
      "check": "วัดค่า R เซ็นเซอร์ท่อ ตรวจน้ำแข็งเกาะคอยล์",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อคอยล์เย็นและล้างแผง"
    },
    {
      "id": "Eminent-2",
      "brand": "Eminent",
      "model": "รุ่นติดผนังธรรมดา (Fixed Speed)",
      "code": "E3",
      "symptom": "ระบบทำความเย็นผิดปกติ (Cooling Fail) — น้ำยาขาด/รั่ว หรือระบายความร้อนไม่ดี",
      "fix": "ตรวจแรงดันน้ำยา หาจุดรั่ว และล้างคอยล์ร้อน/ตรวจพัดลมระบายความร้อน",
      "check": "วัดแรงดันน้ำยา ตรวจแฟร์นัท ตรวจพัดลมคอยล์ร้อน",
      "repair": "ซ่อมจุดรั่ว แวคคั่มเติมน้ำยา หรือล้างคอยล์ร้อน"
    },
    {
      "id": "Eminent-3",
      "brand": "Eminent",
      "model": "รุ่นติดผนังธรรมดา (Fixed Speed)",
      "code": "E5",
      "symptom": "ระบบป้องกันน้ำแข็งเกาะคอยล์เย็นทำงาน (Freeze Protection)",
      "fix": "ล้างแอร์ ตรวจรอบพัดลมคอยล์เย็น และตรวจปริมาณน้ำยา",
      "check": "ตรวจฟิลเตอร์ตัน มอเตอร์พัดลม และแรงดันน้ำยา",
      "repair": "ล้างคอยล์เย็น/ท่อน้ำทิ้งและเช็กน้ำยาตามสเปก"
    },
    {
      "id": "Eminent-4",
      "brand": "Eminent",
      "model": "รุ่นติดผนังธรรมดา (Fixed Speed)",
      "code": "E6",
      "symptom": "การสื่อสาร / จุดต่อสายไฟระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ตรวจสายเชื่อมต่อและย้ำหางปลาใหม่ ตรวจบอร์ดสื่อสาร",
      "check": "วัดไฟเลี้ยงและจุดต่อสายกลางทางระหว่าง In/Out",
      "repair": "ซ่อมสายสัญญาณหรือเปลี่ยนบอร์ดที่เสีย"
    },
    {
      "id": "Eminent-5",
      "brand": "Eminent",
      "model": "รุ่นติดผนังธรรมดา (Fixed Speed)",
      "code": "RE",
      "symptom": "สายวัดอุณหภูมิหรือสายแพหน้าจอขาด/ไม่ได้ต่อ (มักขึ้นพร้อม 00 หรือ 15°C)",
      "fix": "ตรวจสายแพจอแสดงผลและเซ็นเซอร์อุณหภูมิ เสียบให้แน่นหรือเปลี่ยนใหม่",
      "check": "ตรวจขั้วต่อหน้ากากและสายแพบนบอร์ดคอยล์เย็น",
      "repair": "เสียบ/เปลี่ยนสายแพหรือเซ็นเซอร์ที่ขาด"
    },
    {
      "id": "Eminent-6",
      "brand": "Eminent",
      "model": "รุ่นติดผนังธรรมดา (Fixed Speed)",
      "code": "CF",
      "symptom": "ระบบทำความเย็นไม่ทำงาน (Cooling Failure — เช่น Happy Earth 102)",
      "fix": "ตรวจน้ำยาน้อย แผงตัน คาปาซิเตอร์เสื่อม หรือคอมเพรสเซอร์ไม่สตาร์ท",
      "check": "วัดกระแสคอมเพรสเซอร์ ค่า C-Run และแรงดันน้ำยา",
      "repair": "เปลี่ยนคาปาซิเตอร์ ล้างระบบ หรือซ่อมจุดรั่ว/คอมเพรสเซอร์"
    },
    {
      "id": "Eminent-7",
      "brand": "Eminent",
      "model": "รุ่น Inverter (F / H / E / EE)",
      "code": "F1 / F2 (กระพริบ 1–2 ครั้ง)",
      "symptom": "เซ็นเซอร์อุณหภูมิห้อง / เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ",
      "fix": "วัดค่าความต้านทานเซ็นเซอร์ทั้งสองตัวและตรวจปลั๊กเสียบ",
      "check": "ตรวจค่า R เซ็นเซอร์ห้องและท่อคอยล์เย็น",
      "repair": "เปลี่ยนเซ็นเซอร์ตัวที่เสีย"
    },
    {
      "id": "Eminent-8",
      "brand": "Eminent",
      "model": "รุ่น Inverter (F / H / E / EE)",
      "code": "F4 (กระพริบ 4 ครั้ง)",
      "symptom": "เซ็นเซอร์ท่อคอยล์ร้อน (Outdoor Tube Sensor) ขาดหรือช็อต",
      "fix": "ตรวจสายเซ็นเซอร์คอยล์ร้อนและขั้วต่อ เปลี่ยนตัวใหม่",
      "check": "วัดค่า R เซ็นเซอร์ Outdoor และคราบความชื้น",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อคอยล์ร้อน"
    },
    {
      "id": "Eminent-9",
      "brand": "Eminent",
      "model": "รุ่น Inverter (F / H / E / EE)",
      "code": "F6 / F8 (กระพริบ 6 หรือ 8 ครั้ง)",
      "symptom": "โอเวอร์โหลด กระแสไฟเกิน หรือความถี่ไฟฟ้าผิดปกติ",
      "fix": "ตรวจแรงดันไฟบ้าน การระบายความร้อน และกระแสคอมเพรสเซอร์",
      "check": "วัดไฟ L-N กระแสรัน และสภาพคอยล์ร้อน",
      "repair": "แก้ไขระบบไฟ/ล้างคอยล์ร้อน ตรวจบอร์ดอินเวอร์เตอร์"
    },
    {
      "id": "Eminent-10",
      "brand": "Eminent",
      "model": "รุ่น Inverter (F / H / E / EE)",
      "code": "F9",
      "symptom": "อุณหภูมิลมระบายคอยล์ร้อนสูงเกินกำหนด",
      "fix": "ล้างคอยล์ร้อน ตรวจการหมุนพัดลม และตรวจตำแหน่งวางเครื่อง",
      "check": "ตรวจสิ่งกีดขวางหน้าคอยล์ร้อนและรอบพัดลม",
      "repair": "ล้างคอยล์ร้อนและซ่อมชุดระบายความร้อน"
    },
    {
      "id": "Eminent-11",
      "brand": "Eminent",
      "model": "รุ่น Inverter (F / H / E / EE)",
      "code": "H3 (กระพริบ 3 ครั้ง)",
      "symptom": "ระบบป้องกันคอมเพรสเซอร์โอเวอร์โหลดตัดการทำงาน",
      "fix": "ตรวจแรงดันน้ำยา ฉนวนคอมเพรสเซอร์ และบอร์ดขับ",
      "check": "วัดกระแสคอมเพรสเซอร์และแรงดัน High/Low",
      "repair": "แก้ไขสาเหตุโอเวอร์โหลด/ตรวจ IPM"
    },
    {
      "id": "Eminent-12",
      "brand": "Eminent",
      "model": "รุ่น Inverter (F / H / E / EE)",
      "code": "E8 (กระพริบ 8 ครั้ง)",
      "symptom": "ระบบป้องกันอุณหภูมิด้านสูง (High Side Overheat) ทำงาน",
      "fix": "ล้างคอยล์ร้อน ตรวจน้ำยาเกิน/อุดตัน และพัดลมคอยล์ร้อน",
      "check": "วัดแรงดันด้าน High และอุณหภูมิท่อ",
      "repair": "ล้างแผงและปรับปริมาณน้ำยาตามสเปก"
    },
    {
      "id": "Eminent-13",
      "brand": "Eminent",
      "model": "รุ่น Inverter (F / H / E / EE)",
      "code": "EE",
      "symptom": "หน่วยความจำ EEPROM บนบอร์ดอินเวอร์เตอร์เสียหาย",
      "fix": "รีเซ็ตไฟเมน หากยังค้างให้เปลี่ยนบอร์ดหรือชิป EEPROM",
      "check": "ตรวจไฟเลี้ยง 5V/DC บนบอร์ดและรอยชื้น",
      "repair": "ซ่อม/เปลี่ยนบอร์ดอินเวอร์เตอร์"
    },
    {
      "id": "Eminent-14",
      "brand": "Eminent",
      "model": "รุ่นแขวนใต้ฝ้า / แคสเซ็ท / พาณิชย์ (E0–E9, P0–P8)",
      "code": "E0 / E1 / E2",
      "symptom": "ไฟไม่ครบเฟส / การสื่อสารหรือกระแสไฟผิดปกติ",
      "fix": "ตรวจลำดับเฟสไฟ 3 เฟส เบรกเกอร์ และสายสื่อสาร",
      "check": "วัดไฟ L1-L2-L3 และจุดต่อขั้ว",
      "repair": "แก้เฟสไฟ/ย้ำขั้วต่อและตรวจบอร์ด"
    },
    {
      "id": "Eminent-15",
      "brand": "Eminent",
      "model": "รุ่นแขวนใต้ฝ้า / แคสเซ็ท / พาณิชย์ (E0–E9, P0–P8)",
      "code": "E4 / E5",
      "symptom": "เซ็นเซอร์คอยล์เย็น / เซ็นเซอร์คอยล์ร้อนผิดปกติ",
      "fix": "วัดค่าความต้านทานเซ็นเซอร์และตรวจขั้วต่อบนบอร์ด",
      "check": "ตรวจค่า R เซ็นเซอร์ In/Out",
      "repair": "เปลี่ยนเซ็นเซอร์ที่ผิดปกติ"
    },
    {
      "id": "Eminent-16",
      "brand": "Eminent",
      "model": "รุ่นแขวนใต้ฝ้า / แคสเซ็ท / พาณิชย์ (E0–E9, P0–P8)",
      "code": "E6 / EE",
      "symptom": "ระดับน้ำในถาดน้ำทิ้งเต็ม (ลูกลอยตัด)",
      "fix": "ล้างถาดน้ำทิ้งและปั๊มน้ำทิ้ง ตรวจท่อระบายน้ำ",
      "check": "ทดสอบสวิตช์ลูกลอยและการไหลของน้ำทิ้ง",
      "repair": "ล้างปั๊มน้ำทิ้ง/เปลี่ยนลูกลอย"
    },
    {
      "id": "Eminent-17",
      "brand": "Eminent",
      "model": "รุ่นแขวนใต้ฝ้า / แคสเซ็ท / พาณิชย์ (E0–E9, P0–P8)",
      "code": "E7",
      "symptom": "หน่วยความจำ EEPROM บกพร่อง",
      "fix": "ตรวจบอร์ดควบคุมและไฟเลี้ยง",
      "check": "รีเซ็ตระบบและตรวจจุดต่อ",
      "repair": "เปลี่ยนบอร์ดควบคุม"
    },
    {
      "id": "Eminent-18",
      "brand": "Eminent",
      "model": "รุ่นแขวนใต้ฝ้า / แคสเซ็ท / พาณิชย์ (E0–E9, P0–P8)",
      "code": "E8",
      "symptom": "ไม่พบสัญญาณมอเตอร์พัดลม (Fan Motor Error)",
      "fix": "ตรวจมอเตอร์พัดลม สายสัญญาณ FG และบอร์ด",
      "check": "หมุนใบพัด วัดไฟเลี้ยงและสัญญาณรอบ",
      "repair": "เปลี่ยนมอเตอร์พัดลมหรือบอร์ด"
    },
    {
      "id": "Eminent-19",
      "brand": "Eminent",
      "model": "รุ่นแขวนใต้ฝ้า / แคสเซ็ท / พาณิชย์ (E0–E9, P0–P8)",
      "code": "P0 / P1 / P2",
      "symptom": "ป้องกันอุณหภูมิคอยล์เย็น / ป้องกันน้ำแข็ง / คอยล์ร้อนอุณหภูมิสูง",
      "fix": "ล้างคอยล์เย็น-คอยล์ร้อน ตรวจพัดลมและแรงดันน้ำยา",
      "check": "วัดแรงดันและตรวจการระบายลม",
      "repair": "ล้างระบบและแก้สาเหตุความร้อนสูง"
    },
    {
      "id": "Eminent-20",
      "brand": "Eminent",
      "model": "รุ่นแขวนใต้ฝ้า / แคสเซ็ท / พาณิชย์ (E0–E9, P0–P8)",
      "code": "P4 / P5 / P6",
      "symptom": "อุณหภูมิท่อดิสชาร์จสูง / High Pressure ตัด / Low Pressure ตัด",
      "fix": "ตรวจสวิตช์แรงดัน น้ำยาขาด/เกิน และการอุดตันระบบ",
      "check": "วัดแรงดัน High/Low และตรวจวาล์ว",
      "repair": "ซ่อมจุดรั่ว/ปรับน้ำยา/ตรวจ TXV หรือ EEV"
    },
    {
      "id": "Eminent-21",
      "brand": "Eminent",
      "model": "รุ่นแขวนใต้ฝ้า / แคสเซ็ท / พาณิชย์ (E0–E9, P0–P8)",
      "code": "P7 / P8 / EA / EB",
      "symptom": "ป้องกันกระแสเกินคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์ (IPM) ตัด",
      "fix": "วัดฉนวนคอมเพรสเซอร์ กระแสโหลด และซิลิโคนระบายความร้อน IPM",
      "check": "ตรวจไฟเลี้ยง IPM กระแส และระบบระบายความร้อน",
      "repair": "ซ่อม/เปลี่ยน IPM หรือคอมเพรสเซอร์ตามผลตรวจ"
    },
    {
      "id": "Eminent-upd-01",
      "brand": "Eminent",
      "model": "รุ่น Inverter (F / H / E / EE)",
      "code": "F0 / DF",
      "symptom": "ตรวจพบความผิดปกติของระบบน้ำยาหรือโหมดละลายน้ำแข็ง",
      "fix": "ตรวจแรงดันน้ำยา เซ็นเซอร์คอยล์ร้อน และวาล์ว 4 ทาง (ถ้ามี)",
      "check": "วัดค่า R เซ็นเซอร์คอยล์และแรงดันระบบ",
      "repair": "ซ่อมจุดรั่ว/เปลี่ยนเซ็นเซอร์ตามผลตรวจ"
    }
  ],
  "Trane": [
    {
      "id": "Trane-0",
      "brand": "Trane",
      "model": "XV / TruComfort Inverter",
      "code": "E1",
      "symptom": "เซ็นเซอร์อุณหภูมิห้อง (Room Sensor) ผิดปกติ",
      "fix": "ตรวจสายเซ็นเซอร์และขั้วต่อ เปลี่ยนตัวใหม่หากขาดหรือช็อต",
      "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องและตรวจปลั๊กบนบอร์ด",
      "repair": "เปลี่ยนเซ็นเซอร์อุณหภูมิห้อง"
    },
    {
      "id": "Trane-1",
      "brand": "Trane",
      "model": "XV / TruComfort Inverter",
      "code": "E2",
      "symptom": "เซ็นเซอร์คอยล์เย็น (Indoor Coil) ผิดปกติ",
      "fix": "ตรวจตำแหน่งแนบท่อและล้างแผงคอยล์เย็น",
      "check": "วัดค่า R เซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ",
      "repair": "เปลี่ยนเซ็นเซอร์คอยล์เย็น"
    },
    {
      "id": "Trane-2",
      "brand": "Trane",
      "model": "XV / TruComfort Inverter",
      "code": "E6",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ตรวจสายสัญญาณและจุดต่อขั้วระหว่าง Indoor–Outdoor",
      "check": "วัดไฟสื่อสารและฟิวส์บอร์ด",
      "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"
    },
    {
      "id": "Trane-3",
      "brand": "Trane",
      "model": "Commercial / Packaged",
      "code": "HC / HP",
      "symptom": "สวิตช์ป้องกันแรงดันสูง (High Pressure Cutout) ทำงาน",
      "fix": "ล้างคอยล์ร้อน ตรวจพัดลมระบายความร้อน และตรวจน้ำยาเกิน",
      "check": "วัดแรงดัน High Side และสิ่งกีดขวางหน้าคอยล์",
      "repair": "ล้างแผงและปรับปริมาณน้ำยา"
    },
    {
      "id": "Trane-4",
      "brand": "Trane",
      "model": "Commercial / Packaged",
      "code": "LC / LP",
      "symptom": "สวิตช์ป้องกันแรงดันต่ำ (Low Pressure Cutout) ทำงาน",
      "fix": "ตรวจรอยรั่วของน้ำยา เซอร์วิสวาล์ว และตัวกรอง",
      "check": "วัดแรงดัน Low Side และตรวจแฟร์นัท",
      "repair": "ซ่อมจุดรั่ว แวคคั่มเติมน้ำยา"
    }
  ],
  "Fujitsu": [
    {
      "id": "Fujitsu-0",
      "brand": "Fujitsu",
      "model": "Nocria / Inverter (LED)",
      "code": "ไฟ Timer กระพริบ 1 ครั้ง",
      "symptom": "เซ็นเซอร์อุณหภูมิห้อง (Room Thermistor) ผิดปกติ",
      "fix": "ตรวจปลั๊กและวัดค่าความต้านทานเซ็นเซอร์ห้อง",
      "check": "ตรวจสายขาด/หนูกัดบนบอร์ด Indoor",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Fujitsu-1",
      "brand": "Fujitsu",
      "model": "Nocria / Inverter (LED)",
      "code": "ไฟ Timer กระพริบ 2 ครั้ง",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็น (Heat Exchanger) ผิดปกติ",
      "fix": "วัดค่า R เซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ",
      "check": "ตรวจจุดยึดกระเปาะเซ็นเซอร์",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อคอยล์เย็น"
    },
    {
      "id": "Fujitsu-2",
      "brand": "Fujitsu",
      "model": "Nocria / Inverter (LED)",
      "code": "ไฟ Timer กระพริบ 5 ครั้ง",
      "symptom": "มอเตอร์พัดลมคอยล์เย็นผิดปกติ",
      "fix": "ตรวจการหมุนใบพัด สัญญาณ FG และไฟเลี้ยง DC",
      "check": "ตรวจฝุ่นเกาะใบพัดและขั้วต่อ",
      "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"
    },
    {
      "id": "Fujitsu-3",
      "brand": "Fujitsu",
      "model": "Nocria / Inverter (LED)",
      "code": "ไฟ Timer กระพริบ 6 ครั้ง",
      "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง",
      "fix": "ตรวจสายเชื่อมต่อและรีเซ็ตไฟเมน",
      "check": "วัดไฟสื่อสารและฟิวส์",
      "repair": "ซ่อมสายสัญญาณ/บอร์ด"
    },
    {
      "id": "Fujitsu-4",
      "brand": "Fujitsu",
      "model": "Nocria / Inverter (LED)",
      "code": "ไฟ Timer กระพริบ 8 ครั้ง",
      "symptom": "กระแสเกิน / วงจร Inverter Outdoor ผิดปกติ",
      "fix": "ตรวจฉนวนคอมเพรสเซอร์ การระบายความร้อน และ IPM",
      "check": "วัดกระแสรันและแรงดันไฟบ้าน",
      "repair": "ตรวจแยกบอร์ด Outdoor กับคอมเพรสเซอร์"
    }
  ],
  "Sanden": [
    {
      "id": "Sanden-0",
      "brand": "Sanden",
      "model": "Split / Inverter",
      "code": "E1",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องขัดข้อง",
      "fix": "วัดค่า R เซ็นเซอร์ห้องและตรวจขั้วต่อ",
      "check": "ตรวจปลั๊กบนบอร์ดคอยล์เย็น",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Sanden-1",
      "brand": "Sanden",
      "model": "Split / Inverter",
      "code": "E3",
      "symptom": "รอบพัดลมคอยล์เย็นผิดปกติ",
      "fix": "ตรวจใบพัด มอเตอร์ และสัญญาณรอบ",
      "check": "ตรวจสิ่งกีดขวางและไฟเลี้ยง",
      "repair": "เปลี่ยนมอเตอร์พัดลมหรือบอร์ด"
    },
    {
      "id": "Sanden-2",
      "brand": "Sanden",
      "model": "Split / Inverter",
      "code": "E6",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ตรวจสายสัญญาณและจุดต่อขั้ว",
      "check": "วัดไฟสื่อสารและฟิวส์",
      "repair": "ย้ำขั้วต่อ/เปลี่ยนสาย"
    },
    {
      "id": "Sanden-3",
      "brand": "Sanden",
      "model": "Split / Inverter",
      "code": "P4",
      "symptom": "โมดูล Inverter / คอมเพรสเซอร์ป้องกันความร้อนสูง",
      "fix": "ล้างคอยล์ร้อน ตรวจน้ำยาและซิลิโคน IPM",
      "check": "วัดกระแสและอุณหภูมิท่อ",
      "repair": "แก้การระบายความร้อน/ตรวจบอร์ด"
    }
  ],
  "Bosch": [
    {
      "id": "Bosch-0",
      "brand": "Bosch",
      "model": "Climate Inverter",
      "code": "E1",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "วัดค่า R เซ็นเซอร์ห้องและตรวจปลั๊ก",
      "check": "ตรวจสายไฟและขั้วต่อ Indoor",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Bosch-1",
      "brand": "Bosch",
      "model": "Climate Inverter",
      "code": "E6",
      "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง",
      "fix": "ตรวจสายสัญญาณและจุดต่อ",
      "check": "วัดไฟสื่อสารและฟิวส์บอร์ด",
      "repair": "ซ่อมสายสัญญาณ/บอร์ด"
    },
    {
      "id": "Bosch-2",
      "brand": "Bosch",
      "model": "Climate Inverter",
      "code": "P0",
      "symptom": "กระแสเกิน / IPM โอเวอร์โหลด",
      "fix": "ล้างคอยล์ร้อน ตรวจน้ำยาและฉนวนคอมเพรสเซอร์",
      "check": "วัดกระแสและแรงดันระบบ",
      "repair": "ตรวจบอร์ด Inverter/คอมเพรสเซอร์"
    },
    {
      "id": "Bosch-3",
      "brand": "Bosch",
      "model": "Climate Inverter",
      "code": "P1",
      "symptom": "แรงดันไฟตกหรือไฟเกิน",
      "fix": "ตรวจระบบไฟอาคารและเบรกเกอร์",
      "check": "วัดไฟ L-N ขณะรัน",
      "repair": "แก้ระบบไฟ/ใช้ตัวปรับแรงดัน"
    }
  ],
  "Aux": [
    {
      "id": "Aux-0",
      "brand": "Aux",
      "model": "Inverter / Wall",
      "code": "E1",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ",
      "fix": "วัดค่า R เซ็นเซอร์ห้องและตรวจปลั๊ก",
      "check": "ตรวจสายไฟและจุดต่อบอร์ด",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Aux-1",
      "brand": "Aux",
      "model": "Inverter / Wall",
      "code": "E2",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ",
      "fix": "ตรวจน้ำแข็งเกาะแผงและวัดค่า R เซ็นเซอร์",
      "check": "ตรวจปลั๊กบนบอร์ด Indoor",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อ"
    },
    {
      "id": "Aux-2",
      "brand": "Aux",
      "model": "Inverter / Wall",
      "code": "E6",
      "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง",
      "fix": "ตรวจสายสัญญาณและจุดต่อ",
      "check": "วัดไฟสื่อสารและฟิวส์",
      "repair": "ย้ำขั้วต่อ/เปลี่ยนสาย"
    },
    {
      "id": "Aux-3",
      "brand": "Aux",
      "model": "Inverter / Wall",
      "code": "P4",
      "symptom": "ป้องกันคอมเพรสเซอร์ / โมดูล Inverter",
      "fix": "ล้างคอยล์ร้อน ตรวจน้ำยาและ IPM",
      "check": "วัดกระแสและอุณหภูมิท่อ",
      "repair": "แก้การระบายความร้อน/ตรวจบอร์ด"
    }
  ],
  "Colt": [
    {
      "id": "Colt-0",
      "brand": "Colt",
      "model": "Split / Inverter",
      "code": "F1",
      "symptom": "เซ็นเซอร์อุณหภูมิห้องขัดข้อง",
      "fix": "วัดค่า R เซ็นเซอร์ห้องและตรวจขั้วต่อ",
      "check": "ตรวจสายไฟคอยล์เย็น",
      "repair": "เปลี่ยนเซ็นเซอร์ห้อง"
    },
    {
      "id": "Colt-1",
      "brand": "Colt",
      "model": "Split / Inverter",
      "code": "F2",
      "symptom": "เซ็นเซอร์ท่อคอยล์เย็นขัดข้อง",
      "fix": "วัดค่า R เซ็นเซอร์ท่อและล้างแผง",
      "check": "ตรวจน้ำแข็งเกาะแผง",
      "repair": "เปลี่ยนเซ็นเซอร์ท่อ"
    },
    {
      "id": "Colt-2",
      "brand": "Colt",
      "model": "Split / Inverter",
      "code": "E6",
      "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง",
      "fix": "ตรวจสายสัญญาณและจุดต่อขั้ว",
      "check": "วัดไฟสื่อสารและฟิวส์",
      "repair": "ซ่อมสายสัญญาณ/บอร์ด"
    }
  ]
};

const ERROR_CODES = [{"id": "Daikin-0", "brand": "Daikin", "model": "FTKC / FTVS Inverter", "code": "U0", "symptom": "ขาดแคลนสารทำความเย็น / แรงดันตกผิดปกติ", "fix": "ซ่อมจุดรั่ว แวคคั่ม และเติมน้ำยาตามน้ำหนัก (ตรวจเซ็นเซอร์ท่อ)", "check": "ตรวจแรงดันน้ำยาและหาจุดรั่วตามแฟร์นัท/คอยล์", "repair": "ซ่อมจุดรั่ว แวคคั่ม และเติมน้ำยาตามน้ำหนัก"}, {"id": "Daikin-1", "brand": "Daikin", "model": "FTKC / FTVS Inverter", "code": "U2", "symptom": "แรงดันไฟตกหรือไฟกระชาก (Voltage Drop)", "fix": "แก้ระบบไฟบ้าน/เบรกเกอร์ ตรวจบอร์ดอินเวอร์เตอร์ (ตรวจสายไฟหลวม)", "check": "วัดไฟเมนขณะคอมเพรสเซอร์เดิน", "repair": "แก้ระบบไฟบ้าน/เบรกเกอร์ ตรวจบอร์ดอินเวอร์เตอร์"}, {"id": "Daikin-2", "brand": "Daikin", "model": "FTKC / FTVS Inverter", "code": "U4", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนล้มเหลว", "fix": "ซ่อมสายสัญญาณหรือเปลี่ยนบอร์ด (ตรวจจุดต่อสายกลางทาง)", "check": "ตรวจสายเชื่อมต่อ 1-2-3 และฟิวส์บอร์ด", "repair": "ซ่อมสายสัญญาณหรือเปลี่ยนบอร์ด"}, {"id": "Daikin-3", "brand": "Daikin", "model": "FTKC / FTVS Inverter", "code": "A6", "symptom": "มอเตอร์พัดลมคอยล์เย็นติดขัดหรือเสีย", "fix": "เปลี่ยนมอเตอร์พัดลมคอยล์เย็น (ล้างฝุ่นเกาะใบพัด)", "check": "หมุนใบพัด ตรวจไฟเลี้ยง DC และสัญญาณรอบ", "repair": "เปลี่ยนมอเตอร์พัดลมคอยล์เย็น"}, {"id": "Daikin-4", "brand": "Daikin", "model": "FTKC / FTVS Inverter", "code": "L5", "symptom": "กระแสเกินชั่วขณะ / คอมเพรสเซอร์อินเวอร์เตอร์ล็อก", "fix": "ตรวจ IPM และคอมเพรสเซอร์ เปลี่ยนตัวที่เสีย (ตรวจการระบายความร้อน)", "check": "วัดค่าขดลวด U-V-W และฉนวนลงกราวด์", "repair": "ตรวจ IPM และคอมเพรสเซอร์ เปลี่ยนตัวที่เสีย"}, {"id": "Daikin-5", "brand": "Daikin", "model": "FTKC / FTVS Inverter", "code": "H9", "symptom": "เซ็นเซอร์อุณหภูมิภายนอก (Outdoor Air) เสีย", "fix": "เปลี่ยนเซ็นเซอร์ Outdoor (ตรวจขั้วต่อบอร์ด)", "check": "วัดค่าความต้านทานเซ็นเซอร์ภายนอก", "repair": "เปลี่ยนเซ็นเซอร์ Outdoor"}, {"id": "Daikin-6", "brand": "Daikin", "model": "FTKC / FTVS / SkyAir", "code": "A1", "symptom": "บอร์ด Indoor PCB ผิดปกติ", "fix": "เปลี่ยนบอร์ด Indoor PCB", "check": "ตรวจไฟเลี้ยงและรีเซ็ตระบบ เปลี่ยนบอร์ด Indoor หากค้าง", "repair": "ตรวจความชื้นและฟิวส์บนบอร์ดคอยล์เย็น"}, {"id": "Daikin-7", "brand": "Daikin", "model": "FTKC / FTVS / SkyAir", "code": "A5", "symptom": "ป้องกันน้ำแข็งเกาะคอยล์เย็น / ความร้อนสูง (High Temp)", "fix": "ล้างแผงคอยล์เย็นและเช็กน้ำยา", "check": "ล้างคอยล์เย็น ตรวจฟิลเตอร์ และตรวจระดับน้ำยา", "repair": "เช็กพัดลมคอยล์เย็นและเซ็นเซอร์ท่อ"}, {"id": "Daikin-8", "brand": "Daikin", "model": "SkyAir / VRV", "code": "E1", "symptom": "แผงวงจรควบคุม (PCB) คอยล์ร้อนผิดปกติ", "fix": "ซ่อม/เปลี่ยนบอร์ดควบคุมคอยล์ร้อน", "check": "ตรวจไฟตกไฟกระชาก ความชื้น และรอยไหม้บนบอร์ด Outdoor", "repair": "ตรวจจุดต่อสายไฟและอุปกรณ์ป้องกันบนบอร์ด"}, {"id": "Daikin-9", "brand": "Daikin", "model": "SkyAir / VRV", "code": "E3", "symptom": "สวิตช์แรงดันสูง (HPS) ทำงาน", "fix": "ระบายน้ำยาส่วนเกิน/ล้างคอยล์ร้อน", "check": "ล้างคอยล์ร้อน ตรวจพัดลม และตรวจน้ำยาเกิน", "repair": "วัดแรงดัน High Side และตรวจสิ่งกีดขวาง"}, {"id": "Daikin-10", "brand": "Daikin", "model": "SkyAir / VRV", "code": "E4", "symptom": "สวิตช์แรงดันต่ำ (LPS) ทำงาน", "fix": "ซ่อมจุดรั่ว แวคคั่มเติมน้ำยา", "check": "ตรวจรอยรั่วของน้ำยา วาล์วเปิดไม่สุด และตัวกรอง", "repair": "วัดแรงดัน Low Side และตรวจแฟร์นัท"}, {"id": "Daikin-11", "brand": "Daikin", "model": "SkyAir / VRV", "code": "E5", "symptom": "คอมเพรสเซอร์ Inverter โอเวอร์โหลด / สตาร์ทล้มเหลว", "fix": "ตรวจแยกบอร์ดกับคอมเพรสเซอร์", "check": "วัดฉนวนคอมเพรสเซอร์ ตรวจ IPM และแรงดันไฟ", "repair": "ตรวจกระแสขณะสตาร์ทและสาย U-V-W"}, {"id": "Daikin-12", "brand": "Daikin", "model": "SkyAir / VRV", "code": "E7", "symptom": "มอเตอร์พัดลมคอยล์ร้อนผิดปกติ", "fix": "เปลี่ยนมอเตอร์พัดลม Outdoor", "check": "ตรวจใบพัดลม ไฟเลี้ยง DC และขั้วต่อ", "repair": "หมุนใบพัดและตรวจสัญญาณรอบพัดลม"}, {"id": "Daikin-13", "brand": "Daikin", "model": "SkyAir / VRV", "code": "F3", "symptom": "อุณหภูมิท่อ Discharge สูงผิดปกติ", "fix": "แก้ไขระบบน้ำยาและตรวจ EEV", "check": "ตรวจน้ำยาขาด/อุดตัน และวาล์วขยาย", "repair": "วัดอุณหภูมิท่อ Discharge และแรงดัน"}, {"id": "Daikin-14", "brand": "Daikin", "model": "SkyAir / VRV", "code": "H3", "symptom": "สวิตช์แรงดันสูงผิดปกติ", "fix": "เปลี่ยน HPS หรือบอร์ด Outdoor", "check": "ตรวจสัญญาณ HPS และสายเชื่อมต่อ", "repair": "วัดความต่อเนื่องสวิตช์แรงดันสูง"}, {"id": "Daikin-15", "brand": "Daikin", "model": "SkyAir / VRV", "code": "H6", "symptom": "เซ็นเซอร์ตรวจจับตำแหน่งคอมเพรสเซอร์ผิดปกติ", "fix": "ซ่อม/เปลี่ยนบอร์ด Inverter", "check": "ตรวจสายสัญญาณและวงจรขับคอมเพรสเซอร์", "repair": "ตรวจบอร์ด Inverter และขั้วต่อ"}, {"id": "Daikin-16", "brand": "Daikin", "model": "SkyAir / VRV", "code": "J3", "symptom": "เซ็นเซอร์ท่อ Discharge ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ Discharge", "check": "วัดค่า R เซ็นเซอร์ Discharge และตรวจปลั๊ก", "repair": "เช็กคราบความชื้นและสายขาด"}, {"id": "Daikin-17", "brand": "Daikin", "model": "SkyAir / VRV", "code": "J6", "symptom": "เซ็นเซอร์คอยล์เย็น (Heat Exchanger) ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์คอยล์เย็น", "check": "วัดค่า R เซ็นเซอร์คอยล์เย็น", "repair": "ตรวจจุดเสียบบนบอร์ด Indoor"}, {"id": "Daikin-18", "brand": "Daikin", "model": "SkyAir / VRV", "code": "L8", "symptom": "กระแสคอมเพรสเซอร์เกิน (Thermal / CT)", "fix": "แก้สาเหตุโอเวอร์โหลด/เปลี่ยนบอร์ด", "check": "ตรวจกระแสรัน การระบายความร้อน และระบบไฟ", "repair": "วัดกระแสและตรวจวงจร CT บนบอร์ด"}, {"id": "Daikin-19", "brand": "Daikin", "model": "SkyAir / VRV", "code": "P4", "symptom": "เซ็นเซอร์ Fin / Heat Sink ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ Fin", "check": "วัดค่า R เซ็นเซอร์ระบายความร้อน Inverter", "repair": "ตรวจปลั๊กและซิลิโคนระบายความร้อน"}, {"id": "Daikin-20", "brand": "Daikin", "model": "SkyAir / VRV", "code": "U5", "symptom": "การสื่อสารระหว่างรีโมทและบอร์ด Indoor ขัดข้อง", "fix": "เปลี่ยนสายหรือรีโมท/บอร์ด", "check": "ตรวจสายรีโมท/สัญญาณรบกวน และรีเซ็ตระบบ", "repair": "ตรวจจุดต่อสายและตัวรับสัญญาณ"}, {"id": "Daikin-21", "brand": "Daikin", "model": "SkyAir / VRV", "code": "U7", "symptom": "การสื่อสารระหว่าง Indoor / Outdoor / BS Unit ผิดปกติ", "fix": "แก้ไขระบบสื่อสารตามคู่มือ", "check": "ตรวจสายสื่อสารและแอดเดรสระบบ", "repair": "ตรวจไฟเลี้ยงและจุดต่อร่วม"}, {"id": "Daikin-upd-R32-01", "brand": "Daikin", "model": "FTKM / FTKC R32 Inverter", "code": "U0 (R32)", "symptom": "ตรวจพบแรงดันน้ำยาตก / ขาดสารทำความเย็น R32", "fix": "ตรวจแฟร์นัท คอยล์เย็น-คอยล์ร้อน แวคคั่มและเติมน้ำยา R32 ตามน้ำหนัก", "check": "วัดแรงดันสมดุลและตรวจรอยรั่วด้วยน้ำยาฟองสบู่/เครื่องตรวจรั่ว", "repair": "ซ่อมจุดรั่ว แวคคั่มลึก และชั่งน้ำหนักเติม R32"}, {"id": "Daikin-upd-R32-02", "brand": "Daikin", "model": "FTKM / FTKC R32 Inverter", "code": "A6 (BLDC)", "symptom": "มอเตอร์พัดลมคอยล์เย็น BLDC หมุนสะดุดหรือรอบไม่ขึ้น", "fix": "ถอดตรวจฝุ่นเกาะใบพัด ตรวจปลั๊กมอเตอร์และไฟเลี้ยง DC", "check": "หมุนใบพัดด้วยมือ วัดไฟเลี้ยงและสัญญาณรอบบนบอร์ด Indoor", "repair": "เปลี่ยนมอเตอร์พัดลมคอยล์เย็นหรือบอร์ด Indoor"}, {"id": "Mitsubishi Electric-0", "brand": "Mitsubishi Electric", "model": "MSZ-KP / MSY-GN (LED)", "code": "ไฟกระพริบ 1 ครั้ง (หยุด 2.5 วิ)", "symptom": "เซ็นเซอร์อุณหภูมิห้อง (Room Sensor) ขัดข้อง", "fix": "เปลี่ยนเซ็นเซอร์อุณหภูมิห้องแท้ (ตรวจสายไฟขาดหรือหลวม)", "check": "วัดค่า R เซ็นเซอร์ห้องและตรวจปลั๊กบนบอร์ด Indoor", "repair": "เปลี่ยนเซ็นเซอร์อุณหภูมิห้องแท้"}, {"id": "Mitsubishi Electric-1", "brand": "Mitsubishi Electric", "model": "MSZ-KP / MSY-GN (LED)", "code": "ไฟกระพริบ 2 ครั้ง", "symptom": "เซ็นเซอร์ท่อคอยล์เย็น (Pipe Sensor) ขัดข้อง", "fix": "เปลี่ยนเซ็นเซอร์ท่อคอยล์เย็น (ตรวจน้ำแข็งเกาะแผง)", "check": "วัดค่า R เซ็นเซอร์ท่อคอยล์เย็น", "repair": "เปลี่ยนเซ็นเซอร์ท่อคอยล์เย็น"}, {"id": "Mitsubishi Electric-2", "brand": "Mitsubishi Electric", "model": "MSZ-KP / MSY-GN (LED)", "code": "ไฟกระพริบ 3 ครั้ง", "symptom": "เซ็นเซอร์คอยล์ร้อน / ท่อ Outdoor ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ฝั่ง Outdoor (ตรวจคราบน้ำ/สนิม)", "check": "ตรวจสายเซ็นเซอร์คอยล์ร้อนและขั้วต่อ", "repair": "เปลี่ยนเซ็นเซอร์ฝั่ง Outdoor"}, {"id": "Mitsubishi Electric-3", "brand": "Mitsubishi Electric", "model": "MSZ-KP / MSY-GN (LED)", "code": "ไฟกระพริบ 5 ครั้ง", "symptom": "ปั๊มน้ำทิ้งขัดข้อง / ลูกลอยค้าง (รุ่นมีปั๊ม)", "fix": "ล้างถาด/ปั๊มน้ำทิ้ง หรือเปลี่ยนลูกลอย (ตรวจระดับท่อน้ำทิ้ง)", "check": "ทดสอบระบบระบายน้ำและสวิตช์ลูกลอย", "repair": "ล้างถาด/ปั๊มน้ำทิ้ง หรือเปลี่ยนลูกลอย"}, {"id": "Mitsubishi Electric-4", "brand": "Mitsubishi Electric", "model": "MSZ-KP / MSY-GN (LED)", "code": "ไฟกระพริบ 6 ครั้ง", "symptom": "การสื่อสาร Indoor–Outdoor ผิดปกติ", "fix": "ย้ำขั้วต่อและเปลี่ยนสายสัญญาณ (ตรวจบอร์ดสื่อสาร)", "check": "ตรวจสาย S1-S2-S3 และแรงดันไฟสื่อสาร", "repair": "ย้ำขั้วต่อและเปลี่ยนสายสัญญาณ"}, {"id": "Mitsubishi Electric-5", "brand": "Mitsubishi Electric", "model": "MSZ-KP / MSY-GN (LED)", "code": "ไฟกระพริบ 14 ครั้ง", "symptom": "บอร์ด Indoor ผิดปกติ (EEPROM / วงจรหลัก)", "fix": "เปลี่ยนบอร์ด Indoor (ตรวจไฟกระชาก)", "check": "รีเซ็ตไฟเมน ตรวจภาคจ่ายไฟบอร์ด", "repair": "เปลี่ยนบอร์ด Indoor"}, {"id": "Mitsubishi Electric-6", "brand": "Mitsubishi Electric", "model": "Mr. Slim / Wired", "code": "E0", "symptom": "รับ-ส่งสัญญาณรีโมทกับบอร์ด Indoor ขัดข้อง", "fix": "เปลี่ยนรีโมทหรือบอร์ด Indoor", "check": "ตรวจสายส่งสัญญาณและทดลองรีโมทสำรอง", "repair": "ตรวจจุดต่อ CN และสัญญาณรบกวน"}, {"id": "Mitsubishi Electric-7", "brand": "Mitsubishi Electric", "model": "Mr. Slim / Wired", "code": "E3 / E4 / E5", "symptom": "การส่งสัญญาณรีโมทและบอร์ด Indoor ผิดปกติ", "fix": "ซ่อมสายสัญญาณ/บอร์ด", "check": "ตรวจสายสัญญาณรบกวนและรีเซ็ตไฟเมน", "repair": "ตรวจจุดต่อสายและบอร์ดสื่อสาร"}, {"id": "Mitsubishi Electric-8", "brand": "Mitsubishi Electric", "model": "Mr. Slim / Wired", "code": "E6 / E7 / E8 / E9", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ย้ำขั้วต่อ/เปลี่ยนสายสัญญาณ", "check": "ตรวจสายเชื่อมต่อ 3 เส้นและขั้วต่อหลวม", "repair": "วัดไฟ DC สื่อสารและฟิวส์บอร์ด"}, {"id": "Mitsubishi Electric-9", "brand": "Mitsubishi Electric", "model": "Mr. Slim / Wired", "code": "EA / Eb", "symptom": "ต่อสาย Indoor–Outdoor ผิด หรือจำนวนเครื่องเกิน", "fix": "เดินสายใหม่ให้ถูกต้อง", "check": "ตรวจลำดับสายไฟและจำนวนเครื่องต่อระบบ", "repair": "ตรวจจุดต่อ S1-S2-S3"}, {"id": "Mitsubishi Electric-10", "brand": "Mitsubishi Electric", "model": "Mr. Slim / Wired", "code": "EC", "symptom": "Startup Time Over / เริ่มระบบเกินเวลา", "fix": "ตรวจสอบระบบตามคู่มือรุ่น", "check": "รีเซ็ตไฟเมน ตรวจแรงดันและวาล์ว", "repair": "ตรวจการทำงานคอยล์ร้อนและเซ็นเซอร์"}, {"id": "Mitsubishi Electric-11", "brand": "Mitsubishi Electric", "model": "Mr. Slim / Wired", "code": "Ed", "symptom": "Serial Communication Error (Outdoor)", "fix": "ซ่อม/เปลี่ยนบอร์ด Outdoor", "check": "ตรวจสาย CN4 และขั้วต่อบอร์ด Outdoor", "repair": "ตรวจคราบความชื้นและสายหลวม"}, {"id": "Mitsubishi Electric-12", "brand": "Mitsubishi Electric", "model": "Mr. Slim / Wired", "code": "P1", "symptom": "เซ็นเซอร์อุณหภูมิลมกลับ (RT1) ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ RT1", "check": "วัดค่า R เทียบตารางอุณหภูมิ", "repair": "ตรวจปลั๊กเซ็นเซอร์บนบอร์ด"}, {"id": "Mitsubishi Electric-13", "brand": "Mitsubishi Electric", "model": "Mr. Slim / Wired", "code": "P2", "symptom": "เซ็นเซอร์ท่อคอยล์เย็น (RT2) ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ RT2", "check": "วัดค่า R เทียบตารางอุณหภูมิ", "repair": "ตรวจตำแหน่งแนบท่อ"}, {"id": "Mitsubishi Electric-14", "brand": "Mitsubishi Electric", "model": "Mr. Slim / Wired", "code": "P4", "symptom": "เซ็นเซอร์น้ำทิ้ง (Drain Sensor) ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์น้ำทิ้ง", "check": "วัดค่า R และตรวจขั้วต่อ", "repair": "ตรวจถาดน้ำทิ้งและสายไฟ"}, {"id": "Mitsubishi Electric-15", "brand": "Mitsubishi Electric", "model": "Mr. Slim / Wired", "code": "P5", "symptom": "ปั๊มน้ำทิ้งขัดข้อง / ลูกลอยทำงาน", "fix": "เปลี่ยนปั๊มน้ำทิ้งหรือบอร์ด", "check": "ล้างปั๊มน้ำทิ้ง ตรวจระดับน้ำและฮีตเตอร์", "repair": "วัดความต้านทานเซ็นเซอร์น้ำทิ้ง"}, {"id": "Mitsubishi Electric-16", "brand": "Mitsubishi Electric", "model": "Mr. Slim / Wired", "code": "P6", "symptom": "ป้องกันน้ำแข็งเกาะคอยล์เย็น (Freeze/Overheat)", "fix": "ล้างแอร์และเช็กน้ำยา", "check": "ล้างฟิลเตอร์/คอยล์เย็น ตรวจพัดลมและน้ำยา", "repair": "วัดแรงดันและตรวจการไหลของลม"}, {"id": "Mitsubishi Electric-17", "brand": "Mitsubishi Electric", "model": "Mr. Slim / Wired", "code": "P8", "symptom": "อุณหภูมิท่อ/ระบบคอยล์ร้อนผิดปกติ", "fix": "แก้ไขจุดต่อ/เปลี่ยนเซ็นเซอร์", "check": "ตรวจวาล์วปิด-เปิด สายไฟ และเซ็นเซอร์", "repair": "ตรวจการต่อท่อร่วมในระบบ Multi"}, {"id": "Mitsubishi Electric-18", "brand": "Mitsubishi Electric", "model": "Mr. Slim / Wired", "code": "U2", "symptom": "เซ็นเซอร์เปลือกคอมเพรสเซอร์ (TH32) / ความร้อนสูง", "fix": "แก้ไขระบบน้ำยา/เปลี่ยนเซ็นเซอร์", "check": "ตรวจน้ำยาและการระบายความร้อน Outdoor", "repair": "วัดค่า R เซ็นเซอร์และกระแส"}, {"id": "ME-upd-01", "brand": "Mitsubishi Electric", "model": "MSZ-KP / MSY-GR Inverter", "code": "LED 1 ครั้ง (ห้อง)", "symptom": "เซ็นเซอร์อุณหภูมิห้อง (RT12) ขาด/ช็อต หรือค่าเพี้ยน", "fix": "ตรวจปลั๊ก CN บนบอร์ด Indoor และวัดค่าความต้านทานเทียบตาราง", "check": "ตรวจสายขาดจากหนูกัดและคราบความชื้นที่ขั้วต่อ", "repair": "เปลี่ยนเซ็นเซอร์อุณหภูมิห้องแท้"}, {"id": "ME-upd-02", "brand": "Mitsubishi Electric", "model": "MSZ-KP / MSY-GR Inverter", "code": "LED 6 ครั้ง (สื่อสาร)", "symptom": "การสื่อสารระหว่าง Indoor–Outdoor ขาดหาย", "fix": "ย้ำขั้วต่อ S1-S2-S3 ตรวจสายไฟกลางทางและฟิวส์บอร์ด", "check": "วัดแรงดันไฟสื่อสารและตรวจรอยไหม้บนบอร์ด", "repair": "เปลี่ยนสายสัญญาณหรือซ่อมบอร์ดสื่อสาร"}, {"id": "Mitsubishi Heavy Duty-0", "brand": "Mitsubishi Heavy Duty", "model": "SRH19,25XX", "code": "Timer ค้าง / RUN กระพริบ 1 ครั้ง", "symptom": "เซ็นเซอร์วัดอุณหภูมิที่คอยล์เย็น (กระเปาะแนบคอยล์) ผิดปกติ", "fix": "ถอดแผงหน้ากาก ตรวจจุดเสียบสายและเปลี่ยนเซ็นเซอร์ท่อ (ตรวจสายไฟหนูกัดและคราบความชื้นบนบอร์ด)", "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อคอยล์เย็นและตรวจขั้วต่อ", "repair": "ถอดแผงหน้ากาก ตรวจจุดเสียบสายและเปลี่ยนเซ็นเซอร์ท่อ"}, {"id": "Mitsubishi Heavy Duty-1", "brand": "Mitsubishi Heavy Duty", "model": "SRH19,25XX", "code": "Timer ค้าง / RUN กระพริบ 2 ครั้ง", "symptom": "เซ็นเซอร์วัดอุณหภูมิลมกลับ (เซ็นเซอร์หัวไม้ขีด) ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ลมกลับและทดสอบการทำงาน (ตรวจตำแหน่งคลิปยึดเซ็นเซอร์ไม่ให้หลุด)", "check": "วัดค่าความต้านทานเซ็นเซอร์ลมกลับเทียบตารางรุ่น", "repair": "เปลี่ยนเซ็นเซอร์ลมกลับและทดสอบการทำงาน"}, {"id": "Mitsubishi Heavy Duty-2", "brand": "Mitsubishi Heavy Duty", "model": "SRH19,25XX", "code": "Timer ค้าง / RUN กระพริบ 6 ครั้ง", "symptom": "มอเตอร์พัดลมคอยล์เย็น หรือแผงวงจรคอยล์เย็นเสีย", "fix": "ถอดเช็กมอเตอร์พัดลม/บอร์ด เปลี่ยนตัวที่เสีย (ตรวจลูกปืนและฝุ่นสะสมบนกรงกระรอก)", "check": "หมุนใบพัดด้วยมือ ตรวจสัญญาณ FG และไฟเลี้ยงมอเตอร์", "repair": "ถอดเช็กมอเตอร์พัดลม/บอร์ด เปลี่ยนตัวที่เสีย"}, {"id": "Mitsubishi Heavy Duty-3", "brand": "Mitsubishi Heavy Duty", "model": "SRH19,25XX", "code": "Timer กระพริบ 2 / RUN ค้าง", "symptom": "น้ำยาน้อย, เซ็นเซอร์ดิสชาร์จเสีย หรือเซอร์วิสวาล์วเปิดไม่สุด", "fix": "เปิดเซอร์วิสวาล์วให้สุด ตรวจรอยรั่ว แวคคั่มเติมน้ำยา (ตรวจค่าเซ็นเซอร์ท่อ Discharge)", "check": "เช็กแรงดันระบบ ตรวจวาล์วทางดูด-ทางจ่าย และเซ็นเซอร์", "repair": "เปิดเซอร์วิสวาล์วให้สุด ตรวจรอยรั่ว แวคคั่มเติมน้ำยา"}, {"id": "Mitsubishi Heavy Duty-4", "brand": "Mitsubishi Heavy Duty", "model": "SRH19,25XX", "code": "Timer กระพริบ 6 / RUN ค้าง", "symptom": "แผง Supply เสีย, สายสัญญาณเสีย หรือแผงวงจรเสีย", "fix": "ย้ำขั้วต่อ เปลี่ยนสายสัญญาณ หรือซ่อม/เปลี่ยนบอร์ด (ตรวจจุดต่อสายกลางทางและคราบออกไซด์)", "check": "วัดไฟ AC/DC ขั้วต่อระหว่าง Indoor-Outdoor และฟิวส์", "repair": "ย้ำขั้วต่อ เปลี่ยนสายสัญญาณ หรือซ่อม/เปลี่ยนบอร์ด"}, {"id": "Mitsubishi Heavy Duty-5", "brand": "Mitsubishi Heavy Duty", "model": "SRH19,25XX", "code": "Timer กระพริบ 1 / RUN กระพริบตลอด", "symptom": "เซ็นเซอร์วัดอุณหภูมิ Outdoor เสีย (LED Outdoor ไม่สว่าง)", "fix": "เปลี่ยนเซ็นเซอร์ Outdoor และทดสอบรัน (ตรวจสายไฟภายนอกโดนแดดกรอบหรือขาด)", "check": "วัดค่า R เซ็นเซอร์ภายนอกและตรวจปลั๊กเสียบบอร์ด", "repair": "เปลี่ยนเซ็นเซอร์ Outdoor และทดสอบรัน"}, {"id": "Mitsubishi Heavy Duty-6", "brand": "Mitsubishi Heavy Duty", "model": "SRH19,25XX", "code": "Timer กระพริบ 2 / RUN กระพริบตลอด", "symptom": "เซ็นเซอร์วัดอุณหภูมิที่แผงคอนเดนเซอร์เสีย (LED Outdoor ไม่สว่าง)", "fix": "เปลี่ยนเซ็นเซอร์แผงคอยล์ร้อน (ตรวจคราบน้ำ/สนิมที่ขั้วต่อ)", "check": "วัดค่า R เซ็นเซอร์คอยล์ร้อนและขั้วต่อ", "repair": "เปลี่ยนเซ็นเซอร์แผงคอยล์ร้อน"}, {"id": "Mitsubishi Heavy Duty-7", "brand": "Mitsubishi Heavy Duty", "model": "SRH19,25XX", "code": "Timer กระพริบ 4 / RUN กระพริบตลอด", "symptom": "เซ็นเซอร์ที่ท่อดิสชาร์จเสีย (LED Outdoor ไม่สว่าง)", "fix": "เปลี่ยนเซ็นเซอร์ท่อดิสชาร์จ (ตรวจความร้อนสะสมที่ท่อคอมเพรสเซอร์)", "check": "วัดค่าความต้านทานเซ็นเซอร์ Discharge", "repair": "เปลี่ยนเซ็นเซอร์ท่อดิสชาร์จ"}, {"id": "Mitsubishi Heavy Duty-8", "brand": "Mitsubishi Heavy Duty", "model": "SRK25/35GZ-L1, SRK13/22ZEV-S", "code": "Timer กระพริบ 1 / RUN ค้าง (LED Out = Timer)", "symptom": "Power TR / ภาคจ่ายไฟอินเวอร์เตอร์ผิดปกติ", "fix": "ซ่อมหรือเปลี่ยนบอร์ดภาคจ่ายไฟ / Power TR (ตรวจระบบไฟบ้านและเบรกเกอร์ก่อนจ่ายไฟ)", "check": "ตรวจไฟเลี้ยงภาคจ่ายไฟและรอยไหม้บนบอร์ดคอยล์ร้อน", "repair": "ซ่อมหรือเปลี่ยนบอร์ดภาคจ่ายไฟ / Power TR"}, {"id": "Mitsubishi Heavy Duty-9", "brand": "Mitsubishi Heavy Duty", "model": "SRK25/35GZ-L1, SRK13/22ZEV-S", "code": "Timer กระพริบ 2 / RUN ค้าง (LED Out = Timer)", "symptom": "รันแคป, น้ำยาน้อย, แคปทิ้ว/สแตรนเนอร์ตัน หรือ EEV ปิด", "fix": "ล้าง/เปลี่ยนกรองสแตรนเนอร์ ตรวจ EEV แวคคั่มเติมน้ำยา (ตรวจรอยรั่วตามจุดแฟร์นัท)", "check": "วัดแรงดันและตรวจการไหลของสารทำความเย็น", "repair": "ล้าง/เปลี่ยนกรองสแตรนเนอร์ ตรวจ EEV แวคคั่มเติมน้ำยา"}, {"id": "Mitsubishi Heavy Duty-10", "brand": "Mitsubishi Heavy Duty", "model": "SRK25/35GZ-L1, SRK13/22ZEV-S", "code": "Timer กระพริบ 3 / RUN ค้าง (LED Out = Timer)", "symptom": "แผงวงจร Outdoor เสีย", "fix": "เปลี่ยนบอร์ด Outdoor ตามรหัสรุ่น (ตรวจความชื้นและน้ำเข้ากล่องคอนโทรล)", "check": "ตรวจไฟ DC Bus และสัญญาณควบคุมบนบอร์ดคอยล์ร้อน", "repair": "เปลี่ยนบอร์ด Outdoor ตามรหัสรุ่น"}, {"id": "Mitsubishi Heavy Duty-11", "brand": "Mitsubishi Heavy Duty", "model": "SRK25/35GZ-L1, SRK13/22ZEV-S", "code": "Timer กระพริบ 5 / RUN ค้าง (LED Out = Timer)", "symptom": "แผงวงจร OUT เสีย / วงจรป้องกันทำงาน", "fix": "เปลี่ยนบอร์ดคอยล์ร้อนและทดสอบใหม่ (ตรวจการระบายความร้อนของคอยล์ร้อน)", "check": "ตรวจขั้วต่อเซ็นเซอร์และกระแสโหลดคอยล์ร้อน", "repair": "เปลี่ยนบอร์ดคอยล์ร้อนและทดสอบใหม่"}, {"id": "Mitsubishi Heavy Duty-12", "brand": "Mitsubishi Heavy Duty", "model": "SRK25/35GZ-L1, SRK13/22ZEV-S", "code": "Timer กระพริบ 6 / RUN ค้าง (LED Out = Timer)", "symptom": "ไฟไม่เข้า, สื่อสารระหว่างเครื่องขัดข้อง หรือบอร์ด In/Out เสีย", "fix": "ซ่อมสายสัญญาณ ย้ำหางปลา หรือเปลี่ยนบอร์ดที่เสีย (ตรวจจุดต่อสายกลางทาง)", "check": "ตรวจสายสัญญาณ S1-S2-S3 และไฟเลี้ยงคอยล์ร้อน", "repair": "ซ่อมสายสัญญาณ ย้ำหางปลา หรือเปลี่ยนบอร์ดที่เสีย"}, {"id": "Mitsubishi Heavy Duty-13", "brand": "Mitsubishi Heavy Duty", "model": "SRK25/35GZ-L1, SRK13/22ZEV-S", "code": "Timer กระพริบ 7 / RUN กระพริบ 7 (LED Out = 7)", "symptom": "คอมเพรสเซอร์เสีย (ไฟเขียวกระพริบ = อยู่ฝั่งแฟนคอยล์)", "fix": "เปลี่ยนคอมเพรสเซอร์และฟลัช/แวคคั่มระบบ (หมายเหตุ: รุ่นคอยล์ตัว V แนะนำคุยถอดล้างให้ถี่ขึ้น)", "check": "วัดความต้านทานขดลวดและฉนวนลงกราวด์คอมเพรสเซอร์", "repair": "เปลี่ยนคอมเพรสเซอร์และฟลัช/แวคคั่มระบบ"}, {"id": "Mitsubishi Heavy Duty-14", "brand": "Mitsubishi Heavy Duty", "model": "SRK25/35GZ-L1, SRK13/22ZEV-S", "code": "Timer กระพริบ 2 / RUN กระพริบ 2 (LED Out = 2)", "symptom": "คอมเพรสเซอร์เสีย หรือแผงวงจร OUT เสีย", "fix": "ตรวจแยกบอร์ดกับคอมเพรสเซอร์ เปลี่ยนตัวที่เสีย (ตรวจแรงดันไฟตกขณะคอมเพรสเซอร์เริ่มเดิน)", "check": "ตรวจกระแสสตาร์ทและสัญญาณขับคอมเพรสเซอร์บนบอร์ด", "repair": "ตรวจแยกบอร์ดกับคอมเพรสเซอร์ เปลี่ยนตัวที่เสีย"}, {"id": "MHD-upd-01", "brand": "Mitsubishi Heavy Duty", "model": "SRK-ZSX / ZSP Inverter", "code": "LED Out 3 / E39", "symptom": "อุณหภูมิท่อ Discharge สูงเกินเกณฑ์", "fix": "ตรวจการระบายความร้อนคอยล์ร้อน ปริมาณน้ำยา และเซ็นเซอร์ท่อ", "check": "วัดแรงดัน High Side และอุณหภูมิท่อ Discharge", "repair": "ล้างแผง/แก้จุดรั่ว/เปลี่ยนเซ็นเซอร์ Discharge"}, {"id": "Carrier-0", "brand": "Carrier", "model": "XPower / Inverter", "code": "EC 01 / E1", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจขั้วต่อ)", "check": "วัดค่า R เซ็นเซอร์ห้อง", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Carrier-1", "brand": "Carrier", "model": "XPower / Inverter", "code": "EC 07 / E7", "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ", "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจสิ่งกีดขวาง)", "check": "ตรวจแรงดันและรอบหมุนพัดลม", "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"}, {"id": "Carrier-2", "brand": "Carrier", "model": "XPower / Inverter", "code": "EC 53 / P0", "symptom": "อุณหภูมิโมดูล IPM / คอยล์ร้อนสูงเกิน", "fix": "ทาซิลิโคนระบายความร้อนใหม่ ล้างแผง (ตรวจกระแสคอมเพรสเซอร์)", "check": "ล้างคอยล์ร้อน ตรวจพัดลม Outdoor และซิลิโคน IPM", "repair": "ทาซิลิโคนระบายความร้อนใหม่ ล้างแผง"}, {"id": "Carrier-3", "brand": "Carrier", "model": "XPower / Inverter", "code": "EC 57", "symptom": "กระแสคอมเพรสเซอร์สูงผิดปกติ", "fix": "ตรวจระบบน้ำยาและบอร์ดอินเวอร์เตอร์ (ตรวจไฟบ้าน)", "check": "วัดกระแสและแรงดันน้ำยา", "repair": "ตรวจระบบน้ำยาและบอร์ดอินเวอร์เตอร์"}, {"id": "Carrier-4", "brand": "Carrier", "model": "XPower / Duct / Cassette", "code": "E0", "symptom": "EEPROM บอร์ด Indoor ผิดปกติ", "fix": "เปลี่ยนบอร์ด Indoor", "check": "รีเซ็ตไฟเมนและตรวจบอร์ด Indoor", "repair": "ตรวจไฟเลี้ยงและรอยชื้น"}, {"id": "Carrier-5", "brand": "Carrier", "model": "XPower / Duct / Cassette", "code": "E1", "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง", "fix": "ซ่อมสาย/เปลี่ยนบอร์ด", "check": "ตรวจสายสัญญาณและจุดต่อขั้ว", "repair": "วัดไฟสื่อสาร"}, {"id": "Carrier-6", "brand": "Carrier", "model": "XPower / Duct / Cassette", "code": "E3", "symptom": "รอบพัดลมคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนมอเตอร์/บอร์ด", "check": "ตรวจใบพัด มอเตอร์ และบอร์ด", "repair": "วัดไฟเลี้ยงพัดลม"}, {"id": "Carrier-7", "brand": "Carrier", "model": "XPower / Duct / Cassette", "code": "E4 / E5", "symptom": "เซ็นเซอร์ห้อง (T1) / เซ็นเซอร์ท่อ (T2) ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ที่เสีย", "check": "วัดค่า R เซ็นเซอร์ T1/T2", "repair": "ตรวจปลั๊กบนบอร์ด"}, {"id": "Carrier-8", "brand": "Carrier", "model": "XPower / Duct / Cassette", "code": "EC", "symptom": "ตรวจพบน้ำยารั่ว (Refrigerant Leakage)", "fix": "ซ่อมรั่วและเติมน้ำยา", "check": "ตรวจรอยรั่วตามแฟร์นัทและคอยล์", "repair": "ทดสอบแรงดัน/แวคคั่ม"}, {"id": "Carrier-9", "brand": "Carrier", "model": "XPower / Duct / Cassette", "code": "F1 / F2 / F3", "symptom": "เซ็นเซอร์ Outdoor Ambient / Coil / Discharge ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ที่เสีย", "check": "วัดค่า R เซ็นเซอร์ T4/T3/T5", "repair": "ตรวจขั้วต่อ Outdoor"}, {"id": "Carrier-10", "brand": "Carrier", "model": "XPower / Duct / Cassette", "code": "F4 / F5", "symptom": "EEPROM Outdoor / พัดลม Outdoor ผิดปกติ", "fix": "เปลี่ยนมอเตอร์/บอร์ด", "check": "ตรวจบอร์ดและมอเตอร์พัดลม Outdoor", "repair": "วัดไฟเลี้ยงและรอบพัดลม"}, {"id": "Carrier-11", "brand": "Carrier", "model": "XPower / Duct / Cassette", "code": "P0 / P1 / P2", "symptom": "IPM Fault / แรงดันไฟผิดปกติ / คอมเพรสเซอร์ร้อนจัด", "fix": "แก้ไขระบบไฟ/ระบายความร้อน", "check": "ตรวจไฟบ้าน ล้างคอยล์ร้อน และซิลิโคน IPM", "repair": "วัดกระแสและฉนวนคอมเพรสเซอร์"}, {"id": "Carrier-12", "brand": "Carrier", "model": "XPower / Duct / Cassette", "code": "P4", "symptom": "Inverter Compressor Drive Error", "fix": "ซ่อม/เปลี่ยนบอร์ด Inverter", "check": "ตรวจสาย U-V-W และบอร์ด Inverter", "repair": "วัดค่าขดลวดคอมเพรสเซอร์"}, {"id": "Carrier-upd-01", "brand": "Carrier", "model": "XPower Gold / Color Inverter", "code": "EC 52", "symptom": "อุณหภูมิท่อ Discharge สูงหรือระบายความร้อนไม่ทัน", "fix": "ล้างคอยล์ร้อน ตรวจพัดลม Outdoor และตรวจปริมาณน้ำยา", "check": "วัดกระแสคอมเพรสเซอร์และแรงดันระบบ", "repair": "แก้ไขการระบายความร้อน/ปรับน้ำยาตามสเปก"}, {"id": "LG-0", "brand": "LG", "model": "Dual Inverter", "code": "CH 01", "symptom": "เซ็นเซอร์อุณหภูมิลมกลับ (Indoor Air) ขัดข้อง", "fix": "เปลี่ยนเซ็นเซอร์ลมกลับ (ตรวจปลั๊กบอร์ด)", "check": "วัดค่า R เซ็นเซอร์ห้อง", "repair": "เปลี่ยนเซ็นเซอร์ลมกลับ"}, {"id": "LG-1", "brand": "LG", "model": "Dual Inverter", "code": "CH 05", "symptom": "การสื่อสาร Indoor–Outdoor ขาดหาย", "fix": "ย้ำสายหรือเปลี่ยนบอร์ด (ตรวจไฟเลี้ยง)", "check": "ตรวจสายเชื่อมต่อและขั้วต่อ", "repair": "ย้ำสายหรือเปลี่ยนบอร์ด"}, {"id": "LG-2", "brand": "LG", "model": "Dual Inverter", "code": "CH 06", "symptom": "เซ็นเซอร์ท่อจ่ายคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ท่อ (ตรวจน้ำแข็งเกาะ)", "check": "วัดค่า R เซ็นเซอร์ท่อ", "repair": "เปลี่ยนเซ็นเซอร์ท่อ"}, {"id": "LG-3", "brand": "LG", "model": "Dual Inverter", "code": "CH 21 / CH 32", "symptom": "กระแส DC Peak สูง / Discharge ร้อนจัด", "fix": "แก้ไขระบบน้ำยา/บอร์ดอินเวอร์เตอร์ (ตรวจคอยล์ร้อน)", "check": "ตรวจน้ำยา การอุดตัน และ IPM", "repair": "แก้ไขระบบน้ำยา/บอร์ดอินเวอร์เตอร์"}, {"id": "LG-4", "brand": "LG", "model": "Dual Inverter / Commercial", "code": "CH 02", "symptom": "เซ็นเซอร์ท่อขาเข้าคอยล์เย็น (In Pipe) ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ In Pipe", "check": "วัดค่า R เซ็นเซอร์ท่อขาเข้า", "repair": "ตรวจปลั๊กบนบอร์ด Indoor"}, {"id": "LG-5", "brand": "LG", "model": "Dual Inverter / Commercial", "code": "CH 03", "symptom": "การสื่อสารระหว่างรีโมทและบอร์ด Indoor ขัดข้อง", "fix": "ซ่อมสาย/เปลี่ยนรีโมท", "check": "ตรวจสายรีโมทและขั้วต่อ", "repair": "ตรวจสัญญาณรบกวน"}, {"id": "LG-6", "brand": "LG", "model": "Dual Inverter / Commercial", "code": "CH 04", "symptom": "ระบบระบายน้ำทิ้งขัดข้อง / ถาดน้ำเต็ม", "fix": "ล้างระบบน้ำทิ้ง/เปลี่ยนปั๊ม", "check": "ล้างท่อน้ำทิ้งและตรวจปั๊มน้ำทิ้ง", "repair": "ทดสอบสวิตช์ลูกลอย"}, {"id": "LG-7", "brand": "LG", "model": "Dual Inverter / Commercial", "code": "CH 07", "symptom": "โหมดการทำงานของเครื่องในกลุ่มไม่ตรงกัน", "fix": "ปรับโหมดให้สอดคล้องกัน", "check": "ตั้งโหมด Cooling / Heat ให้ตรงกันทั้งระบบ", "repair": "ตรวจการตั้งค่า Multi/VRF"}, {"id": "LG-8", "brand": "LG", "model": "Dual Inverter / Commercial", "code": "CH 10", "symptom": "มอเตอร์พัดลมคอยล์เย็นไม่มีสัญญาณรอบ (BLDC)", "fix": "เปลี่ยนมอเตอร์พัดลมหรือบอร์ด", "check": "ตรวจใบพัด ไฟเลี้ยง และฮอลล์เซ็นเซอร์", "repair": "หมุนใบพัดและตรวจบอร์ด Indoor"}, {"id": "LG-9", "brand": "LG", "model": "Dual Inverter / Commercial", "code": "CH 12", "symptom": "เซ็นเซอร์ท่อขาออกคอยล์เย็น (Out Pipe) ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ Out Pipe", "check": "วัดค่า R เซ็นเซอร์ท่อขาออก", "repair": "ตรวจปลั๊กและฉนวน"}, {"id": "LG-10", "brand": "LG", "model": "Dual Inverter / Commercial", "code": "CH 23", "symptom": "แรงดันไฟ DC Link สูงหรือต่ำผิดปกติ", "fix": "แก้ระบบไฟ/ตรวจบอร์ด Outdoor", "check": "วัดไฟ AC เข้าและวงจรภาคจ่ายไฟ", "repair": "ตรวจเบรกเกอร์และสายหลวม"}, {"id": "LG-11", "brand": "LG", "model": "Dual Inverter / Commercial", "code": "CH 26", "symptom": "ตำแหน่งมอเตอร์คอมเพรสเซอร์ผิดปกติ", "fix": "ตรวจแยกบอร์ด/คอมเพรสเซอร์", "check": "ตรวจสาย U-V-W และบอร์ดขับ", "repair": "วัดฉนวนคอมเพรสเซอร์"}, {"id": "LG-12", "brand": "LG", "model": "Dual Inverter / Commercial", "code": "CH 29", "symptom": "กระแสคอมเพรสเซอร์ Inverter เกินพิกัด", "fix": "แก้ไขระบบน้ำยา/เปลี่ยนบอร์ด", "check": "ล้างคอยล์ร้อน ตรวจน้ำยาและ IPM", "repair": "วัดกระแสขณะรัน"}, {"id": "LG-13", "brand": "LG", "model": "Dual Inverter / Commercial", "code": "CH 41 / CH 44 / CH 45", "symptom": "เซ็นเซอร์ Discharge / Condenser / Suction ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ที่เสีย", "check": "วัดค่า R เซ็นเซอร์ฝั่ง Outdoor", "repair": "ตรวจขั้วต่อและคราบน้ำ"}, {"id": "LG-14", "brand": "LG", "model": "Dual Inverter / Commercial", "code": "CH 46 / CH 47 / CH 48", "symptom": "เซ็นเซอร์ Outdoor Air / Inverter Fin ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ Outdoor", "check": "วัดค่า R เซ็นเซอร์คอยล์ร้อน", "repair": "ตรวจซิลิโคนระบายความร้อน"}, {"id": "LG-upd-01", "brand": "LG", "model": "Dual Inverter Voice / UV Nano", "code": "CH 38", "symptom": "ระดับน้ำยาทำความเย็นต่ำกว่าเกณฑ์ (Low Refrigerant)", "fix": "ตรวจรอยรั่วตามจุดแฟร์และคอยล์ แวคคั่มเติมน้ำยาใหม่", "check": "วัดแรงดันขณะรันและตรวจคราบน้ำมันตามจุดต่อ", "repair": "ซ่อมจุดรั่วและเติมน้ำยาตามน้ำหนัก"}, {"id": "Samsung-0", "brand": "Samsung", "model": "WindFree / Inverter", "code": "E1 21", "symptom": "เซ็นเซอร์อุณหภูมิห้อง Indoor ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจขั้วต่อ)", "check": "วัดค่า R เซ็นเซอร์ห้อง", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Samsung-1", "brand": "Samsung", "model": "WindFree / Inverter", "code": "E1 54", "symptom": "มอเตอร์พัดลมคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนมอเตอร์พัดลม Indoor (ตรวจฝุ่น/ใบพัด)", "check": "ตรวจรอบพัดลมและไฟเลี้ยง", "repair": "เปลี่ยนมอเตอร์พัดลม Indoor"}, {"id": "Samsung-2", "brand": "Samsung", "model": "WindFree / Inverter", "code": "E4 61", "symptom": "พัดลมคอยล์ร้อนทำงานผิดปกติ", "fix": "เปลี่ยนมอเตอร์พัดลม Outdoor (ตรวจบอร์ด)", "check": "ตรวจมอเตอร์/ใบพัด Outdoor", "repair": "เปลี่ยนมอเตอร์พัดลม Outdoor"}, {"id": "Samsung-3", "brand": "Samsung", "model": "WindFree / Inverter", "code": "E4 64", "symptom": "กระแส IPM / คอมเพรสเซอร์เกินพิกัด", "fix": "ตรวจ IPM และแก้ไขระบบน้ำยา (ตรวจไฟบ้าน)", "check": "วัดฉนวนคอมเพรสเซอร์และแรงดันระบบ", "repair": "ตรวจ IPM และแก้ไขระบบน้ำยา"}, {"id": "Samsung-4", "brand": "Samsung", "model": "WindFree / Inverter", "code": "E1 22", "symptom": "เซ็นเซอร์ท่อคอยล์เย็น (Eva-In) ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ Eva-In", "check": "วัดค่า R เซ็นเซอร์ท่อ", "repair": "ตรวจปลั๊กบนบอร์ด Indoor"}, {"id": "Samsung-5", "brand": "Samsung", "model": "WindFree / Inverter", "code": "E1 23", "symptom": "เซ็นเซอร์ท่อขาออกคอยล์เย็น (Eva-Out) ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ Eva-Out", "check": "วัดค่า R เซ็นเซอร์ท่อ", "repair": "ตรวจปลั๊กบนบอร์ด Indoor"}, {"id": "Samsung-6", "brand": "Samsung", "model": "WindFree / Inverter", "code": "E1 85 / E1 86", "symptom": "การเชื่อมต่อสายไฟ Indoor–Outdoor ผิดพลาด", "fix": "เดินสายใหม่ให้ถูกต้อง", "check": "ตรวจสายสัญญาณและจุดต่อขั้ว", "repair": "รีเซ็ตไฟเมน"}, {"id": "Samsung-7", "brand": "Samsung", "model": "WindFree / Inverter", "code": "E2 02", "symptom": "การสื่อสารรีโมท/บอร์ดแสดงผลขัดข้อง", "fix": "เปลี่ยนสายแพ/บอร์ด", "check": "ตรวจสายแพหน้ากากและบอร์ด", "repair": "ตรวจคราบความชื้น"}, {"id": "Samsung-8", "brand": "Samsung", "model": "WindFree / Inverter", "code": "E4 16", "symptom": "อุณหภูมิท่อ Discharge สูงเกินกำหนด", "fix": "แก้ไขระบบน้ำยา/ล้างคอยล์ร้อน", "check": "ตรวจน้ำยา การอุดตัน และพัดลม Outdoor", "repair": "วัดแรงดันและอุณหภูมิท่อ"}, {"id": "Samsung-9", "brand": "Samsung", "model": "WindFree / Inverter", "code": "E4 22", "symptom": "น้ำยาขาด / ระบบปิดวาล์ว", "fix": "ซ่อมรั่ว แวคคั่มเติมน้ำยา", "check": "ตรวจเซอร์วิสวาล์วและรอยรั่ว", "repair": "วัดแรงดันระบบ"}, {"id": "Samsung-10", "brand": "Samsung", "model": "WindFree / Inverter", "code": "E4 40 / E4 41", "symptom": "ข้อจำกัดโหมดทำความเย็น/ความร้อนตามอุณหภูมิ", "fix": "ใช้งานตามช่วงอุณหภูมิคู่มือ", "check": "ตรวจอุณหภูมิภายนอกและการตั้งค่า", "repair": "ตรวจการระบายลม"}, {"id": "Samsung-11", "brand": "Samsung", "model": "WindFree / Inverter", "code": "E4 58", "symptom": "พัดลมคอยล์ร้อนรอบผิดปกติ", "fix": "เปลี่ยนมอเตอร์พัดลม Outdoor", "check": "ตรวจใบพัดและมอเตอร์ Outdoor", "repair": "วัดไฟเลี้ยงพัดลม"}, {"id": "Samsung-12", "brand": "Samsung", "model": "WindFree / Inverter", "code": "E4 62 / E4 65", "symptom": "กระแสคอมเพรสเซอร์/วงจรขับผิดปกติ", "fix": "ตรวจแยกบอร์ด/คอมเพรสเซอร์", "check": "วัดฉนวนคอมเพรสเซอร์และไฟบ้าน", "repair": "ตรวจ IPM บนบอร์ด"}, {"id": "Samsung-13", "brand": "Samsung", "model": "WindFree / Inverter", "code": "E5 54 / E5 55", "symptom": "เซ็นเซอร์น้ำยา/ท่อรั่ว (Refrigerant Leak)", "fix": "ซ่อมรั่วและเติมน้ำยาใหม่", "check": "ตรวจรอยรั่วตามจุดแฟร์และคอยล์", "repair": "แวคคั่มและทดสอบแรงดัน"}, {"id": "Samsung-upd-01", "brand": "Samsung", "model": "WindFree Inverter", "code": "E4 75", "symptom": "อุณหภูมิเซ็นเซอร์คอยล์ร้อน / ท่อส่งสูงผิดปกติ", "fix": "ล้างคอยล์ร้อน ตรวจพัดลมระบายความร้อน และเซ็นเซอร์ Outdoor", "check": "วัดค่า R เซ็นเซอร์และตรวจสิ่งกีดขวางหน้าเครื่อง", "repair": "เปลี่ยนเซ็นเซอร์หรือซ่อมระบบระบายความร้อน"}, {"id": "Panasonic-0", "brand": "Panasonic", "model": "nanoe X / Inverter", "code": "H11", "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง", "fix": "ซ่อมสายสัญญาณ/บอร์ด (ตรวจขั้วต่อ)", "check": "ตรวจสายเชื่อมต่อและฟิวส์บอร์ด", "repair": "ซ่อมสายสัญญาณ/บอร์ด"}, {"id": "Panasonic-1", "brand": "Panasonic", "model": "nanoe X / Inverter", "code": "H14", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายขาด)", "check": "วัดค่า R เซ็นเซอร์ห้อง", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Panasonic-2", "brand": "Panasonic", "model": "nanoe X / Inverter", "code": "H19", "symptom": "มอเตอร์พัดลมคอยล์เย็นล็อก / รอบตก", "fix": "เปลี่ยนมอเตอร์พัดลม Indoor (ล้างคอยล์เย็น)", "check": "ตรวจใบพัดและมอเตอร์ DC", "repair": "เปลี่ยนมอเตอร์พัดลม Indoor"}, {"id": "Panasonic-3", "brand": "Panasonic", "model": "nanoe X / Inverter", "code": "F93", "symptom": "รอบคอมเพรสเซอร์ผิดปกติ / IPM ตัด", "fix": "ตรวจบอร์ดอินเวอร์เตอร์/คอมเพรสเซอร์ (ตรวจน้ำยา)", "check": "วัดกระแสและฉนวนคอมเพรสเซอร์", "repair": "ตรวจบอร์ดอินเวอร์เตอร์/คอมเพรสเซอร์"}, {"id": "Panasonic-4", "brand": "Panasonic", "model": "nanoe X / Inverter", "code": "H15", "symptom": "เซ็นเซอร์อุณหภูมิคอมเพรสเซอร์ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์คอมเพรสเซอร์", "check": "วัดค่า R เซ็นเซอร์คอมเพรสเซอร์", "repair": "ตรวจปลั๊กบนบอร์ด Outdoor"}, {"id": "Panasonic-5", "brand": "Panasonic", "model": "nanoe X / Inverter", "code": "H16", "symptom": "วงจร CT ตรวจจับกระแส Outdoor ผิดปกติ", "fix": "เปลี่ยนบอร์ด Outdoor", "check": "ตรวจบอร์ด Outdoor และสายไฟ", "repair": "วัดกระแสรันเทียบคีมแอมป์"}, {"id": "Panasonic-6", "brand": "Panasonic", "model": "nanoe X / Inverter", "code": "H21", "symptom": "สวิตช์ลูกลอย / ระบบน้ำทิ้งขัดข้อง", "fix": "แก้ไขระบบระบายน้ำ", "check": "ล้างถาดน้ำทิ้งและปั๊มน้ำทิ้ง", "repair": "ตรวจสวิตช์ลูกลอย"}, {"id": "Panasonic-7", "brand": "Panasonic", "model": "nanoe X / Inverter", "code": "H23 / H24", "symptom": "เซ็นเซอร์คอยล์เย็น 1 / 2 ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ท่อ", "check": "วัดค่า R เซ็นเซอร์ท่อ Indoor", "repair": "ตรวจปลั๊กและฉนวน"}, {"id": "Panasonic-8", "brand": "Panasonic", "model": "nanoe X / Inverter", "code": "H27 / H28", "symptom": "เซ็นเซอร์ Outdoor Air / Coil ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ Outdoor", "check": "วัดค่า R เซ็นเซอร์คอยล์ร้อน", "repair": "ตรวจคราบน้ำ/สนิม"}, {"id": "Panasonic-9", "brand": "Panasonic", "model": "nanoe X / Inverter", "code": "H33", "symptom": "การต่อสาย Indoor–Outdoor ผิดพลาด", "fix": "เดินสายใหม่ให้ถูกต้อง", "check": "ตรวจลำดับสายไฟและขั้วต่อ", "repair": "วัดแรงดันจุดต่อ"}, {"id": "Panasonic-10", "brand": "Panasonic", "model": "nanoe X / Inverter", "code": "H97", "symptom": "มอเตอร์พัดลมคอยล์ร้อนล็อก / ติดขัด", "fix": "เปลี่ยนมอเตอร์พัดลม Outdoor", "check": "ตรวจสิ่งกีดขวางและรอบพัดลม", "repair": "วัดไฟเลี้ยง DC"}, {"id": "Panasonic-11", "brand": "Panasonic", "model": "nanoe X / Inverter", "code": "H98", "symptom": "ป้องกันแรงดันสูงฝั่ง Indoor (High Pressure)", "fix": "ล้างแอร์และตรวจระบบลม", "check": "ล้างฟิลเตอร์/คอยล์เย็นและตรวจการไหลลม", "repair": "ตรวจสิ่งกีดขวางหน้าแอร์"}, {"id": "Panasonic-12", "brand": "Panasonic", "model": "nanoe X / Inverter", "code": "H99", "symptom": "ป้องกันน้ำแข็งเกาะคอยล์เย็น (Anti-Freeze)", "fix": "ล้างแอร์/เติมน้ำยาตามสเปก", "check": "ล้างแอร์ ตรวจน้ำยา และพัดลม Indoor", "repair": "วัดแรงดันและอุณหภูมิท่อ"}, {"id": "Panasonic-13", "brand": "Panasonic", "model": "nanoe X / Inverter", "code": "F11", "symptom": "วาล์ว 4 ทางสลับโหมดผิดปกติ", "fix": "เปลี่ยนคอยล์/บอร์ด", "check": "ตรวจคอยล์โซลินอยด์และบอร์ด", "repair": "วัดไฟเลี้ยงวาล์ว 4 ทาง"}, {"id": "Panasonic-14", "brand": "Panasonic", "model": "nanoe X / Inverter", "code": "F91", "symptom": "วงจรสารทำความเย็นผิดปกติ (น้ำยาขาด/ตัน)", "fix": "ซ่อมรั่ว/เติมน้ำยา", "check": "ตรวจรอยรั่วและแรงดันน้ำยา", "repair": "แวคคั่มและเช็กวาล์ว"}, {"id": "Panasonic-15", "brand": "Panasonic", "model": "nanoe X / Inverter", "code": "F95 / F96 / F97 / F98", "symptom": "ป้องกัน High Pressure / IPM ร้อน / คอมฯ ร้อน / กระแสเกิน", "fix": "แก้ไขการระบายความร้อน/ระบบไฟ", "check": "ล้างคอยล์ร้อน ตรวจน้ำยา และซิลิโคน IPM", "repair": "วัดกระแสและอุณหภูมิ Outdoor"}, {"id": "Pana-upd-01", "brand": "Panasonic", "model": "XU / PU Inverter R32", "code": "F90", "symptom": "วงจร PFC / แรงดัน DC สูงผิดปกติบนบอร์ด Outdoor", "fix": "ตรวจแรงดันไฟบ้านและวงจร PFC บนบอร์ดคอยล์ร้อน", "check": "วัดไฟ AC ขาเข้าและตรวจรอยไหม้/คาปาซิเตอร์บวม", "repair": "ซ่อม/เปลี่ยนบอร์ด Outdoor"}, {"id": "Haier-0", "brand": "Haier", "model": "รุ่นมาตรฐาน / Inverter", "code": "HAIER-SYS-01", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)", "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Haier-1", "brand": "Haier", "model": "รุ่นมาตรฐาน / Inverter", "code": "HAIER-SYS-02", "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)", "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ", "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"}, {"id": "Haier-2", "brand": "Haier", "model": "รุ่นมาตรฐาน / Inverter", "code": "HAIER-FAN-IN", "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ", "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)", "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ", "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"}, {"id": "Haier-3", "brand": "Haier", "model": "รุ่นมาตรฐาน / Inverter", "code": "HAIER-COMM-01", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)", "check": "ตรวจสายสัญญาณและจุดต่อขั้ว", "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"}, {"id": "Haier-4", "brand": "Haier", "model": "รุ่นมาตรฐาน / Inverter", "code": "HAIER-INV-OVC", "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด", "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)", "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์", "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"}, {"id": "Haier-5", "brand": "Haier", "model": "Inverter / Smart", "code": "E1", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ห้อง", "check": "วัดค่า R เซ็นเซอร์ห้อง", "repair": "ตรวจปลั๊กบอร์ด Indoor"}, {"id": "Haier-6", "brand": "Haier", "model": "Inverter / Smart", "code": "E2", "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ท่อ", "check": "วัดค่า R เซ็นเซอร์ท่อ", "repair": "ตรวจน้ำแข็งเกาะแผง"}, {"id": "Haier-7", "brand": "Haier", "model": "Inverter / Smart", "code": "E7", "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง", "fix": "ซ่อมสาย/เปลี่ยนบอร์ด", "check": "ตรวจสายสัญญาณและจุดต่อ", "repair": "วัดไฟสื่อสาร"}, {"id": "Haier-8", "brand": "Haier", "model": "Inverter / Smart", "code": "F1 / F2", "symptom": "เซ็นเซอร์คอยล์ร้อน / โมดูล IPM ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์/บอร์ด", "check": "วัดค่า R และตรวจซิลิโคน IPM", "repair": "ตรวจพัดลม Outdoor"}, {"id": "Gree-0", "brand": "Gree", "model": "รุ่นมาตรฐาน / Inverter", "code": "GREE-SYS-01", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)", "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Gree-1", "brand": "Gree", "model": "รุ่นมาตรฐาน / Inverter", "code": "GREE-SYS-02", "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)", "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ", "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"}, {"id": "Gree-2", "brand": "Gree", "model": "รุ่นมาตรฐาน / Inverter", "code": "GREE-FAN-IN", "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ", "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)", "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ", "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"}, {"id": "Gree-3", "brand": "Gree", "model": "รุ่นมาตรฐาน / Inverter", "code": "GREE-COMM-01", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)", "check": "ตรวจสายสัญญาณและจุดต่อขั้ว", "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"}, {"id": "Gree-4", "brand": "Gree", "model": "รุ่นมาตรฐาน / Inverter", "code": "GREE-INV-OVC", "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด", "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)", "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์", "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"}, {"id": "Gree-5", "brand": "Gree", "model": "Inverter / Commercial", "code": "F0", "symptom": "น้ำยาขาด / ระบบสารทำความเย็นผิดปกติ", "fix": "ซ่อมรั่วและเติมน้ำยา", "check": "ตรวจรอยรั่วและแรงดันน้ำยา", "repair": "แวคคั่มและชั่งน้ำหนักน้ำยา"}, {"id": "Gree-6", "brand": "Gree", "model": "Inverter / Commercial", "code": "F1 / F2", "symptom": "เซ็นเซอร์อุณหภูมิห้อง (F1) / เซ็นเซอร์ท่อ (F2) ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ที่เสีย", "check": "วัดค่า R เซ็นเซอร์ NTC", "repair": "ตรวจปลั๊กบนบอร์ด Indoor"}, {"id": "Gree-7", "brand": "Gree", "model": "Inverter / Commercial", "code": "E1", "symptom": "ป้องกันแรงดันสูง (High Pressure)", "fix": "ระบายน้ำยาเกิน/ล้างแผง", "check": "ล้างคอยล์ร้อน ตรวจพัดลม และปริมาณน้ำยา", "repair": "วัดแรงดัน High Side"}, {"id": "Gree-8", "brand": "Gree", "model": "Inverter / Commercial", "code": "E6", "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง", "fix": "ย้ำขั้วต่อ/เปลี่ยนสาย", "check": "ตรวจสายสัญญาณและออปโต้บนบอร์ด", "repair": "วัดไฟ DC สื่อสาร"}, {"id": "Gree-9", "brand": "Gree", "model": "Inverter / Commercial", "code": "H1", "symptom": "โหมดละลายน้ำแข็ง (Defrost)", "fix": "ปกติในโหมดฮีต/ตรวจเซ็นเซอร์", "check": "ตรวจสภาพอากาศและเซ็นเซอร์คอยล์ร้อน", "repair": "ตรวจการทำงานวาล์ว 4 ทาง"}, {"id": "Gree-10", "brand": "Gree", "model": "Inverter / Commercial", "code": "H6 / U8", "symptom": "สัญญาณรอบพัดลม Indoor / Zero-crossing ผิดปกติ", "fix": "เปลี่ยนมอเตอร์/บอร์ด", "check": "ตรวจมอเตอร์พัดลมและไฟเลี้ยง AC", "repair": "ตรวจบอร์ด Indoor"}, {"id": "TCL-0", "brand": "TCL", "model": "รุ่นมาตรฐาน / Inverter", "code": "TCL-SYS-01", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)", "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "TCL-1", "brand": "TCL", "model": "รุ่นมาตรฐาน / Inverter", "code": "TCL-SYS-02", "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)", "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ", "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"}, {"id": "TCL-2", "brand": "TCL", "model": "รุ่นมาตรฐาน / Inverter", "code": "TCL-FAN-IN", "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ", "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)", "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ", "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"}, {"id": "TCL-3", "brand": "TCL", "model": "รุ่นมาตรฐาน / Inverter", "code": "TCL-COMM-01", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)", "check": "ตรวจสายสัญญาณและจุดต่อขั้ว", "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"}, {"id": "TCL-4", "brand": "TCL", "model": "รุ่นมาตรฐาน / Inverter", "code": "TCL-INV-OVC", "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด", "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)", "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์", "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"}, {"id": "TCL-5", "brand": "TCL", "model": "Inverter / GentleCool", "code": "E6", "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง", "fix": "ซ่อมสาย/เปลี่ยนบอร์ด", "check": "ตรวจสายสัญญาณและขั้วต่อ", "repair": "วัดไฟสื่อสาร"}, {"id": "TCL-6", "brand": "TCL", "model": "Inverter / GentleCool", "code": "E7", "symptom": "เซ็นเซอร์อุณหภูมิ Outdoor ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ Outdoor", "check": "วัดค่า R เซ็นเซอร์คอยล์ร้อน", "repair": "ตรวจคราบความชื้น"}, {"id": "TCL-7", "brand": "TCL", "model": "Inverter / GentleCool", "code": "P4", "symptom": "อุณหภูมิท่อ Discharge / Inverter สูง", "fix": "แก้ไขระบบน้ำยา/ระบายความร้อน", "check": "ล้างคอยล์ร้อน ตรวจน้ำยาและพัดลม", "repair": "วัดแรงดันและกระแส"}, {"id": "Midea-0", "brand": "Midea", "model": "รุ่นมาตรฐาน / Inverter", "code": "MIDEA-SYS-01", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)", "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Midea-1", "brand": "Midea", "model": "รุ่นมาตรฐาน / Inverter", "code": "MIDEA-SYS-02", "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)", "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ", "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"}, {"id": "Midea-2", "brand": "Midea", "model": "รุ่นมาตรฐาน / Inverter", "code": "MIDEA-FAN-IN", "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ", "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)", "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ", "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"}, {"id": "Midea-3", "brand": "Midea", "model": "รุ่นมาตรฐาน / Inverter", "code": "MIDEA-COMM-01", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)", "check": "ตรวจสายสัญญาณและจุดต่อขั้ว", "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"}, {"id": "Midea-4", "brand": "Midea", "model": "รุ่นมาตรฐาน / Inverter", "code": "MIDEA-INV-OVC", "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด", "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)", "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์", "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"}, {"id": "Midea-5", "brand": "Midea", "model": "Inverter / Xtreme Save", "code": "E1 / EL01", "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง", "fix": "ย้ำขั้วต่อ/เปลี่ยนสาย", "check": "ตรวจสายสัญญาณ 3 เส้นและไฟเลี้ยง Outdoor", "repair": "ตรวจจุดต่อและฟิวส์บอร์ด"}, {"id": "Midea-6", "brand": "Midea", "model": "Inverter / Xtreme Save", "code": "E3", "symptom": "รอบพัดลมคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนมอเตอร์/บอร์ด", "check": "ล้างกรงกระรอก ตรวจฮอลล์/มอเตอร์", "repair": "วัดไฟเลี้ยงพัดลม"}, {"id": "Midea-7", "brand": "Midea", "model": "Inverter / Xtreme Save", "code": "EC", "symptom": "ตรวจพบน้ำยารั่ว / แรงดันผิดปกติ", "fix": "ซ่อมรั่วและเติมน้ำยา", "check": "ตรวจรอยรั่วตามจุดแฟร์และคอยล์", "repair": "แวคคั่มและเติมน้ำยา"}, {"id": "Midea-8", "brand": "Midea", "model": "Inverter / Xtreme Save", "code": "P0", "symptom": "IPM โอเวอร์โหลด / Discharge ร้อนเกิน", "fix": "แก้การระบายความร้อน/ตรวจ IPM", "check": "ล้างคอยล์ร้อน ตรวจพัดลมและซิลิโคน IPM", "repair": "วัดกระแสและอุณหภูมิท่อ"}, {"id": "Midea-9", "brand": "Midea", "model": "Inverter / Xtreme Save", "code": "P1", "symptom": "แรงดันไฟตกหรือไฟเกิน (Voltage Protection)", "fix": "แก้ระบบไฟ/ใช้ตัวปรับแรงดัน", "check": "วัดไฟเมน L-N ช่วงพีค", "repair": "ตรวจเบรกเกอร์และสายหลวม"}, {"id": "Midea-10", "brand": "Midea", "model": "Inverter / Xtreme Save", "code": "P4", "symptom": "คอมเพรสเซอร์ Inverter สูญเสียการซิงโครไนซ์", "fix": "ตรวจแยกบอร์ด/คอมเพรสเซอร์", "check": "คายประจุ DC Bus ตรวจ U-V-W และขดลวด", "repair": "วัดฉนวนคอมเพรสเซอร์"}, {"id": "Hisense-0", "brand": "Hisense", "model": "รุ่นมาตรฐาน / Inverter", "code": "HISENSE-SYS-01", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)", "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Hisense-1", "brand": "Hisense", "model": "รุ่นมาตรฐาน / Inverter", "code": "HISENSE-SYS-02", "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)", "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ", "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"}, {"id": "Hisense-2", "brand": "Hisense", "model": "รุ่นมาตรฐาน / Inverter", "code": "HISENSE-FAN-IN", "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ", "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)", "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ", "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"}, {"id": "Hisense-3", "brand": "Hisense", "model": "รุ่นมาตรฐาน / Inverter", "code": "HISENSE-COMM-01", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)", "check": "ตรวจสายสัญญาณและจุดต่อขั้ว", "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"}, {"id": "Hisense-4", "brand": "Hisense", "model": "รุ่นมาตรฐาน / Inverter", "code": "HISENSE-INV-OVC", "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด", "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)", "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์", "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"}, {"id": "Hisense-5", "brand": "Hisense", "model": "Inverter", "code": "E1 / E2", "symptom": "เซ็นเซอร์อุณหภูมิห้อง / คอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ที่เสีย", "check": "วัดค่า R เซ็นเซอร์", "repair": "ตรวจปลั๊กบอร์ด Indoor"}, {"id": "Hisense-6", "brand": "Hisense", "model": "Inverter", "code": "E6", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ซ่อมสาย/เปลี่ยนบอร์ด", "check": "ตรวจสายสัญญาณและฟิวส์", "repair": "วัดไฟสื่อสาร"}, {"id": "Hisense-7", "brand": "Hisense", "model": "Inverter", "code": "P0 / P4", "symptom": "IPM / คอมเพรสเซอร์ป้องกันความร้อนหรือกระแสเกิน", "fix": "แก้การระบายความร้อน/ตรวจบอร์ด", "check": "ล้างคอยล์ร้อน ตรวจไฟบ้านและน้ำยา", "repair": "วัดกระแสและฉนวน"}, {"id": "Hitachi-0", "brand": "Hitachi", "model": "รุ่นมาตรฐาน / Inverter", "code": "HITACHI-SYS-01", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)", "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Hitachi-1", "brand": "Hitachi", "model": "รุ่นมาตรฐาน / Inverter", "code": "HITACHI-SYS-02", "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)", "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ", "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"}, {"id": "Hitachi-2", "brand": "Hitachi", "model": "รุ่นมาตรฐาน / Inverter", "code": "HITACHI-FAN-IN", "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ", "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)", "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ", "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"}, {"id": "Hitachi-3", "brand": "Hitachi", "model": "รุ่นมาตรฐาน / Inverter", "code": "HITACHI-COMM-01", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)", "check": "ตรวจสายสัญญาณและจุดต่อขั้ว", "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"}, {"id": "Hitachi-4", "brand": "Hitachi", "model": "รุ่นมาตรฐาน / Inverter", "code": "HITACHI-INV-OVC", "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด", "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)", "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์", "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"}, {"id": "Hitachi-5", "brand": "Hitachi", "model": "Inverter / Euro", "code": "01 / 02", "symptom": "ป้องกัน High Pressure / วงจร Outdoor", "fix": "แก้ไขระบบน้ำยา/ระบายความร้อน", "check": "ล้างคอยล์ร้อน ตรวจน้ำยาและพัดลม", "repair": "วัดแรงดันและกระแส"}, {"id": "Hitachi-6", "brand": "Hitachi", "model": "Inverter / Euro", "code": "03 / 04", "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง", "fix": "ซ่อมสาย/เปลี่ยนบอร์ด", "check": "ตรวจสายสัญญาณและจุดต่อ", "repair": "วัดไฟสื่อสาร"}, {"id": "Hitachi-7", "brand": "Hitachi", "model": "Inverter / Euro", "code": "06 / 08", "symptom": "เซ็นเซอร์อุณหภูมิ / คอมเพรสเซอร์ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์/บอร์ด", "check": "วัดค่า R และฉนวนคอมเพรสเซอร์", "repair": "ตรวจบอร์ด Inverter"}, {"id": "Toshiba-0", "brand": "Toshiba", "model": "รุ่นมาตรฐาน / Inverter", "code": "TOSHIBA-SYS-01", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)", "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Toshiba-1", "brand": "Toshiba", "model": "รุ่นมาตรฐาน / Inverter", "code": "TOSHIBA-SYS-02", "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)", "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ", "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"}, {"id": "Toshiba-2", "brand": "Toshiba", "model": "รุ่นมาตรฐาน / Inverter", "code": "TOSHIBA-FAN-IN", "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ", "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)", "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ", "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"}, {"id": "Toshiba-3", "brand": "Toshiba", "model": "รุ่นมาตรฐาน / Inverter", "code": "TOSHIBA-COMM-01", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)", "check": "ตรวจสายสัญญาณและจุดต่อขั้ว", "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"}, {"id": "Toshiba-4", "brand": "Toshiba", "model": "รุ่นมาตรฐาน / Inverter", "code": "TOSHIBA-INV-OVC", "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด", "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)", "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์", "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"}, {"id": "Toshiba-5", "brand": "Toshiba", "model": "Inverter / Daiseikai", "code": "01 / 02", "symptom": "เซ็นเซอร์ห้อง / คอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ที่เสีย", "check": "วัดค่า R เซ็นเซอร์", "repair": "ตรวจปลั๊กบอร์ด Indoor"}, {"id": "Toshiba-6", "brand": "Toshiba", "model": "Inverter / Daiseikai", "code": "03", "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง", "fix": "ซ่อมสาย/เปลี่ยนบอร์ด", "check": "ตรวจสายสัญญาณและจุดต่อ", "repair": "วัดไฟสื่อสาร"}, {"id": "Toshiba-7", "brand": "Toshiba", "model": "Inverter / Daiseikai", "code": "1B / 1C", "symptom": "ป้องกันคอมเพรสเซอร์ / แรงดันผิดปกติ", "fix": "แก้ไขระบบตามคู่มือ", "check": "ตรวจน้ำยา ไฟบ้าน และพัดลม Outdoor", "repair": "วัดกระแสและแรงดัน"}, {"id": "York-0", "brand": "York", "model": "รุ่นมาตรฐาน / Inverter", "code": "YORK-SYS-01", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)", "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "York-1", "brand": "York", "model": "รุ่นมาตรฐาน / Inverter", "code": "YORK-SYS-02", "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)", "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ", "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"}, {"id": "York-2", "brand": "York", "model": "รุ่นมาตรฐาน / Inverter", "code": "YORK-FAN-IN", "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ", "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)", "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ", "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"}, {"id": "York-3", "brand": "York", "model": "รุ่นมาตรฐาน / Inverter", "code": "YORK-COMM-01", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)", "check": "ตรวจสายสัญญาณและจุดต่อขั้ว", "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"}, {"id": "York-4", "brand": "York", "model": "รุ่นมาตรฐาน / Inverter", "code": "YORK-INV-OVC", "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด", "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)", "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์", "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"}, {"id": "York-5", "brand": "York", "model": "Inverter / Commercial", "code": "E1 / E2", "symptom": "เซ็นเซอร์ห้อง / คอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ที่เสีย", "check": "วัดค่า R เซ็นเซอร์", "repair": "ตรวจปลั๊กบอร์ด Indoor"}, {"id": "York-6", "brand": "York", "model": "Inverter / Commercial", "code": "E6 / P1", "symptom": "การสื่อสารขัดข้อง / แรงดันไฟผิดปกติ", "fix": "ซ่อมสาย/แก้ระบบไฟ", "check": "ตรวจสายสัญญาณและไฟเมน", "repair": "วัดไฟ L-N"}, {"id": "York-7", "brand": "York", "model": "Inverter / Commercial", "code": "P4 / H5", "symptom": "IPM / คอมเพรสเซอร์ป้องกันกระแสเกิน", "fix": "แก้การระบายความร้อน/ตรวจบอร์ด", "check": "ล้างคอยล์ร้อน ตรวจน้ำยาและฉนวน", "repair": "วัดกระแสและแรงดัน"}, {"id": "Saijo Denki-0", "brand": "Saijo Denki", "model": "รุ่นมาตรฐาน / Inverter", "code": "SAIJO_DENKI-SYS-01", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)", "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Saijo Denki-1", "brand": "Saijo Denki", "model": "รุ่นมาตรฐาน / Inverter", "code": "SAIJO_DENKI-SYS-02", "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)", "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ", "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"}, {"id": "Saijo Denki-2", "brand": "Saijo Denki", "model": "รุ่นมาตรฐาน / Inverter", "code": "SAIJO_DENKI-FAN-IN", "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ", "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)", "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ", "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"}, {"id": "Saijo Denki-3", "brand": "Saijo Denki", "model": "รุ่นมาตรฐาน / Inverter", "code": "SAIJO_DENKI-COMM-01", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)", "check": "ตรวจสายสัญญาณและจุดต่อขั้ว", "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"}, {"id": "Saijo Denki-4", "brand": "Saijo Denki", "model": "รุ่นมาตรฐาน / Inverter", "code": "SAIJO_DENKI-INV-OVC", "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด", "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)", "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์", "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"}, {"id": "Fujiaire-0", "brand": "Fujiaire", "model": "รุ่นมาตรฐาน / Inverter", "code": "FUJIAIRE-SYS-01", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)", "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Fujiaire-1", "brand": "Fujiaire", "model": "รุ่นมาตรฐาน / Inverter", "code": "FUJIAIRE-SYS-02", "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)", "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ", "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"}, {"id": "Fujiaire-2", "brand": "Fujiaire", "model": "รุ่นมาตรฐาน / Inverter", "code": "FUJIAIRE-FAN-IN", "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ", "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)", "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ", "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"}, {"id": "Fujiaire-3", "brand": "Fujiaire", "model": "รุ่นมาตรฐาน / Inverter", "code": "FUJIAIRE-COMM-01", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)", "check": "ตรวจสายสัญญาณและจุดต่อขั้ว", "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"}, {"id": "Fujiaire-4", "brand": "Fujiaire", "model": "รุ่นมาตรฐาน / Inverter", "code": "FUJIAIRE-INV-OVC", "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด", "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)", "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์", "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"}, {"id": "Central Air-0", "brand": "Central Air", "model": "รุ่นมาตรฐาน / Inverter", "code": "CENTRAL_AIR-SYS-01", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)", "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Central Air-1", "brand": "Central Air", "model": "รุ่นมาตรฐาน / Inverter", "code": "CENTRAL_AIR-SYS-02", "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)", "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ", "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"}, {"id": "Central Air-2", "brand": "Central Air", "model": "รุ่นมาตรฐาน / Inverter", "code": "CENTRAL_AIR-FAN-IN", "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ", "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)", "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ", "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"}, {"id": "Central Air-3", "brand": "Central Air", "model": "รุ่นมาตรฐาน / Inverter", "code": "CENTRAL_AIR-COMM-01", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)", "check": "ตรวจสายสัญญาณและจุดต่อขั้ว", "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"}, {"id": "Central Air-4", "brand": "Central Air", "model": "รุ่นมาตรฐาน / Inverter", "code": "CENTRAL_AIR-INV-OVC", "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด", "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)", "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์", "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"}, {"id": "Aminex-0", "brand": "Aminex", "model": "รุ่นมาตรฐาน / Inverter", "code": "AMINEX-SYS-01", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)", "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Aminex-1", "brand": "Aminex", "model": "รุ่นมาตรฐาน / Inverter", "code": "AMINEX-SYS-02", "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)", "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ", "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"}, {"id": "Aminex-2", "brand": "Aminex", "model": "รุ่นมาตรฐาน / Inverter", "code": "AMINEX-FAN-IN", "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ", "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)", "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ", "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"}, {"id": "Aminex-3", "brand": "Aminex", "model": "รุ่นมาตรฐาน / Inverter", "code": "AMINEX-COMM-01", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)", "check": "ตรวจสายสัญญาณและจุดต่อขั้ว", "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"}, {"id": "Aminex-4", "brand": "Aminex", "model": "รุ่นมาตรฐาน / Inverter", "code": "AMINEX-INV-OVC", "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด", "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)", "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์", "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"}, {"id": "Beko-0", "brand": "Beko", "model": "รุ่นมาตรฐาน / Inverter", "code": "BEKO-SYS-01", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)", "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Beko-1", "brand": "Beko", "model": "รุ่นมาตรฐาน / Inverter", "code": "BEKO-SYS-02", "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)", "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ", "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"}, {"id": "Beko-2", "brand": "Beko", "model": "รุ่นมาตรฐาน / Inverter", "code": "BEKO-FAN-IN", "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ", "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)", "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ", "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"}, {"id": "Beko-3", "brand": "Beko", "model": "รุ่นมาตรฐาน / Inverter", "code": "BEKO-COMM-01", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)", "check": "ตรวจสายสัญญาณและจุดต่อขั้ว", "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"}, {"id": "Beko-4", "brand": "Beko", "model": "รุ่นมาตรฐาน / Inverter", "code": "BEKO-INV-OVC", "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด", "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)", "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์", "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"}, {"id": "Sharp-0", "brand": "Sharp", "model": "รุ่นมาตรฐาน / Inverter", "code": "SHARP-SYS-01", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ห้อง (ตรวจสายไฟและขั้วต่อ)", "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องเทียบตาราง", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Sharp-1", "brand": "Sharp", "model": "รุ่นมาตรฐาน / Inverter", "code": "SHARP-SYS-02", "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง (ตรวจระดับน้ำยา)", "check": "วัดค่าความต้านทานเซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ", "repair": "เปลี่ยนเซ็นเซอร์ท่อและล้างแผง"}, {"id": "Sharp-2", "brand": "Sharp", "model": "รุ่นมาตรฐาน / Inverter", "code": "SHARP-FAN-IN", "symptom": "มอเตอร์พัดลมคอยล์เย็นรอบผิดปกติ", "fix": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor (ตรวจฝุ่นสะสม)", "check": "ตรวจการหมุนใบพัด ไฟเลี้ยง และสัญญาณรอบ", "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"}, {"id": "Sharp-3", "brand": "Sharp", "model": "รุ่นมาตรฐาน / Inverter", "code": "SHARP-COMM-01", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ (ตรวจไฟเลี้ยงบอร์ด)", "check": "ตรวจสายสัญญาณและจุดต่อขั้ว", "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"}, {"id": "Sharp-4", "brand": "Sharp", "model": "รุ่นมาตรฐาน / Inverter", "code": "SHARP-INV-OVC", "symptom": "กระแสคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์เกินพิกัด", "fix": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด (ตรวจไฟตกไฟเกิน)", "check": "วัดกระแส แรงดันน้ำยา และฉนวนคอมเพรสเซอร์", "repair": "ล้างคอยล์ร้อน ตรวจ IPM/บอร์ด"}, {"id": "Sharp-5", "brand": "Sharp", "model": "J-Tech Inverter", "code": "U1 / U4", "symptom": "การสื่อสาร / วงจร Indoor–Outdoor ผิดปกติ", "fix": "ซ่อมสาย/เปลี่ยนบอร์ด", "check": "ตรวจสายสัญญาณและรีเซ็ตไฟเมน", "repair": "วัดไฟสื่อสาร"}, {"id": "Sharp-6", "brand": "Sharp", "model": "J-Tech Inverter", "code": "H1 / H3", "symptom": "เซ็นเซอร์อุณหภูมิ / คอมเพรสเซอร์ผิดปกติ", "fix": "เปลี่ยนเซ็นเซอร์/บอร์ด", "check": "วัดค่า R และฉนวนคอมเพรสเซอร์", "repair": "ตรวจพัดลม Outdoor"}, {"id": "Sharp-7", "brand": "Sharp", "model": "J-Tech Inverter", "code": "C1 / C5", "symptom": "ป้องกันน้ำแข็ง / ระบบทำความเย็นผิดปกติ", "fix": "ล้างแอร์/เติมน้ำยา", "check": "ล้างแอร์ ตรวจน้ำยาและพัดลม Indoor", "repair": "วัดแรงดันระบบ"}, {"id": "Eminent-0", "brand": "Eminent", "model": "รุ่นติดผนังธรรมดา (Fixed Speed)", "code": "E1", "symptom": "เซ็นเซอร์อุณหภูมิห้อง (Room Sensor) ขาด ช็อต หรือหลุด", "fix": "ตรวจปลั๊กเซ็นเซอร์บนบอร์ดและวัดค่าความต้านทาน เปลี่ยนตัวใหม่หากขาด/ช็อต", "check": "วัดค่า R เซ็นเซอร์ห้อง ตรวจสายไฟหนูกัดและขั้วต่อ", "repair": "เปลี่ยนเซ็นเซอร์อุณหภูมิห้องและทดสอบรัน"}, {"id": "Eminent-1", "brand": "Eminent", "model": "รุ่นติดผนังธรรมดา (Fixed Speed)", "code": "E2", "symptom": "เซ็นเซอร์ท่อคอยล์เย็น / เซ็นเซอร์น้ำแข็ง (Coil Sensor) ผิดปกติ", "fix": "ตรวจตำแหน่งเสียบเซ็นเซอร์ท่อและล้างแผงคอยล์เย็น เปลี่ยนเซ็นเซอร์หากเสื่อม", "check": "วัดค่า R เซ็นเซอร์ท่อ ตรวจน้ำแข็งเกาะคอยล์", "repair": "เปลี่ยนเซ็นเซอร์ท่อคอยล์เย็นและล้างแผง"}, {"id": "Eminent-2", "brand": "Eminent", "model": "รุ่นติดผนังธรรมดา (Fixed Speed)", "code": "E3", "symptom": "ระบบทำความเย็นผิดปกติ (Cooling Fail) — น้ำยาขาด/รั่ว หรือระบายความร้อนไม่ดี", "fix": "ตรวจแรงดันน้ำยา หาจุดรั่ว และล้างคอยล์ร้อน/ตรวจพัดลมระบายความร้อน", "check": "วัดแรงดันน้ำยา ตรวจแฟร์นัท ตรวจพัดลมคอยล์ร้อน", "repair": "ซ่อมจุดรั่ว แวคคั่มเติมน้ำยา หรือล้างคอยล์ร้อน"}, {"id": "Eminent-3", "brand": "Eminent", "model": "รุ่นติดผนังธรรมดา (Fixed Speed)", "code": "E5", "symptom": "ระบบป้องกันน้ำแข็งเกาะคอยล์เย็นทำงาน (Freeze Protection)", "fix": "ล้างแอร์ ตรวจรอบพัดลมคอยล์เย็น และตรวจปริมาณน้ำยา", "check": "ตรวจฟิลเตอร์ตัน มอเตอร์พัดลม และแรงดันน้ำยา", "repair": "ล้างคอยล์เย็น/ท่อน้ำทิ้งและเช็กน้ำยาตามสเปก"}, {"id": "Eminent-4", "brand": "Eminent", "model": "รุ่นติดผนังธรรมดา (Fixed Speed)", "code": "E6", "symptom": "การสื่อสาร / จุดต่อสายไฟระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ตรวจสายเชื่อมต่อและย้ำหางปลาใหม่ ตรวจบอร์ดสื่อสาร", "check": "วัดไฟเลี้ยงและจุดต่อสายกลางทางระหว่าง In/Out", "repair": "ซ่อมสายสัญญาณหรือเปลี่ยนบอร์ดที่เสีย"}, {"id": "Eminent-5", "brand": "Eminent", "model": "รุ่นติดผนังธรรมดา (Fixed Speed)", "code": "RE", "symptom": "สายวัดอุณหภูมิหรือสายแพหน้าจอขาด/ไม่ได้ต่อ (มักขึ้นพร้อม 00 หรือ 15°C)", "fix": "ตรวจสายแพจอแสดงผลและเซ็นเซอร์อุณหภูมิ เสียบให้แน่นหรือเปลี่ยนใหม่", "check": "ตรวจขั้วต่อหน้ากากและสายแพบนบอร์ดคอยล์เย็น", "repair": "เสียบ/เปลี่ยนสายแพหรือเซ็นเซอร์ที่ขาด"}, {"id": "Eminent-6", "brand": "Eminent", "model": "รุ่นติดผนังธรรมดา (Fixed Speed)", "code": "CF", "symptom": "ระบบทำความเย็นไม่ทำงาน (Cooling Failure — เช่น Happy Earth 102)", "fix": "ตรวจน้ำยาน้อย แผงตัน คาปาซิเตอร์เสื่อม หรือคอมเพรสเซอร์ไม่สตาร์ท", "check": "วัดกระแสคอมเพรสเซอร์ ค่า C-Run และแรงดันน้ำยา", "repair": "เปลี่ยนคาปาซิเตอร์ ล้างระบบ หรือซ่อมจุดรั่ว/คอมเพรสเซอร์"}, {"id": "Eminent-7", "brand": "Eminent", "model": "รุ่น Inverter (F / H / E / EE)", "code": "F1 / F2 (กระพริบ 1–2 ครั้ง)", "symptom": "เซ็นเซอร์อุณหภูมิห้อง / เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ", "fix": "วัดค่าความต้านทานเซ็นเซอร์ทั้งสองตัวและตรวจปลั๊กเสียบ", "check": "ตรวจค่า R เซ็นเซอร์ห้องและท่อคอยล์เย็น", "repair": "เปลี่ยนเซ็นเซอร์ตัวที่เสีย"}, {"id": "Eminent-8", "brand": "Eminent", "model": "รุ่น Inverter (F / H / E / EE)", "code": "F4 (กระพริบ 4 ครั้ง)", "symptom": "เซ็นเซอร์ท่อคอยล์ร้อน (Outdoor Tube Sensor) ขาดหรือช็อต", "fix": "ตรวจสายเซ็นเซอร์คอยล์ร้อนและขั้วต่อ เปลี่ยนตัวใหม่", "check": "วัดค่า R เซ็นเซอร์ Outdoor และคราบความชื้น", "repair": "เปลี่ยนเซ็นเซอร์ท่อคอยล์ร้อน"}, {"id": "Eminent-9", "brand": "Eminent", "model": "รุ่น Inverter (F / H / E / EE)", "code": "F6 / F8 (กระพริบ 6 หรือ 8 ครั้ง)", "symptom": "โอเวอร์โหลด กระแสไฟเกิน หรือความถี่ไฟฟ้าผิดปกติ", "fix": "ตรวจแรงดันไฟบ้าน การระบายความร้อน และกระแสคอมเพรสเซอร์", "check": "วัดไฟ L-N กระแสรัน และสภาพคอยล์ร้อน", "repair": "แก้ไขระบบไฟ/ล้างคอยล์ร้อน ตรวจบอร์ดอินเวอร์เตอร์"}, {"id": "Eminent-10", "brand": "Eminent", "model": "รุ่น Inverter (F / H / E / EE)", "code": "F9", "symptom": "อุณหภูมิลมระบายคอยล์ร้อนสูงเกินกำหนด", "fix": "ล้างคอยล์ร้อน ตรวจการหมุนพัดลม และตรวจตำแหน่งวางเครื่อง", "check": "ตรวจสิ่งกีดขวางหน้าคอยล์ร้อนและรอบพัดลม", "repair": "ล้างคอยล์ร้อนและซ่อมชุดระบายความร้อน"}, {"id": "Eminent-11", "brand": "Eminent", "model": "รุ่น Inverter (F / H / E / EE)", "code": "H3 (กระพริบ 3 ครั้ง)", "symptom": "ระบบป้องกันคอมเพรสเซอร์โอเวอร์โหลดตัดการทำงาน", "fix": "ตรวจแรงดันน้ำยา ฉนวนคอมเพรสเซอร์ และบอร์ดขับ", "check": "วัดกระแสคอมเพรสเซอร์และแรงดัน High/Low", "repair": "แก้ไขสาเหตุโอเวอร์โหลด/ตรวจ IPM"}, {"id": "Eminent-12", "brand": "Eminent", "model": "รุ่น Inverter (F / H / E / EE)", "code": "E8 (กระพริบ 8 ครั้ง)", "symptom": "ระบบป้องกันอุณหภูมิด้านสูง (High Side Overheat) ทำงาน", "fix": "ล้างคอยล์ร้อน ตรวจน้ำยาเกิน/อุดตัน และพัดลมคอยล์ร้อน", "check": "วัดแรงดันด้าน High และอุณหภูมิท่อ", "repair": "ล้างแผงและปรับปริมาณน้ำยาตามสเปก"}, {"id": "Eminent-13", "brand": "Eminent", "model": "รุ่น Inverter (F / H / E / EE)", "code": "EE", "symptom": "หน่วยความจำ EEPROM บนบอร์ดอินเวอร์เตอร์เสียหาย", "fix": "รีเซ็ตไฟเมน หากยังค้างให้เปลี่ยนบอร์ดหรือชิป EEPROM", "check": "ตรวจไฟเลี้ยง 5V/DC บนบอร์ดและรอยชื้น", "repair": "ซ่อม/เปลี่ยนบอร์ดอินเวอร์เตอร์"}, {"id": "Eminent-14", "brand": "Eminent", "model": "รุ่นแขวนใต้ฝ้า / แคสเซ็ท / พาณิชย์ (E0–E9, P0–P8)", "code": "E0 / E1 / E2", "symptom": "ไฟไม่ครบเฟส / การสื่อสารหรือกระแสไฟผิดปกติ", "fix": "ตรวจลำดับเฟสไฟ 3 เฟส เบรกเกอร์ และสายสื่อสาร", "check": "วัดไฟ L1-L2-L3 และจุดต่อขั้ว", "repair": "แก้เฟสไฟ/ย้ำขั้วต่อและตรวจบอร์ด"}, {"id": "Eminent-15", "brand": "Eminent", "model": "รุ่นแขวนใต้ฝ้า / แคสเซ็ท / พาณิชย์ (E0–E9, P0–P8)", "code": "E4 / E5", "symptom": "เซ็นเซอร์คอยล์เย็น / เซ็นเซอร์คอยล์ร้อนผิดปกติ", "fix": "วัดค่าความต้านทานเซ็นเซอร์และตรวจขั้วต่อบนบอร์ด", "check": "ตรวจค่า R เซ็นเซอร์ In/Out", "repair": "เปลี่ยนเซ็นเซอร์ที่ผิดปกติ"}, {"id": "Eminent-16", "brand": "Eminent", "model": "รุ่นแขวนใต้ฝ้า / แคสเซ็ท / พาณิชย์ (E0–E9, P0–P8)", "code": "E6 / EE", "symptom": "ระดับน้ำในถาดน้ำทิ้งเต็ม (ลูกลอยตัด)", "fix": "ล้างถาดน้ำทิ้งและปั๊มน้ำทิ้ง ตรวจท่อระบายน้ำ", "check": "ทดสอบสวิตช์ลูกลอยและการไหลของน้ำทิ้ง", "repair": "ล้างปั๊มน้ำทิ้ง/เปลี่ยนลูกลอย"}, {"id": "Eminent-17", "brand": "Eminent", "model": "รุ่นแขวนใต้ฝ้า / แคสเซ็ท / พาณิชย์ (E0–E9, P0–P8)", "code": "E7", "symptom": "หน่วยความจำ EEPROM บกพร่อง", "fix": "ตรวจบอร์ดควบคุมและไฟเลี้ยง", "check": "รีเซ็ตระบบและตรวจจุดต่อ", "repair": "เปลี่ยนบอร์ดควบคุม"}, {"id": "Eminent-18", "brand": "Eminent", "model": "รุ่นแขวนใต้ฝ้า / แคสเซ็ท / พาณิชย์ (E0–E9, P0–P8)", "code": "E8", "symptom": "ไม่พบสัญญาณมอเตอร์พัดลม (Fan Motor Error)", "fix": "ตรวจมอเตอร์พัดลม สายสัญญาณ FG และบอร์ด", "check": "หมุนใบพัด วัดไฟเลี้ยงและสัญญาณรอบ", "repair": "เปลี่ยนมอเตอร์พัดลมหรือบอร์ด"}, {"id": "Eminent-19", "brand": "Eminent", "model": "รุ่นแขวนใต้ฝ้า / แคสเซ็ท / พาณิชย์ (E0–E9, P0–P8)", "code": "P0 / P1 / P2", "symptom": "ป้องกันอุณหภูมิคอยล์เย็น / ป้องกันน้ำแข็ง / คอยล์ร้อนอุณหภูมิสูง", "fix": "ล้างคอยล์เย็น-คอยล์ร้อน ตรวจพัดลมและแรงดันน้ำยา", "check": "วัดแรงดันและตรวจการระบายลม", "repair": "ล้างระบบและแก้สาเหตุความร้อนสูง"}, {"id": "Eminent-20", "brand": "Eminent", "model": "รุ่นแขวนใต้ฝ้า / แคสเซ็ท / พาณิชย์ (E0–E9, P0–P8)", "code": "P4 / P5 / P6", "symptom": "อุณหภูมิท่อดิสชาร์จสูง / High Pressure ตัด / Low Pressure ตัด", "fix": "ตรวจสวิตช์แรงดัน น้ำยาขาด/เกิน และการอุดตันระบบ", "check": "วัดแรงดัน High/Low และตรวจวาล์ว", "repair": "ซ่อมจุดรั่ว/ปรับน้ำยา/ตรวจ TXV หรือ EEV"}, {"id": "Eminent-21", "brand": "Eminent", "model": "รุ่นแขวนใต้ฝ้า / แคสเซ็ท / พาณิชย์ (E0–E9, P0–P8)", "code": "P7 / P8 / EA / EB", "symptom": "ป้องกันกระแสเกินคอมเพรสเซอร์ / โมดูลอินเวอร์เตอร์ (IPM) ตัด", "fix": "วัดฉนวนคอมเพรสเซอร์ กระแสโหลด และซิลิโคนระบายความร้อน IPM", "check": "ตรวจไฟเลี้ยง IPM กระแส และระบบระบายความร้อน", "repair": "ซ่อม/เปลี่ยน IPM หรือคอมเพรสเซอร์ตามผลตรวจ"}, {"id": "Eminent-upd-01", "brand": "Eminent", "model": "รุ่น Inverter (F / H / E / EE)", "code": "F0 / DF", "symptom": "ตรวจพบความผิดปกติของระบบน้ำยาหรือโหมดละลายน้ำแข็ง", "fix": "ตรวจแรงดันน้ำยา เซ็นเซอร์คอยล์ร้อน และวาล์ว 4 ทาง (ถ้ามี)", "check": "วัดค่า R เซ็นเซอร์คอยล์และแรงดันระบบ", "repair": "ซ่อมจุดรั่ว/เปลี่ยนเซ็นเซอร์ตามผลตรวจ"}, {"id": "Trane-0", "brand": "Trane", "model": "XV / TruComfort Inverter", "code": "E1", "symptom": "เซ็นเซอร์อุณหภูมิห้อง (Room Sensor) ผิดปกติ", "fix": "ตรวจสายเซ็นเซอร์และขั้วต่อ เปลี่ยนตัวใหม่หากขาดหรือช็อต", "check": "วัดค่าความต้านทานเซ็นเซอร์ห้องและตรวจปลั๊กบนบอร์ด", "repair": "เปลี่ยนเซ็นเซอร์อุณหภูมิห้อง"}, {"id": "Trane-1", "brand": "Trane", "model": "XV / TruComfort Inverter", "code": "E2", "symptom": "เซ็นเซอร์คอยล์เย็น (Indoor Coil) ผิดปกติ", "fix": "ตรวจตำแหน่งแนบท่อและล้างแผงคอยล์เย็น", "check": "วัดค่า R เซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ", "repair": "เปลี่ยนเซ็นเซอร์คอยล์เย็น"}, {"id": "Trane-2", "brand": "Trane", "model": "XV / TruComfort Inverter", "code": "E6", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ตรวจสายสัญญาณและจุดต่อขั้วระหว่าง Indoor–Outdoor", "check": "วัดไฟสื่อสารและฟิวส์บอร์ด", "repair": "ย้ำขั้วต่อหรือเปลี่ยนสายสัญญาณ"}, {"id": "Trane-3", "brand": "Trane", "model": "Commercial / Packaged", "code": "HC / HP", "symptom": "สวิตช์ป้องกันแรงดันสูง (High Pressure Cutout) ทำงาน", "fix": "ล้างคอยล์ร้อน ตรวจพัดลมระบายความร้อน และตรวจน้ำยาเกิน", "check": "วัดแรงดัน High Side และสิ่งกีดขวางหน้าคอยล์", "repair": "ล้างแผงและปรับปริมาณน้ำยา"}, {"id": "Trane-4", "brand": "Trane", "model": "Commercial / Packaged", "code": "LC / LP", "symptom": "สวิตช์ป้องกันแรงดันต่ำ (Low Pressure Cutout) ทำงาน", "fix": "ตรวจรอยรั่วของน้ำยา เซอร์วิสวาล์ว และตัวกรอง", "check": "วัดแรงดัน Low Side และตรวจแฟร์นัท", "repair": "ซ่อมจุดรั่ว แวคคั่มเติมน้ำยา"}, {"id": "Fujitsu-0", "brand": "Fujitsu", "model": "Nocria / Inverter (LED)", "code": "ไฟ Timer กระพริบ 1 ครั้ง", "symptom": "เซ็นเซอร์อุณหภูมิห้อง (Room Thermistor) ผิดปกติ", "fix": "ตรวจปลั๊กและวัดค่าความต้านทานเซ็นเซอร์ห้อง", "check": "ตรวจสายขาด/หนูกัดบนบอร์ด Indoor", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Fujitsu-1", "brand": "Fujitsu", "model": "Nocria / Inverter (LED)", "code": "ไฟ Timer กระพริบ 2 ครั้ง", "symptom": "เซ็นเซอร์ท่อคอยล์เย็น (Heat Exchanger) ผิดปกติ", "fix": "วัดค่า R เซ็นเซอร์ท่อและตรวจน้ำแข็งเกาะ", "check": "ตรวจจุดยึดกระเปาะเซ็นเซอร์", "repair": "เปลี่ยนเซ็นเซอร์ท่อคอยล์เย็น"}, {"id": "Fujitsu-2", "brand": "Fujitsu", "model": "Nocria / Inverter (LED)", "code": "ไฟ Timer กระพริบ 5 ครั้ง", "symptom": "มอเตอร์พัดลมคอยล์เย็นผิดปกติ", "fix": "ตรวจการหมุนใบพัด สัญญาณ FG และไฟเลี้ยง DC", "check": "ตรวจฝุ่นเกาะใบพัดและขั้วต่อ", "repair": "เปลี่ยนมอเตอร์หรือบอร์ด Indoor"}, {"id": "Fujitsu-3", "brand": "Fujitsu", "model": "Nocria / Inverter (LED)", "code": "ไฟ Timer กระพริบ 6 ครั้ง", "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง", "fix": "ตรวจสายเชื่อมต่อและรีเซ็ตไฟเมน", "check": "วัดไฟสื่อสารและฟิวส์", "repair": "ซ่อมสายสัญญาณ/บอร์ด"}, {"id": "Fujitsu-4", "brand": "Fujitsu", "model": "Nocria / Inverter (LED)", "code": "ไฟ Timer กระพริบ 8 ครั้ง", "symptom": "กระแสเกิน / วงจร Inverter Outdoor ผิดปกติ", "fix": "ตรวจฉนวนคอมเพรสเซอร์ การระบายความร้อน และ IPM", "check": "วัดกระแสรันและแรงดันไฟบ้าน", "repair": "ตรวจแยกบอร์ด Outdoor กับคอมเพรสเซอร์"}, {"id": "Sanden-0", "brand": "Sanden", "model": "Split / Inverter", "code": "E1", "symptom": "เซ็นเซอร์อุณหภูมิห้องขัดข้อง", "fix": "วัดค่า R เซ็นเซอร์ห้องและตรวจขั้วต่อ", "check": "ตรวจปลั๊กบนบอร์ดคอยล์เย็น", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Sanden-1", "brand": "Sanden", "model": "Split / Inverter", "code": "E3", "symptom": "รอบพัดลมคอยล์เย็นผิดปกติ", "fix": "ตรวจใบพัด มอเตอร์ และสัญญาณรอบ", "check": "ตรวจสิ่งกีดขวางและไฟเลี้ยง", "repair": "เปลี่ยนมอเตอร์พัดลมหรือบอร์ด"}, {"id": "Sanden-2", "brand": "Sanden", "model": "Split / Inverter", "code": "E6", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ตรวจสายสัญญาณและจุดต่อขั้ว", "check": "วัดไฟสื่อสารและฟิวส์", "repair": "ย้ำขั้วต่อ/เปลี่ยนสาย"}, {"id": "Sanden-3", "brand": "Sanden", "model": "Split / Inverter", "code": "P4", "symptom": "โมดูล Inverter / คอมเพรสเซอร์ป้องกันความร้อนสูง", "fix": "ล้างคอยล์ร้อน ตรวจน้ำยาและซิลิโคน IPM", "check": "วัดกระแสและอุณหภูมิท่อ", "repair": "แก้การระบายความร้อน/ตรวจบอร์ด"}, {"id": "Bosch-0", "brand": "Bosch", "model": "Climate Inverter", "code": "E1", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "วัดค่า R เซ็นเซอร์ห้องและตรวจปลั๊ก", "check": "ตรวจสายไฟและขั้วต่อ Indoor", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Bosch-1", "brand": "Bosch", "model": "Climate Inverter", "code": "E6", "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง", "fix": "ตรวจสายสัญญาณและจุดต่อ", "check": "วัดไฟสื่อสารและฟิวส์บอร์ด", "repair": "ซ่อมสายสัญญาณ/บอร์ด"}, {"id": "Bosch-2", "brand": "Bosch", "model": "Climate Inverter", "code": "P0", "symptom": "กระแสเกิน / IPM โอเวอร์โหลด", "fix": "ล้างคอยล์ร้อน ตรวจน้ำยาและฉนวนคอมเพรสเซอร์", "check": "วัดกระแสและแรงดันระบบ", "repair": "ตรวจบอร์ด Inverter/คอมเพรสเซอร์"}, {"id": "Bosch-3", "brand": "Bosch", "model": "Climate Inverter", "code": "P1", "symptom": "แรงดันไฟตกหรือไฟเกิน", "fix": "ตรวจระบบไฟอาคารและเบรกเกอร์", "check": "วัดไฟ L-N ขณะรัน", "repair": "แก้ระบบไฟ/ใช้ตัวปรับแรงดัน"}, {"id": "Aux-0", "brand": "Aux", "model": "Inverter / Wall", "code": "E1", "symptom": "เซ็นเซอร์อุณหภูมิห้องผิดปกติ", "fix": "วัดค่า R เซ็นเซอร์ห้องและตรวจปลั๊ก", "check": "ตรวจสายไฟและจุดต่อบอร์ด", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Aux-1", "brand": "Aux", "model": "Inverter / Wall", "code": "E2", "symptom": "เซ็นเซอร์ท่อคอยล์เย็นผิดปกติ", "fix": "ตรวจน้ำแข็งเกาะแผงและวัดค่า R เซ็นเซอร์", "check": "ตรวจปลั๊กบนบอร์ด Indoor", "repair": "เปลี่ยนเซ็นเซอร์ท่อ"}, {"id": "Aux-2", "brand": "Aux", "model": "Inverter / Wall", "code": "E6", "symptom": "การสื่อสาร Indoor–Outdoor ขัดข้อง", "fix": "ตรวจสายสัญญาณและจุดต่อ", "check": "วัดไฟสื่อสารและฟิวส์", "repair": "ย้ำขั้วต่อ/เปลี่ยนสาย"}, {"id": "Aux-3", "brand": "Aux", "model": "Inverter / Wall", "code": "P4", "symptom": "ป้องกันคอมเพรสเซอร์ / โมดูล Inverter", "fix": "ล้างคอยล์ร้อน ตรวจน้ำยาและ IPM", "check": "วัดกระแสและอุณหภูมิท่อ", "repair": "แก้การระบายความร้อน/ตรวจบอร์ด"}, {"id": "Colt-0", "brand": "Colt", "model": "Split / Inverter", "code": "F1", "symptom": "เซ็นเซอร์อุณหภูมิห้องขัดข้อง", "fix": "วัดค่า R เซ็นเซอร์ห้องและตรวจขั้วต่อ", "check": "ตรวจสายไฟคอยล์เย็น", "repair": "เปลี่ยนเซ็นเซอร์ห้อง"}, {"id": "Colt-1", "brand": "Colt", "model": "Split / Inverter", "code": "F2", "symptom": "เซ็นเซอร์ท่อคอยล์เย็นขัดข้อง", "fix": "วัดค่า R เซ็นเซอร์ท่อและล้างแผง", "check": "ตรวจน้ำแข็งเกาะแผง", "repair": "เปลี่ยนเซ็นเซอร์ท่อ"}, {"id": "Colt-2", "brand": "Colt", "model": "Split / Inverter", "code": "E6", "symptom": "การสื่อสารระหว่างคอยล์เย็นและคอยล์ร้อนขัดข้อง", "fix": "ตรวจสายสัญญาณและจุดต่อขั้ว", "check": "วัดไฟสื่อสารและฟิวส์", "repair": "ซ่อมสายสัญญาณ/บอร์ด"}];
