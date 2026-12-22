/**
 * ClassF Academy — Mock Data Store
 * ครอบคลุมหลักสูตร ม.1 – ม.6 | 3 หมวดวิชา (ภาษาไทย, คณิตศาสตร์, ภาษาอังกฤษ)
 * พร้อมชุดข้อสอบจริง 24 ข้อ (เฉลยละเอียด) และกระดานถาม-ตอบ
 */

const SUBJECTS = {
  thai: {
    id: 'thai',
    name: 'ภาษาไทย',
    shortName: 'ไทย',
    enName: 'Thai Language',
    tagline: 'หลักภาษา วรรณคดี และการอ่านเขียนวิเคราะห์',
    description: 'ปูพื้นฐานภาษาไทยตั้งแต่หลักภาษา การแต่งคำประพันธ์ จนถึงการวิเคราะห์บทความและเตรียมสอบ A-Level',
    color: '#D9533F',
    softBg: '#FFF1EE',
    border: '#FAD4CD',
    gradient: 'linear-gradient(135deg, #E8644F 0%, #C93E2B 100%)',
    stats: { courses: 6, hours: 108, questions: 360 }
  },
  math: {
    id: 'math',
    name: 'คณิตศาสตร์',
    shortName: 'คณิต',
    enName: 'Mathematics',
    tagline: 'เข้าใจที่มา คิดเป็นระบบ ทำโจทย์ได้จริง',
    description: 'เน้นความเข้าใจไม่ท่องจำ ตั้งแต่จำนวนเต็ม สมการ เรขาคณิต ฟังก์ชัน จนถึงแคลคูลัสและความน่าจะเป็น',
    color: '#2563EB',
    softBg: '#EFF6FF',
    border: '#BFDBFE',
    gradient: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
    stats: { courses: 6, hours: 156, questions: 540 }
  },
  eng: {
    id: 'eng',
    name: 'ภาษาอังกฤษ',
    shortName: 'อังกฤษ',
    enName: 'English',
    tagline: 'ไวยากรณ์ คำศัพท์ การอ่าน และสื่อสารมั่นใจ',
    description: 'เชื่อมโยง Grammar เข้ากับสถานการณ์จริง พร้อมเทคนิค Reading, Cloze Test และ Conversation พิชิตทุกสนามสอบ',
    color: '#0D9488',
    softBg: '#F0FDFA',
    border: '#99F6E4',
    gradient: 'linear-gradient(135deg, #14B8A6 0%, #0F766E 100%)',
    stats: { courses: 6, hours: 126, questions: 420 }
  }
};

const COURSES = [
  // ================= ม.1 =================
  {
    id: 'thai-m1',
    subject: 'thai',
    grade: 1,
    levelGroup: 'junior',
    code: 'TH-101',
    title: 'ภาษาไทย ม.1 พิชิตหลักภาษาและคำประพันธ์',
    subtitle: 'สรุปชนิดของคำ ประโยคพื้นฐาน และกาพย์ยานี 11 แบบเข้าใจง่าย',
    instructor: 'ครูพิมพ์ชนก วัฒนากูล',
    instructorRole: 'เกียรตินิยมอันดับ 1 อักษรศาสตร์ จุฬาฯ',
    lessons: 24,
    hours: 16,
    priceTerm: 1290,
    priceYear: 2190,
    rating: 4.9,
    students: 1420,
    badge: 'ยอดนิยม ม.ต้น',
    highlights: ['สรุปผังความคิดทุกบท', 'แบบฝึกหัดท้ายคลิป 120 ข้อ', 'เฉลยละเอียดทุกข้อ'],
    syllabus: [
      'หน่วยที่ 1: เสียงในภาษาไทยและไตรยางศ์',
      'หน่วยที่ 2: ชนิดและหน้าที่ของคำในประโยค',
      'หน่วยที่ 3: การสร้างคำประสม คำซ้อน คำซ้ำ',
      'หน่วยที่ 4: การอ่านจับใจความและวรรณคดี ม.1',
      'หน่วยที่ 5: ฉันทลักษณ์และการแต่งกาพย์ยานี 11'
    ]
  },
  {
    id: 'math-m1',
    subject: 'math',
    grade: 1,
    levelGroup: 'junior',
    code: 'MA-101',
    title: 'คณิตศาสตร์ ม.1 ปูฐานแน่นเข้าสู่มัธยม',
    subtitle: 'จำนวนเต็ม ทศนิยม เศษส่วน เลขยกกำลัง และสมการเชิงเส้นตัวแปรเดียว',
    instructor: 'ครูณัฐพล ศิริเจริญ',
    instructorRole: 'ประสบการณ์สอนคณิตมัธยมกว่า 10 ปี',
    lessons: 32,
    hours: 24,
    priceTerm: 1490,
    priceYear: 2490,
    rating: 4.9,
    students: 2180,
    badge: 'แนะนำเริ่มต้น',
    highlights: ['ปูพื้นฐานตั้งแต่ศูนย์', 'โจทย์ไต่ระดับง่ายไปยาก', 'ถามตอบข้อสงสัยได้ 24 ชม.'],
    syllabus: [
      'หน่วยที่ 1: จำนวนเต็มและการบวกลบคูณหาร',
      'หน่วยที่ 2: การสร้างทางเรขาคณิตพื้นฐาน',
      'หน่วยที่ 3: เลขยกกำลังและสัญกรณ์วิทยาศาสตร์',
      'หน่วยที่ 4: ทศนิยมและเศษส่วนประยุกต์',
      'หน่วยที่ 5: สมการเชิงเส้นตัวแปรเดียวและโจทย์ปัญหา'
    ]
  },
  {
    id: 'eng-m1',
    subject: 'eng',
    grade: 1,
    levelGroup: 'junior',
    code: 'EN-101',
    title: 'ภาษาอังกฤษ ม.1 Grammar & Everyday Talk',
    subtitle: 'เข้าใจ Tense พื้นฐาน คำนาม สรรพนาม พร้อมฝึกบทสนทนาที่ใช้ได้จริง',
    instructor: 'ครูกานต์พิชชา ลีลาวงศ์',
    instructorRole: 'M.A. TESOL & อดีตนักเรียนแลกเปลี่ยน',
    lessons: 28,
    hours: 20,
    priceTerm: 1390,
    priceYear: 2290,
    rating: 4.8,
    students: 1760,
    badge: 'สอนสนุก',
    highlights: ['จำ Tense ด้วยไทม์ไลน์', 'คลังศัพท์ 500 คำสำคัญ', 'ควิซวัดความเข้าใจทุกบท'],
    syllabus: [
      'Unit 1: Parts of Speech & Sentence Structure',
      'Unit 2: Present Simple vs Present Continuous',
      'Unit 3: Past Simple & Common Irregular Verbs',
      'Unit 4: Countable/Uncountable Nouns & Quantifiers',
      'Unit 5: Reading Short Stories & Everyday Conversation'
    ]
  },

  // ================= ม.2 =================
  {
    id: 'thai-m2',
    subject: 'thai',
    grade: 2,
    levelGroup: 'junior',
    code: 'TH-201',
    title: 'ภาษาไทย ม.2 วิเคราะห์ประโยคและกลอนสุภาพ',
    subtitle: 'เจาะลึกคำราชาศัพท์ ประโยคความรวม ความซ้อน และวรรณคดีสำคัญ ม.2',
    instructor: 'ครูพิมพ์ชนก วัฒนากูล',
    instructorRole: 'เกียรตินิยมอันดับ 1 อักษรศาสตร์ จุฬาฯ',
    lessons: 24,
    hours: 17,
    priceTerm: 1290,
    priceYear: 2190,
    rating: 4.8,
    students: 1180,
    badge: null,
    highlights: ['ตารางสรุปคำราชาศัพท์', 'เทคนิควิเคราะห์ประโยคไว', 'แนวข้อสอบกลางภาค-ปลายภาค'],
    syllabus: [
      'หน่วยที่ 1: คำที่มาจากภาษาบาลีและสันสกฤต',
      'หน่วยที่ 2: การวิเคราะห์ประโยคความเดียว ความรวม ความซ้อน',
      'หน่วยที่ 3: คำราชาศัพท์และการใช้ระดับภาษา',
      'หน่วยที่ 4: การเขียนบรรยาย พรรณนา และย่อความ',
      'หน่วยที่ 5: ฉันทลักษณ์กลอนสุภาพและวรรณคดี ม.2'
    ]
  },
  {
    id: 'math-m2',
    subject: 'math',
    grade: 2,
    levelGroup: 'junior',
    code: 'MA-201',
    title: 'คณิตศาสตร์ ม.2 พีทาโกรัสและพหุนาม',
    subtitle: 'ทฤษฎีบทพีทาโกรัส พหุนาม การแยกตัวประกอบ และการแปลงทางเรขาคณิต',
    instructor: 'ครูณัฐพล ศิริเจริญ',
    instructorRole: 'ประสบการณ์สอนคณิตมัธยมกว่า 10 ปี',
    lessons: 34,
    hours: 25,
    priceTerm: 1490,
    priceYear: 2490,
    rating: 4.9,
    students: 1840,
    badge: 'ขายดี',
    highlights: ['ภาพเคลื่อนไหวช่วยเห็นภาพ 3 มิติ', 'สูตรลัดพร้อมวิธีพิสูจน์', 'คลังข้อสอบแยกบท'],
    syllabus: [
      'หน่วยที่ 1: ทฤษฎีบทพีทาโกรัสและการประยุกต์',
      'หน่วยที่ 2: ความรู้เบื้องต้นเกี่ยวกับจำนวนจริง',
      'หน่วยที่ 3: ปริซึม ทรงกระบอก พื้นที่ผิวและปริมาตร',
      'หน่วยที่ 4: พหุนามและการแยกตัวประกอบดีกรีสอง',
      'หน่วยที่ 5: สถิติและการวิเคราะห์ข้อมูลเบื้องต้น'
    ]
  },
  {
    id: 'eng-m2',
    subject: 'eng',
    grade: 2,
    levelGroup: 'junior',
    code: 'EN-201',
    title: 'ภาษาอังกฤษ ม.2 Reading & Core Grammar',
    subtitle: 'ต่อยอด Comparison, Modal Verbs, Passive Voice และฝึกจับใจความบทความ',
    instructor: 'ครูกานต์พิชชา ลีลาวงศ์',
    instructorRole: 'M.A. TESOL & อดีตนักเรียนแลกเปลี่ยน',
    lessons: 28,
    hours: 20,
    priceTerm: 1390,
    priceYear: 2290,
    rating: 4.8,
    students: 1350,
    badge: null,
    highlights: ['เทคนิค Skimming & Scanning', 'แยกแยะ Passive Voice แม่นยำ', 'แบบฝึกหัด Error เบื้องต้น'],
    syllabus: [
      'Unit 1: Degrees of Comparison & Connectors',
      'Unit 2: Future Forms & First Conditional',
      'Unit 3: Modal Verbs in Context',
      'Unit 4: Introduction to Passive Voice',
      'Unit 5: Reading Comprehension & Inference'
    ]
  },

  // ================= ม.3 =================
  {
    id: 'thai-m3',
    subject: 'thai',
    grade: 3,
    levelGroup: 'junior',
    code: 'TH-301',
    title: 'ภาษาไทย ม.3 สรุปครบเตรียมสอบเข้า ม.4',
    subtitle: 'ทบทวนหลักภาษา ม.ต้น ทั้งหมด คำต่างประเทศ โวหารภาพพจน์ และข้อสอบจริง',
    instructor: 'ครูพิมพ์ชนก วัฒนากูล',
    instructorRole: 'เกียรตินิยมอันดับ 1 อักษรศาสตร์ จุฬาฯ',
    lessons: 28,
    hours: 19,
    priceTerm: 1590,
    priceYear: 2590,
    rating: 5.0,
    students: 2640,
    badge: 'เตรียมสอบเข้า ม.4',
    highlights: ['รวมข้อสอบแข่งขันย้อนหลัง', 'สรุป 1 หน้าก่อนเข้าห้องสอบ', 'เฉลยวิธีตัดช้อยส์ละเอียด'],
    syllabus: [
      'หน่วยที่ 1: สรุปคำยืมภาษาต่างประเทศ (บาลี สันสกฤต เขมร จีน อังกฤษ)',
      'หน่วยที่ 2: โครงสร้างประโยคซับซ้อนและข้อบกพร่องในการสื่อสาร',
      'หน่วยที่ 3: โวหารภาพพจน์และการตีความวรรณคดี',
      'หน่วยที่ 4: การเขียนเรียงความและแสดงทรรศนะ',
      'หน่วยที่ 5: ตะลุยโจทย์ภาษาไทยสอบเข้า ม.4'
    ]
  },
  {
    id: 'math-m3',
    subject: 'math',
    grade: 3,
    levelGroup: 'junior',
    code: 'MA-301',
    title: 'คณิตศาสตร์ ม.3 ติวเข้มสอบเข้า ม.4',
    subtitle: 'สมการกำลังสอง พาราโบลา ระบบสมการ วงกลม ตรีโกณมิติ และความน่าจะเป็น',
    instructor: 'ครูธนกฤต เมธาวงศ์',
    instructorRole: 'อดีตผู้แทนโอลิมปิกคณิตศาสตร์ระดับประเทศ',
    lessons: 40,
    hours: 30,
    priceTerm: 1890,
    priceYear: 3190,
    rating: 4.9,
    students: 3120,
    badge: 'ยอดนิยมสูงสุด',
    highlights: ['ตะลุยโจทย์เตรียมอุดมฯ & MWIT', 'เฉลยทั้งวิธีตรงและวิธีลัด', 'Mock Exam พร้อมคะแนนวิเคราะห์'],
    syllabus: [
      'หน่วยที่ 1: ระบบสมการเชิงเส้นสองตัวแปร',
      'หน่วยที่ 2: วงกลม ความคล้าย และทฤษฎีมุม',
      'หน่วยที่ 3: สมการกำลังสองและกราฟพาราโบลา',
      'หน่วยที่ 4: อัตราส่วนตรีโกณมิติพื้นฐาน',
      'หน่วยที่ 5: ความน่าจะเป็นและตะลุยโจทย์เข้า ม.4'
    ]
  },
  {
    id: 'eng-m3',
    subject: 'eng',
    grade: 3,
    levelGroup: 'junior',
    code: 'EN-301',
    title: 'ภาษาอังกฤษ ม.3 Intensive เข้า ม.4',
    subtitle: 'รวบยอด Grammar 12 Tenses, If-Clause, Cloze Test และ Error Detection',
    instructor: 'ครูกานต์พิชชา ลีลาวงศ์',
    instructorRole: 'M.A. TESOL & อดีตนักเรียนแลกเปลี่ยน',
    lessons: 32,
    hours: 23,
    priceTerm: 1690,
    priceYear: 2790,
    rating: 4.9,
    students: 2450,
    badge: 'เตรียมสอบเข้า ม.4',
    highlights: ['เก็งคำศัพท์ออกสอบบ่อย 800 คำ', 'เทคนิคทำ Cloze Test ไว', 'ตะลุยข้อสอบจริงพร้อมเฉลย'],
    syllabus: [
      'Unit 1: Complete 12 Tenses Review',
      'Unit 2: Conditionals (Type 0, 1, 2, 3) & Wish',
      'Unit 3: Relative Clauses & Reported Speech',
      'Unit 4: Error Identification Strategies',
      'Unit 5: M.4 Entrance Reading & Mock Tests'
    ]
  },

  // ================= ม.4 =================
  {
    id: 'thai-m4',
    subject: 'thai',
    grade: 4,
    levelGroup: 'senior',
    code: 'TH-401',
    title: 'ภาษาไทย ม.4 หลักการอ่านเขียนและวรรณคดี',
    subtitle: 'ปูพื้นภาษาไทย ม.ปลาย การตีความสาร การเขียนเชิงวิชาการ และร้อยกรองชั้นสูง',
    instructor: 'ครูพิมพ์ชนก วัฒนากูล',
    instructorRole: 'เกียรตินิยมอันดับ 1 อักษรศาสตร์ จุฬาฯ',
    lessons: 24,
    hours: 18,
    priceTerm: 1490,
    priceYear: 2490,
    rating: 4.8,
    students: 980,
    badge: null,
    highlights: ['ฝึกตีความบทความเชิงลึก', 'โครงสร้างการเขียนโต้แย้ง', 'สรุปวรรณคดี ม.4 ครบทุกเรื่อง'],
    syllabus: [
      'หน่วยที่ 1: ธรรมชาติของภาษาและพลังแห่งภาษา',
      'หน่วยที่ 2: การจับประเด็น อนุมาน และประเมินค่าสาร',
      'หน่วยที่ 3: การใช้ภาษาเชิงเหตุผลและการโต้แย้ง',
      'หน่วยที่ 4: คำประพันธ์และโวหารในวรรณคดี ม.4',
      'หน่วยที่ 5: ฝึกวิเคราะห์ข้อสอบ TGAT/A-Level เบื้องต้น'
    ]
  },
  {
    id: 'math-m4',
    subject: 'math',
    grade: 4,
    levelGroup: 'senior',
    code: 'MA-401',
    title: 'คณิตศาสตร์ ม.4 เซต ตรรกศาสตร์ ฟังก์ชัน',
    subtitle: 'ปรับฐานคณิต ม.ปลาย ให้แน่นเปรี๊ยะทั้งเซต ตรรกศาสตร์ จำนวนจริง และเรขาคณิตวิเคราะห์',
    instructor: 'ครูธนกฤต เมธาวงศ์',
    instructorRole: 'อดีตผู้แทนโอลิมปิกคณิตศาสตร์ระดับประเทศ',
    lessons: 38,
    hours: 27,
    priceTerm: 1790,
    priceYear: 2990,
    rating: 4.9,
    students: 2340,
    badge: 'ฐานสำคัญ ม.ปลาย',
    highlights: ['พิสูจน์ตรรกศาสตร์เข้าใจจริง', 'เทคนิคแก้อสมการค่าสัมบูรณ์', 'แบบฝึกหัดไล่ระดับสู่ A-Level'],
    syllabus: [
      'หน่วยที่ 1: เซตและแผนภาพเวนน์ประยุกต์',
      'หน่วยที่ 2: ตรรกศาสตร์และการอ้างเหตุผล',
      'หน่วยที่ 3: จำนวนจริง สมการและอสมการค่าสัมบูรณ์',
      'หน่วยที่ 4: ความสัมพันธ์และฟังก์ชัน',
      'หน่วยที่ 5: เรขาคณิตวิเคราะห์และภาคตัดกรวย'
    ]
  },
  {
    id: 'eng-m4',
    subject: 'eng',
    grade: 4,
    levelGroup: 'senior',
    code: 'EN-401',
    title: 'ภาษาอังกฤษ ม.4 Academic English Foundation',
    subtitle: 'ยกระดับโครงสร้างประโยคซับซ้อน Participle, Subjunctive และ Reading ข่าววิชาการ',
    instructor: 'ครูกานต์พิชชา ลีลาวงศ์',
    instructorRole: 'M.A. TESOL & อดีตนักเรียนแลกเปลี่ยน',
    lessons: 28,
    hours: 20,
    priceTerm: 1590,
    priceYear: 2690,
    rating: 4.8,
    students: 1520,
    badge: null,
    highlights: ['ฝึกอ่านบทความระดับสากล', 'สรุป Root Word ช่วยเดาศัพท์', 'วิเคราะห์โครงสร้างประโยคยาว'],
    syllabus: [
      'Unit 1: Advanced Sentence Analysis & Clauses',
      'Unit 2: Gerunds, Infinitives & Participles',
      'Unit 3: Vocabulary Building with Roots & Affixes',
      'Unit 4: Academic Paragraph Reading & Tone',
      'Unit 5: Speaking & Presentation Essentials'
    ]
  },

  // ================= ม.5 =================
  {
    id: 'thai-m5',
    subject: 'thai',
    grade: 5,
    levelGroup: 'senior',
    code: 'TH-501',
    title: 'ภาษาไทย ม.5 การใช้ภาษาและวรรณกรรมวิจักษ์',
    subtitle: 'เจาะลึกการสื่อสารระดับสูง การเขียนบทความวิเคราะห์ และวรรณคดีเอก ม.5',
    instructor: 'ครูพิมพ์ชนก วัฒนากูล',
    instructorRole: 'เกียรตินิยมอันดับ 1 อักษรศาสตร์ จุฬาฯ',
    lessons: 24,
    hours: 18,
    priceTerm: 1490,
    priceYear: 2490,
    rating: 4.8,
    students: 890,
    badge: null,
    highlights: ['ฝึกวิเคราะห์แนวข้อสอบ A-Level', 'คลังข้อสอบภาษาไทยย้อนหลัง', 'เฉลยละเอียดทุกตัวเลือก'],
    syllabus: [
      'หน่วยที่ 1: หลักการสื่อความหมายและคำกำกวม',
      'หน่วยที่ 2: การเรียงลำดับข้อความและการขยายความ',
      'หน่วยที่ 3: การประเมินค่าและวิจารณ์วรรณกรรม',
      'หน่วยที่ 4: การวิเคราะห์วรรณคดี ม.5 (มหาเวสสันดรชาดก ฯลฯ)',
      'หน่วยที่ 5: เตรียมความพร้อม A-Level ภาษาไทย'
    ]
  },
  {
    id: 'math-m5',
    subject: 'math',
    grade: 5,
    levelGroup: 'senior',
    code: 'MA-501',
    title: 'คณิตศาสตร์ ม.5 ตรีโกณฯ เมทริกซ์ เวกเตอร์',
    subtitle: 'เจาะครบเนื้อหาหนักสุดของ ม.ปลาย ทั้งตรีโกณมิติ เอกซ์โพ-ลอการิทึม และจำนวนเชิงซ้อน',
    instructor: 'ครูธนกฤต เมธาวงศ์',
    instructorRole: 'อดีตผู้แทนโอลิมปิกคณิตศาสตร์ระดับประเทศ',
    lessons: 40,
    hours: 29,
    priceTerm: 1890,
    priceYear: 3190,
    rating: 4.9,
    students: 2050,
    badge: 'เนื้อหาเข้มข้น',
    highlights: ['สรุปสูตรตรีโกณมิติแบบจำง่าย', 'ฝึกมองโจทย์เมทริกซ์และเวกเตอร์', 'ข้อสอบประยุกต์ A-Level'],
    syllabus: [
      'หน่วยที่ 1: ฟังก์ชันตรีโกณมิติและการแก้สมการ',
      'หน่วยที่ 2: ฟังก์ชันเอกซ์โพเนนเชียลและลอการิทึม',
      'หน่วยที่ 3: เมทริกซ์และดีเทอร์มิแนนต์',
      'หน่วยที่ 4: เวกเตอร์ในสามมิติ',
      'หน่วยที่ 5: จำนวนเชิงซ้อนและหลักการนับเบื้องต้น'
    ]
  },
  {
    id: 'eng-m5',
    subject: 'eng',
    grade: 5,
    levelGroup: 'senior',
    code: 'EN-501',
    title: 'ภาษาอังกฤษ ม.5 Pre-TGAT & A-Level',
    subtitle: 'เตรียมความพร้อมสอบเข้ามหาวิทยาลัย เน้น Reading Speed, Idioms และ Text Completion',
    instructor: 'ครูกานต์พิชชา ลีลาวงศ์',
    instructorRole: 'M.A. TESOL & อดีตนักเรียนแลกเปลี่ยน',
    lessons: 30,
    hours: 21,
    priceTerm: 1690,
    priceYear: 2790,
    rating: 4.9,
    students: 1710,
    badge: 'ยอดนิยม ม.ปลาย',
    highlights: ['เจาะลึก Question Response', 'คลังศัพท์และสำนวน 1,000 คำ', 'แบบฝึกจับเวลาเหมือนสอบจริง'],
    syllabus: [
      'Unit 1: Inversion, Subjunctive & Emphasis',
      'Unit 2: Text Completion & Paragraph Organization',
      'Unit 3: High-Frequency Academic Vocabulary & Idioms',
      'Unit 4: Reading News, Infographics & Charts',
      'Unit 5: Pre-TGAT1 Diagnostic Quiz & Review'
    ]
  },

  // ================= ม.6 =================
  {
    id: 'thai-m6',
    subject: 'thai',
    grade: 6,
    levelGroup: 'senior',
    code: 'TH-601',
    title: 'ภาษาไทย ม.6 ตะลุย A-Level โค้งสุดท้าย',
    subtitle: 'สรุปรวบยอดทุกประเด็นที่ออกสอบ A-Level พร้อม Mock Exam จับเวลาจริง',
    instructor: 'ครูพิมพ์ชนก วัฒนากูล',
    instructorRole: 'เกียรตินิยมอันดับ 1 อักษรศาสตร์ จุฬาฯ',
    lessons: 26,
    hours: 20,
    priceTerm: 1790,
    priceYear: 2890,
    rating: 5.0,
    students: 2890,
    badge: 'A-Level ครบจบ',
    highlights: ['วิเคราะห์ข้อสอบจริงปีล่าสุด', 'เทคนิคตัดช้อยส์ไวใน 60 วินาที', 'Mock Exam 5 ชุดพร้อมเฉลย'],
    syllabus: [
      'หน่วยที่ 1: เก็งประเด็นการอ่านจับใจความ & ตีความ',
      'หน่วยที่ 2: การเขียน ลำดับข้อความ และข้อบกพร่องภาษา',
      'หน่วยที่ 3: การพูดและการฟังเชิงวิเคราะห์',
      'หน่วยที่ 4: หลักภาษาไทยที่ออกสอบบ่อยที่สุด',
      'หน่วยที่ 5: Full Mock Exam A-Level ภาษาไทย'
    ]
  },
  {
    id: 'math-m6',
    subject: 'math',
    grade: 6,
    levelGroup: 'senior',
    code: 'MA-601',
    title: 'คณิตศาสตร์ ม.6 แคลคูลัส สถิติ & A-Level 1',
    subtitle: 'ครบทั้งลำดับ-อนุกรม แคลคูลัสเบื้องต้น สถิติ-การแจกแจง และตะลุยข้อสอบจริง',
    instructor: 'ครูธนกฤต เมธาวงศ์',
    instructorRole: 'อดีตผู้แทนโอลิมปิกคณิตศาสตร์ระดับประเทศ',
    lessons: 36,
    hours: 28,
    priceTerm: 1990,
    priceYear: 3390,
    rating: 5.0,
    students: 3680,
    badge: 'A-Level ยอดฮิต',
    highlights: ['สรุปแคลคูลัสจบไวเข้าใจลึก', 'แยกข้อสอบตามบท + คละบท', 'วิเคราะห์จุดอ่อนรายข้อ'],
    syllabus: [
      'หน่วยที่ 1: ลำดับและอนุกรมอนันต์',
      'หน่วยที่ 2: ลิมิต ความต่อเนื่อง และอนุพันธ์',
      'หน่วยที่ 3: ปริพันธ์และพื้นที่ใต้เส้นโค้ง',
      'หน่วยที่ 4: สถิติ ตัวแปรสุ่ม และการแจกแจงปกติ',
      'หน่วยที่ 5: Full Mock Exam คณิตศาสตร์ประยุกต์ 1'
    ]
  },
  {
    id: 'eng-m6',
    subject: 'eng',
    grade: 6,
    levelGroup: 'senior',
    code: 'EN-601',
    title: 'ภาษาอังกฤษ ม.6 TGAT1 & A-Level พิชิต 80+',
    subtitle: 'ตะลุยข้อสอบทุกพาร์ท Speaking, Reading, Cloze Test และ Writing พร้อมเฉลยละเอียด',
    instructor: 'ครูกานต์พิชชา ลีลาวงศ์',
    instructorRole: 'M.A. TESOL & อดีตนักเรียนแลกเปลี่ยน',
    lessons: 34,
    hours: 24,
    priceTerm: 1890,
    priceYear: 3190,
    rating: 4.9,
    students: 3240,
    badge: 'TGAT + A-Level',
    highlights: ['เทคนิคบริหารเวลา 60-90 นาที', 'เจาะลึกคำศัพท์ซ้ำซ้อนในข้อสอบ', 'Mock Test เสมือนจริง 4 ชุด'],
    syllabus: [
      'Unit 1: TGAT1 Speaking & Conversation Mastery',
      'Unit 2: Paragraph Writing & Sentence Ordering',
      'Unit 3: Cloze Test & Vocabulary in Context',
      'Unit 4: A-Level Long Reading & Editorial Passages',
      'Unit 5: Full Timed Mock Exams & Feedback'
    ]
  }
];

const PRICING_PLANS = [
  {
    id: 'single-class',
    name: 'แพ็กเกจรายชั้น / รายวิชา',
    rangeLabel: 'เลือกได้ 1 ชั้น (เช่น ม.1 วิชาเดียว)',
    rangeBadge: '1 ระดับชั้น',
    description: 'เหมาะสำหรับผู้ที่ต้องการเจาะลึกหรือทดลองเรียนเฉพาะวิชาที่สนใจก่อน',
    priceTerm: 1290,
    priceTermPrefix: 'เริ่มต้น',
    priceYear: 2190,
    priceYearPrefix: 'เริ่มต้น',
    savePercent: 15,
    featured: false,
    accent: 'slate',
    included: [
      'เข้าเรียนได้ 1 คอร์สเต็มตามระดับชั้นที่เลือก',
      'คลังข้อสอบและเฉลยละเอียดเฉพาะบทเรียนนั้น',
      'เอกสารสรุป PDF ดาวน์โหลดได้ตลอดอายุคอร์ส',
      'ระบบถาม-ตอบกับติวเตอร์ประจำวิชา'
    ],
    rangeBreakdown: [
      'ภาษาไทย ม.1 – ม.6: 1,290 – 1,790 บาท/เทอม',
      'คณิตศาสตร์ ม.1 – ม.6: 1,490 – 1,990 บาท/เทอม',
      'ภาษาอังกฤษ ม.1 – ม.6: 1,390 – 1,890 บาท/เทอม'
    ]
  },
  {
    id: 'junior-bundle',
    name: 'แพ็กเกจครบช่วงชั้น ม.ต้น',
    rangeLabel: 'ม.1 – ม.3 (ครบ 3 วิชาหลัก)',
    rangeBadge: 'ม.1 → ม.3',
    description: 'คุ้มค่าที่สุดสำหรับน้อง ม.ต้น เรียนได้ครบภาษาไทย คณิตศาสตร์ และอังกฤษ ยาวถึงสอบเข้า ม.4',
    priceTerm: 3490,
    priceTermPrefix: '',
    priceYear: 5990,
    priceYearPrefix: '',
    savePercent: 32,
    featured: true,
    featuredLabel: 'แนะนำยอดนิยม',
    accent: 'cobalt',
    included: [
      'เข้าเรียนได้ทั้งหมด 9 คอร์ส (ไทย • คณิต • อังกฤษ ม.1–ม.3)',
      'คลังข้อสอบถาม-ตอบ + Mock สอบเข้า ม.4 พร้อมคะแนน',
      'วิเคราะห์จุดแข็ง-จุดอ่อนรายหัวข้ออัตโนมัติ',
      'ส่งคำถามไม่จำกัดครั้ง พร้อมติวเตอร์ตอบภายใน 24 ชม.'
    ],
    rangeBreakdown: [
      'เฉลี่ยเพียง 1,163 บาท/วิชา/เทอม',
      'ประหยัดกว่ารายคอร์สสูงสุด 32%'
    ]
  },
  {
    id: 'senior-bundle',
    name: 'แพ็กเกจครบช่วงชั้น ม.ปลาย',
    rangeLabel: 'ม.4 – ม.6 (ครบ 3 วิชาหลัก)',
    rangeBadge: 'ม.4 → ม.6',
    description: 'ครบทุกเนื้อหา ม.ปลาย เชื่อมตรงสู่การสอบ TGAT1 และ A-Level แบบมั่นใจ',
    priceTerm: 3990,
    priceTermPrefix: '',
    priceYear: 6890,
    priceYearPrefix: '',
    savePercent: 34,
    featured: false,
    accent: 'teal',
    included: [
      'เข้าเรียนได้ทั้งหมด 9 คอร์ส (ไทย • คณิต • อังกฤษ ม.4–ม.6)',
      'Full Mock Exam เสมือนจริง TGAT1 & A-Level',
      'เฉลยละเอียดทั้งวิธีตรง วิธีลัด และวิเคราะห์ตัวลวง',
      'รายงานความก้าวหน้าและกราฟคะแนนสอบย้อนหลัง'
    ],
    rangeBreakdown: [
      'เฉลี่ยเพียง 1,330 บาท/วิชา/เทอม',
      'รวมติวโค้งสุดท้าย ม.6 ครบทุกวิชา'
    ]
  },
  {
    id: 'all-access',
    name: 'All-Access เต็มรูปแบบ',
    rangeLabel: 'ม.1 – ม.6 (ครบ 18 คอร์ส)',
    rangeBadge: 'ม.1 → ม.6',
    description: 'ปลดล็อกทุกชั้นเรียนและทุกวิชาในระบบ เหมาะสำหรับผู้ที่ต้องการทบทวนพื้นฐานย้อนหลังหรือครอบครัวมีหลายคน',
    priceTerm: 4990,
    priceTermPrefix: '',
    priceYear: 8490,
    priceYearPrefix: '',
    savePercent: 45,
    featured: false,
    accent: 'dark',
    included: [
      'ปลดล็อกครบ 18 คอร์ส (ไทย • คณิต • อังกฤษ ม.1–ม.6)',
      'ทบทวนเนื้อหาเก่าและเรียนล่วงหน้าได้ทุกชั้นปี',
      'คลังข้อสอบรวมมากกว่า 1,300+ ข้อ พร้อมเฉลยละเอียด',
      'สิทธิ์ Priority Q&A และอัปเดตบทเรียนใหม่ฟรี'
    ],
    rangeBreakdown: [
      'เฉลี่ยเพียง 277 บาท/คอร์ส/เทอม',
      'เหมาะกับแผนองค์กร / โรงเรียน / แพ็กเกจครอบครัว'
    ]
  }
];

const QUIZ_BANK = {
  thai: {
    junior: {
      title: 'แบบทดสอบภาษาไทย ม.ต้น (ม.1–ม.3)',
      duration: '5 นาที',
      questions: [
        {
          id: 'th-j-1',
          gradeTag: 'ม.1',
          prompt: 'คำว่า "แม่น้ำ" เกิดจากการสร้างคำชนิดใด?',
          options: ['คำประสม', 'คำซ้อน', 'คำซ้ำ', 'คำมูลหลายพยางค์'],
          answer: 0,
          explanation: '"แม่" (มูล) + "น้ำ" (มูล) รวมกันเกิดความหมายใหม่ หมายถึงสายน้ำขนาดใหญ่ จึงเป็น "คำประสม" ครับ'
        },
        {
          id: 'th-j-2',
          gradeTag: 'ม.2',
          prompt: 'ประโยคใดเป็น "ประโยคความรวม" ที่มีเนื้อความขัดแย้งกัน?',
          options: [
            'น้องอ่านหนังสือและทำการบ้านทุกเย็น',
            'เขาตั้งใจซ้อมหนักแต่ทีมก็ยังไม่ชนะ',
            'ครูชมนักเรียนที่ส่งงานตรงเวลา',
            'ฝนตกหนักจึงทำให้น้ำท่วมถนน'
          ],
          answer: 1,
          explanation: 'ใช้สันธาน "แต่" เชื่อมสองประโยคที่มีเนื้อความขัดแย้งกัน จึงเป็นประโยคความรวมที่มีใจความขัดแย้งครับ'
        },
        {
          id: 'th-j-3',
          gradeTag: 'ม.3',
          prompt: 'คำว่า "เสด็จพระราชดำเนิน" มีความหมายตรงกับคำสามัญข้อใด?',
          options: ['นั่ง', 'นอน', 'ไป / เดินทาง', 'รับประทานอาหาร'],
          answer: 2,
          explanation: '"เสด็จพระราชดำเนิน" เป็นคำราชาศัพท์สำหรับพระมหากษัตริย์ หมายถึง การไป หรือการเดินทาง ครับ'
        },
        {
          id: 'th-j-4',
          gradeTag: 'ม.3',
          prompt: 'ข้อความ "เขาใจแข็งดั่งหินผา" ใช้โวหารภาพพจน์ชนิดใด?',
          options: ['อุปมา', 'อุปลักษณ์', 'บุคลาธิษฐาน', 'สัทพจน์'],
          answer: 0,
          explanation: 'มีการเปรียบเทียบว่าสิ่งหนึ่ง "เหมือน" อีกสิ่งหนึ่งโดยใช้คำเชื่อม "ดั่ง" จึงเป็น "อุปมา" ครับ (ถ้าใช้ "เป็น/คือ" จะเป็นอุปลักษณ์)'
        }
      ]
    },
    senior: {
      title: 'แบบทดสอบภาษาไทย ม.ปลาย (ม.4–ม.6)',
      duration: '5 นาที',
      questions: [
        {
          id: 'th-s-1',
          gradeTag: 'ม.4',
          prompt: 'ข้อใดใช้คำสันธานหรือการเรียบเรียงประโยคได้รัดกุมและถูกต้องที่สุด?',
          options: [
            'เพราะว่าเขาป่วยดังนั้นเขาจึงไม่มาโรงเรียน',
            'เขาป่วยจึงไม่มาโรงเรียน',
            'เนื่องจากการที่เขาป่วยเลยทำให้ไม่มาโรงเรียน',
            'เขาไม่มาโรงเรียนก็เพราะว่าเนื่องด้วยอาการป่วย'
          ],
          answer: 1,
          explanation: 'ข้ออื่นมีการใช้คำเชื่อมซ้ำซ้อนเกินจำเป็น เช่น "เพราะว่า...ดังนั้น...จึง..." ส่วน "เขาป่วยจึงไม่มาโรงเรียน" กระชับ ชัดเจน และถูกต้องที่สุดครับ'
        },
        {
          id: 'th-s-2',
          gradeTag: 'ม.5',
          prompt: 'ข้อความ "สายลมพัดกระซิบเบา ๆ ที่ริมหน้าต่าง" ปรากฏภาพพจน์ชนิดใด?',
          options: ['ปฏิพากย์', 'อธิพจน์', 'บุคลาธิษฐาน', 'นามนัย'],
          answer: 2,
          explanation: 'ให้สายลม (สิ่งไม่มีชีวิต) กระทำกิริยา "กระซิบ" เหมือนมนุษย์ เรียกว่า "บุคลาธิษฐาน" ครับ'
        },
        {
          id: 'th-s-3',
          gradeTag: 'ม.6',
          prompt: 'ข้อใดเป็นคำที่มาจากภาษา "บาลี" ทั้งหมด?',
          options: [
            'ปัญญา, วิชชา, มัคคุเทศก์',
            'ศึกษา, วิทยา, สรรพสินค้า',
            'ปรัชญา, เกษตร, อาทิตย์',
            'ธรรมดา, สวรรค์, ศิลปะ'
          ],
          answer: 0,
          explanation: 'สังเกตหลักภาษาบาลี: นิยมใช้ตัวสะกดตัวตาม (ญฺญ, ชฺช, คฺค) และไม่มี ศ ษ เช่น ปัญญา, วิชชา, มัคคุเทศก์ ส่วนข้ออื่นมี ศ, ษ, รร หรือ รฺ ซึ่งเป็นลักษณะสันสกฤตครับ'
        },
        {
          id: 'th-s-4',
          gradeTag: 'ม.6',
          prompt: 'ข้อใดกล่าวถึง "น้ำเสียง" ของข้อความ "เทคโนโลยีช่วยให้ชีวิตสบายขึ้น แต่เราควรใช้มันอย่างรู้เท่าทัน" ได้ถูกต้อง?',
          options: ['ประชดประชัน', 'เตือนสติและสมเหตุสมผล', 'สิ้นหวังและตำหนิ', 'โอ้อวดสรรพคุณ'],
          answer: 1,
          explanation: 'ผู้เขียนยอมรับข้อดีของเทคโนโลยีพร้อมชวนให้ระมัดระวังการใช้ จึงเป็นน้ำเสียงเชิงเตือนสติและให้ข้อคิดอย่างสมเหตุสมผลครับ'
        }
      ]
    }
  },
  math: {
    junior: {
      title: 'แบบทดสอบคณิตศาสตร์ ม.ต้น (ม.1–ม.3)',
      duration: '6 นาที',
      questions: [
        {
          id: 'ma-j-1',
          gradeTag: 'ม.1',
          prompt: 'ถ้า 3x - 7 = 14 ค่าของ x คือเท่าใด?',
          options: ['5', '6', '7', '8'],
          answer: 2,
          explanation: 'บวก 7 ทั้งสองข้างจะได้ 3x = 21 จากนั้นหารด้วย 3 ทั้งสองข้างจะได้ x = 7 ครับ'
        },
        {
          id: 'ma-j-2',
          gradeTag: 'ม.2',
          prompt: 'สามเหลี่ยมมุมฉากรูปหนึ่งมีด้านประกอบมุมฉากยาว 6 ซม. และ 8 ซม. ด้านตรงข้ามมุมฉากยาวกี่เซนติเมตร?',
          options: ['9 ซม.', '10 ซม.', '12 ซม.', '14 ซม.'],
          answer: 1,
          explanation: 'จากทฤษฎีบทพีทาโกรัส: c² = 6² + 8² = 36 + 64 = 100 ดังนั้น c = √100 = 10 ซม. ครับ'
        },
        {
          id: 'ma-j-3',
          gradeTag: 'ม.2',
          prompt: 'ผลแยกตัวประกอบของ x² - 9 คือข้อใด?',
          options: ['(x - 3)²', '(x + 3)²', '(x - 3)(x + 3)', '(x - 9)(x + 1)'],
          answer: 2,
          explanation: 'ใช้เอกลักษณ์ผลต่างกำลังสอง: a² - b² = (a - b)(a + b) ดังนั้น x² - 3² = (x - 3)(x + 3) ครับ'
        },
        {
          id: 'ma-j-4',
          gradeTag: 'ม.3',
          prompt: 'โยนเหรียญเที่ยงตรง 2 เหรียญพร้อมกัน 1 ครั้ง ความน่าจะเป็นที่จะออก "หัวทั้งสองเหรียญ" เท่ากับเท่าใด?',
          options: ['1/2', '1/3', '1/4', '2/3'],
          answer: 2,
          explanation: 'ปริภูมิตัวอย่างมี 4 กรณีคือ {HH, HT, TH, TT} และเหตุการณ์ที่ออกหัวทั้งคู่มี 1 กรณีคือ {HH} ดังนั้นความน่าจะเป็นคือ 1/4 ครับ'
        }
      ]
    },
    senior: {
      title: 'แบบทดสอบคณิตศาสตร์ ม.ปลาย (ม.4–ม.6)',
      duration: '7 นาที',
      questions: [
        {
          id: 'ma-s-1',
          gradeTag: 'ม.4',
          prompt: 'กำหนดให้ A = {1, 2, 3, 4} และ B = {3, 4, 5, 6} จงหา A ∩ B',
          options: ['{1, 2}', '{3, 4}', '{5, 6}', '{1, 2, 3, 4, 5, 6}'],
          answer: 1,
          explanation: 'อินเตอร์เซกชัน (∩) คือสมาชิกที่อยู่ทั้งในเซต A และเซต B ซึ่งได้แก่ 3 และ 4 ดังนั้น A ∩ B = {3, 4} ครับ'
        },
        {
          id: 'ma-s-2',
          gradeTag: 'ม.5',
          prompt: 'ค่าของ sin(30°) + cos(60°) มีค่าเท่ากับข้อใด?',
          options: ['0', '1/2', '1', '√3'],
          answer: 2,
          explanation: 'sin(30°) = 1/2 และ cos(60°) = 1/2 เมื่อนำมาบวกกันจะได้ 1/2 + 1/2 = 1 ครับ'
        },
        {
          id: 'ma-s-3',
          gradeTag: 'ม.5',
          prompt: 'ค่าของ log₂(32) เท่ากับเท่าใด?',
          options: ['4', '5', '6', '16'],
          answer: 1,
          explanation: 'เนื่องจาก 2⁵ = 32 ดังนั้นตามนิยามของลอการิทึม จะได้ log₂(32) = 5 ครับ'
        },
        {
          id: 'ma-s-4',
          gradeTag: 'ม.6',
          prompt: 'กำหนด f(x) = 3x² - 4x + 5 จงหาค่าอนุพันธ์ f\'(2)',
          options: ['4', '8', '12', '16'],
          answer: 1,
          explanation: 'หาอนุพันธ์จะได้ f\'(x) = 6x - 4 จากนั้นแทน x = 2 จะได้ f\'(2) = 6(2) - 4 = 12 - 4 = 8 ครับ'
        }
      ]
    }
  },
  eng: {
    junior: {
      title: 'แบบทดสอบภาษาอังกฤษ ม.ต้น (ม.1–ม.3)',
      duration: '5 นาที',
      questions: [
        {
          id: 'en-j-1',
          gradeTag: 'ม.1',
          prompt: 'Choose the correct verb: "Nicha usually ______ to school by bus."',
          options: ['go', 'goes', 'going', 'went'],
          answer: 1,
          explanation: 'คำว่า "usually" บอกกิจวัตรประจำวันจึงใช้ Present Simple Tense และประธาน "Nicha" เป็นเอกพจน์ กริยาต้องเติม -es เป็น "goes" ครับ'
        },
        {
          id: 'en-j-2',
          gradeTag: 'ม.2',
          prompt: 'Choose the correct sentence: "This exam is ______ than the last one."',
          options: ['difficult', 'more difficult', 'most difficult', 'difficulter'],
          answer: 1,
          explanation: 'มีคำว่า "than" แสดงการเปรียบเทียบขั้นกว่า (Comparative) และ difficult เป็นคำหลายพยางค์ จึงใช้ "more difficult" ครับ'
        },
        {
          id: 'en-j-3',
          gradeTag: 'ม.2',
          prompt: 'They ______ a movie together yesterday evening.',
          options: ['watch', 'watches', 'watched', 'are watching'],
          answer: 2,
          explanation: 'มีคำบอกเวลาในอดีต "yesterday evening" จึงต้องใช้ Past Simple Tense เปลี่ยนเป็น "watched" ครับ'
        },
        {
          id: 'en-j-4',
          gradeTag: 'ม.3',
          prompt: 'If it rains tomorrow, we ______ the football match.',
          options: ['cancel', 'will cancel', 'canceled', 'would cancel'],
          answer: 1,
          explanation: 'นี่คือ Conditional Sentence Type 1 (เหตุการณ์มีโอกาสเกิดจริงในอนาคต) โครงสร้าง: If + Present Simple, S + will + V.inf จึงตอบ "will cancel" ครับ'
        }
      ]
    },
    senior: {
      title: 'แบบทดสอบภาษาอังกฤษ ม.ปลาย (ม.4–ม.6)',
      duration: '6 นาที',
      questions: [
        {
          id: 'en-s-1',
          gradeTag: 'ม.4',
          prompt: 'The new library ______ by the end of next month.',
          options: ['completes', 'will complete', 'will be completed', 'has completed'],
          answer: 2,
          explanation: 'ประธาน "The new library" เป็นผู้ถูกกระทำ (Passive Voice) และมี "by the end of next month" จึงใช้ Future Passive: "will be completed" ครับ'
        },
        {
          id: 'en-s-2',
          gradeTag: 'ม.5',
          prompt: 'Hardly ______ the room when the phone started ringing.',
          options: ['he entered', 'did he enter', 'he had entered', 'had he entered'],
          answer: 3,
          explanation: 'โครงสร้าง Inversion เมื่อขึ้นต้นด้วย "Hardly" ต้องสลับกริยาช่วยขึ้นหน้าประธาน: Hardly + had + S + V.3 ... when + Past Simple ครับ'
        },
        {
          id: 'en-s-3',
          gradeTag: 'ม.6',
          prompt: 'Choose the closest synonym for "resilient" in: "Resilient students bounce back from setbacks."',
          options: ['fragile', 'adaptable', 'careless', 'stubborn'],
          answer: 1,
          explanation: '"resilient" หมายถึง ยืดหยุ่นและฟื้นตัวได้ไวจากอุปสรรค คำที่ความหมายใกล้เคียงที่สุดคือ "adaptable" (ปรับตัวได้ดี) ครับ'
        },
        {
          id: 'en-s-4',
          gradeTag: 'ม.6',
          prompt: 'In TGAT1 Speaking: "Would you mind lowering the volume a little?" — Best polite response:',
          options: ['Yes, I love it.', 'Not at all. I\'ll turn it down.', 'No, I hate music.', 'You\'re welcome.'],
          answer: 1,
          explanation: 'คำถาม "Would you mind...?" แปลว่า "คุณจะรังเกียจไหม..." ถ้าเต็มใจช่วยทำให้ตอบปฏิเสธความรังเกียจว่า "Not at all." (ไม่รังเกียจเลย) ครับ'
        }
      ]
    }
  }
};

const INITIAL_QA = [
  {
    id: 'qa-1',
    subject: 'math',
    grade: 'ม.3',
    author: 'น้องภูมิ (ม.3)',
    time: '12 นาทีที่แล้ว',
    question: 'ทำไมข้อสอบพีทาโกรัส บางข้อครูให้จำชุดเลข 3-4-5 กับ 5-12-13 ครับ มันช่วยยังไง?',
    answer: 'ชุดเลขพีทาโกรัส (Pythagorean Triples) ช่วยให้หาด้านที่หายไปได้ทันทีโดยไม่ต้องยกกำลังสองแล้วถอดรูทครับ เช่น เจอ 6 กับ 8 คือ 2 เท่าของ 3-4 จึงตอบ 10 ได้ภายใน 2 วินาทีเลยครับ',
    tutor: 'ครูณัฐพล ศิริเจริญ',
    likes: 18
  },
  {
    id: 'qa-2',
    subject: 'thai',
    grade: 'ม.6',
    author: 'น้องมายด์ (ม.6)',
    time: '1 ชั่วโมงที่แล้ว',
    question: 'วิธีแยกคำ "บาลี" กับ "สันสกฤต" แบบเร็วที่สุดในห้องสอบ A-Level ต้องดูอะไรก่อนคะ?',
    answer: 'ดูตัวอักษร "ศ, ษ, ฤ, ฤา, รร, ฑ" และพยัญชนะควบก่อนเลยครับ ถ้ามีตัวเหล่านี้ส่วนใหญ่เป็นสันสกฤต จากนั้นค่อยเช็กกฎตัวสะกด-ตัวตามถ้ายังแยกไม่ออกครับ',
    tutor: 'ครูพิมพ์ชนก วัฒนากูล',
    likes: 27
  },
  {
    id: 'qa-3',
    subject: 'eng',
    grade: 'ม.5',
    author: 'น้องเจมส์ (ม.5)',
    time: '3 ชั่วโมงที่แล้ว',
    question: 'คำว่า "Would you mind...?" ตอบ Yes หรือ No ถ้าเราโอเคที่จะทำให้ครับ ชอบสับสนตลอด',
    answer: 'จำง่าย ๆ ว่าถามว่า "รังเกียจไหม" ถ้าเรายินดีช่วย ให้ตอบ "No, not at all." หรือ "Of course not." แปลว่า ไม่รังเกียจเลยครับ อย่าตอบ Yes เพราะจะแปลว่า "รังเกียจ"!',
    tutor: 'ครูกานต์พิชชา ลีลาวงศ์',
    likes: 34
  }
];

const DEMO_ACCOUNTS = [
  {
    id: 'demo-m3',
    name: 'ธนภัทร สุขสมหวัง',
    nickname: 'น้องภูมิ',
    email: 'poom.m3@classf.demo',
    grade: 'ม.3',
    role: 'นักเรียน',
    plan: 'แพ็กเกจครบช่วงชั้น ม.ต้น (ม.1–ม.3)',
    enrolledIds: ['math-m3', 'eng-m3', 'thai-m3'],
    progress: { 'math-m3': 68, 'eng-m3': 52, 'thai-m3': 80 }
  },
  {
    id: 'demo-m6',
    name: 'พิมพ์มาดา อารีย์รักษ์',
    nickname: 'น้องมายด์',
    email: 'mind.m6@classf.demo',
    grade: 'ม.6',
    role: 'นักเรียน',
    plan: 'แพ็กเกจครบช่วงชั้น ม.ปลาย (ม.4–ม.6)',
    enrolledIds: ['thai-m6', 'math-m6', 'eng-m6'],
    progress: { 'thai-m6': 74, 'math-m6': 60, 'eng-m6': 86 }
  }
];
