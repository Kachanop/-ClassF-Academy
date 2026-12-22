/**
 * ClassF Academy — Interactive Mockup Controller
 * จัดการ Hero Presentation, ตัวกรองคอร์ส ม.1–ม.6, ตารางราคา,
 * ระบบถาม-ตอบ/ให้คะแนน/เฉลย, กระดาน Q&A และระบบล็อกอินจำลอง
 */

const STORAGE_KEY = 'classf_academy_state_v1';

const state = {
  subjectFilter: 'all',
  gradeFilter: 'all',
  searchQuery: '',
  billing: 'term', // 'term' | 'year'
  qaFilter: 'all',
  authTab: 'login',
  heroSlide: 0,
  quiz: {
    subject: 'thai',
    level: 'junior',
    index: 0,
    answers: {},
    submitted: false
  },
  user: null,
  quizHistory: [],
  qaList: [...INITIAL_QA],
  likedQa: {}
};

// ================= HELPERS =================
const formatBaht = (num) => `฿${Number(num).toLocaleString('th-TH')}`;

const escapeHtml = (str) =>
  String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.user) state.user = saved.user;
    if (Array.isArray(saved.quizHistory)) state.quizHistory = saved.quizHistory;
    if (Array.isArray(saved.qaList) && saved.qaList.length) state.qaList = saved.qaList;
    if (saved.likedQa) state.likedQa = saved.likedQa;
  } catch (err) {
    console.warn('Could not load saved state:', err);
  }
}

function persistState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        user: state.user,
        quizHistory: state.quizHistory,
        qaList: state.qaList,
        likedQa: state.likedQa
      })
    );
  } catch (err) {
    console.warn('Could not save state:', err);
  }
}

function showToast(message, type = 'default') {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    el.style.opacity = '0';
    el.style.transform = 'translateY(10px)';
    setTimeout(() => el.remove(), 260);
  }, 2800);
}

// ================= HERO SLIDESHOW =================
const SLIDE_LABELS = [
  'ภาพรวมหลักสูตร ม.1 – ม.6',
  'ระบบถาม-ตอบ & ให้คะแนนอัตโนมัติ',
  'แดชบอร์ดผู้เรียนหลังล็อกอิน'
];
let heroTimer = null;

function setHeroSlide(index) {
  state.heroSlide = index;
  document.querySelectorAll('.stage-slide').forEach((s, i) => {
    s.classList.toggle('active', i === index);
  });
  document.querySelectorAll('.stage-dot').forEach((d, i) => {
    d.classList.toggle('active', i === index);
  });
  const label = document.getElementById('stageSlideLabel');
  if (label) label.textContent = SLIDE_LABELS[index] || SLIDE_LABELS[0];
}

function startHeroAuto() {
  stopHeroAuto();
  heroTimer = setInterval(() => {
    setHeroSlide((state.heroSlide + 1) % SLIDE_LABELS.length);
  }, 4800);
}

function stopHeroAuto() {
  if (heroTimer) {
    clearInterval(heroTimer);
    heroTimer = null;
  }
}

// ================= SUBJECTS SHOWCASE =================
function renderSubjects() {
  const grid = document.getElementById('subjectsGrid');
  const icons = { thai: 'ก', math: '∑', eng: 'Aa' };

  grid.innerHTML = Object.values(SUBJECTS)
    .map(
      (s) => `
      <article class="subject-card" style="--subject-color:${s.color}; --subject-soft:${s.softBg}; --subject-border:${s.border};">
        <div class="subject-card-accent"></div>
        <div class="subject-icon-box">${icons[s.id]}</div>
        <div>
          <span class="sub-en">${s.enName}</span>
          <h3>${s.name}</h3>
          <p>${s.description}</p>
        </div>
        <div class="subject-stat-row">
          <div><strong>${s.stats.courses}</strong><span>คอร์สเรียน</span></div>
          <div><strong>${s.stats.hours} ชม.</strong><span>เนื้อหารวม</span></div>
          <div><strong>${s.stats.questions}+</strong><span>ข้อสอบ</span></div>
        </div>
        <button class="btn btn-outline btn-md" data-jump-subject="${s.id}" type="button">
          ดูคอร์ส${s.name}ทั้งหมด
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
        </button>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('[data-jump-subject]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.subjectFilter = btn.dataset.jumpSubject;
      state.gradeFilter = 'all';
      syncCourseFilterUI();
      renderCourses();
      document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

// ================= COURSES CATALOG =================
function syncCourseFilterUI() {
  document.querySelectorAll('#subjectFilters .pill-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.subject === state.subjectFilter);
  });
  document.querySelectorAll('#gradeFilters .grade-chip').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.grade === String(state.gradeFilter));
  });
}

function renderCourses() {
  const grid = document.getElementById('coursesGrid');
  const countEl = document.getElementById('courseResultCount');
  const q = state.searchQuery.trim().toLowerCase();

  const filtered = COURSES.filter((c) => {
    if (state.subjectFilter !== 'all' && c.subject !== state.subjectFilter) return false;
    if (state.gradeFilter !== 'all' && c.grade !== Number(state.gradeFilter)) return false;
    if (q) {
      const hay = `${c.title} ${c.subtitle} ${c.instructor} ม.${c.grade} ${SUBJECTS[c.subject].name} ${c.syllabus.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  countEl.textContent = `กำลังแสดง ${filtered.length} คอร์ส`;

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>ไม่พบคอร์สที่ตรงกับเงื่อนไข</h3>
        <p style="margin: 8px 0 16px;">ลองเปลี่ยนหมวดวิชา ระดับชั้น หรือคำค้นหาใหม่อีกครั้ง</p>
        <button class="btn btn-outline btn-sm" id="btnResetFilters" type="button">แสดงคอร์สทั้งหมด</button>
      </div>
    `;
    document.getElementById('btnResetFilters')?.addEventListener('click', () => {
      state.subjectFilter = 'all';
      state.gradeFilter = 'all';
      state.searchQuery = '';
      document.getElementById('courseSearch').value = '';
      syncCourseFilterUI();
      renderCourses();
    });
    return;
  }

  const priceKey = state.billing === 'year' ? 'priceYear' : 'priceTerm';
  const unitLabel = state.billing === 'year' ? '/ ปี' : '/ เทอม';

  grid.innerHTML = filtered
    .map((c) => {
      const subj = SUBJECTS[c.subject];
      const chipCls = c.subject === 'thai' ? 'chip-thai' : c.subject === 'math' ? 'chip-cobalt' : 'chip-teal';
      const enrolled = state.user?.enrolledIds?.includes(c.id);

      return `
        <article class="course-card" data-course-id="${c.id}">
          <div class="course-card-top">
            <div class="course-tags">
              <span class="grade-tag">ม.${c.grade}</span>
              <span class="chip ${chipCls}">${subj.name}</span>
              ${c.badge ? `<span class="badge-hot">${escapeHtml(c.badge)}</span>` : ''}
            </div>
            ${enrolled ? `<span class="chip" style="background:#ECFDF5;color:#059669;">ลงทะเบียนแล้ว</span>` : ''}
          </div>

          <h3>${escapeHtml(c.title)}</h3>
          <p>${escapeHtml(c.subtitle)}</p>

          <div class="course-meta-chips">
            <span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
              ${c.lessons} บทเรียน
            </span>
            <span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              ${c.hours} ชม.
            </span>
            <span>${c.students.toLocaleString('th-TH')} ผู้เรียน</span>
          </div>

          <div class="course-instructor">
            <span>${escapeHtml(c.instructor)}</span>
            <span class="course-rating">★ ${c.rating.toFixed(1)}</span>
          </div>

          <div class="course-footer">
            <div class="course-price">
              <strong>${formatBaht(c[priceKey])}</strong>
              <span>${unitLabel}</span>
            </div>
            <button class="btn btn-sm ${enrolled ? 'btn-outline' : 'btn-primary'}" type="button">
              ${enrolled ? 'ดูรายละเอียด' : 'ดูหลักสูตร'}
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('.course-card').forEach((card) => {
    card.addEventListener('click', () => openCourseModal(card.dataset.courseId));
  });
}

// ================= COURSE DETAIL MODAL =================
function openCourseModal(courseId) {
  const c = COURSES.find((item) => item.id === courseId);
  if (!c) return;
  const subj = SUBJECTS[c.subject];
  const priceKey = state.billing === 'year' ? 'priceYear' : 'priceTerm';
  const unitLabel = state.billing === 'year' ? 'บาท / ปี (12 เดือน)' : 'บาท / เทอม (6 เดือน)';
  const enrolled = state.user?.enrolledIds?.includes(c.id);
  const chipCls = c.subject === 'thai' ? 'chip-thai' : c.subject === 'math' ? 'chip-cobalt' : 'chip-teal';

  const content = document.getElementById('courseModalContent');
  content.innerHTML = `
    <div class="cm-header">
      <div class="course-tags">
        <span class="grade-tag">ม.${c.grade}</span>
        <span class="chip ${chipCls}">${subj.name}</span>
        <span class="chip chip-soft">${c.code}</span>
      </div>
      <h3 id="courseModalTitle">${escapeHtml(c.title)}</h3>
      <p>${escapeHtml(c.subtitle)}</p>
      <div class="cm-stats">
        <span>ผู้สอน: <strong>${escapeHtml(c.instructor)}</strong> (${escapeHtml(c.instructorRole)})</span>
      </div>
      <div class="cm-stats">
        <span>${c.lessons} บทเรียน</span>
        <span>•</span>
        <span>${c.hours} ชั่วโมงเรียน</span>
        <span>•</span>
        <span>คะแนนรีวิว ★ ${c.rating.toFixed(1)} (${c.students.toLocaleString('th-TH')} ผู้เรียน)</span>
      </div>
    </div>

    <div style="margin-bottom: 16px;">
      <strong style="font-size:0.95rem;">จุดเด่นของคอร์ส</strong>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:9px;">
        ${c.highlights.map((h) => `<span class="chip chip-soft">✓ ${escapeHtml(h)}</span>`).join('')}
      </div>
    </div>

    <strong style="font-size:0.95rem;">โครงสร้างบทเรียน (Syllabus)</strong>
    <ul class="cm-syllabus">
      ${c.syllabus.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
    </ul>

    <div class="cm-buy-bar">
      <div>
        <span style="display:block;font-size:0.78rem;color:var(--ink-muted);">ราคาคอร์ส (${state.billing === 'year' ? 'รายปี' : 'รายเทอม'})</span>
        <strong style="font-size:1.55rem;letter-spacing:-0.02em;">${formatBaht(c[priceKey])}</strong>
        <span style="font-size:0.84rem;color:var(--ink-muted);"> ${unitLabel}</span>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-outline btn-md" id="cmTryQuizBtn" type="button">ลองทำข้อสอบวิชานี้</button>
        <button class="btn ${enrolled ? 'btn-outline' : 'btn-accent'} btn-md" id="cmEnrollBtn" type="button">
          ${enrolled ? 'เปิดดูในแดชบอร์ด' : 'ลงทะเบียนทดลอง (Mock)'}
        </button>
      </div>
    </div>
  `;

  document.getElementById('cmTryQuizBtn').addEventListener('click', () => {
    closeModal('courseModal');
    state.quiz.subject = c.subject;
    state.quiz.level = c.levelGroup;
    resetQuizRun();
    syncQuizConfigUI();
    renderQuizStage();
    document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('cmEnrollBtn').addEventListener('click', () => {
    if (!state.user) {
      closeModal('courseModal');
      openModal('authModal');
      showToast('กรุณาเข้าสู่ระบบก่อนลงทะเบียนคอร์ส (มีปุ่ม Demo 1 คลิกให้ครับ)');
      return;
    }
    if (enrolled) {
      closeModal('courseModal');
      openDashboard();
      return;
    }
    state.user.enrolledIds = [...new Set([...(state.user.enrolledIds || []), c.id])];
    state.user.progress = state.user.progress || {};
    state.user.progress[c.id] = 10;
    persistState();
    renderCourses();
    closeModal('courseModal');
    showToast(`ลงทะเบียนจำลอง "${c.title}" เรียบร้อยแล้ว`, 'success');
    openDashboard();
  });

  openModal('courseModal');
}

// ================= PRICING & MATRIX =================
function renderPricing() {
  const grid = document.getElementById('pricingGrid');
  const isYear = state.billing === 'year';
  const unitText = isYear ? '/ ปี (12 เดือน)' : '/ เทอม (6 เดือน)';

  grid.innerHTML = PRICING_PLANS.map((p) => {
    const price = isYear ? p.priceYear : p.priceTerm;
    const prefix = isYear ? p.priceYearPrefix : p.priceTermPrefix;
    const cardClasses = [
      'pricing-card',
      p.featured ? 'featured' : '',
      p.accent === 'dark' ? 'dark-plan' : ''
    ]
      .filter(Boolean)
      .join(' ');
    const btnCls = p.featured ? 'btn-accent' : p.accent === 'dark' ? 'btn-outline' : 'btn-primary';

    return `
      <article class="${cardClasses}">
        ${p.featured ? `<span class="featured-ribbon">${escapeHtml(p.featuredLabel)}</span>` : ''}
        <span class="range-pill">${escapeHtml(p.rangeBadge)}</span>
        <div>
          <h3>${escapeHtml(p.name)}</h3>
          <div style="font-size:0.82rem;font-weight:600;margin-top:4px;opacity:0.86;">${escapeHtml(p.rangeLabel)}</div>
        </div>
        <p>${escapeHtml(p.description)}</p>
        <div class="price-block">
          ${prefix ? `<span class="price-prefix">${escapeHtml(prefix)}</span>` : '<span class="price-prefix">ราคาสุทธิ</span>'}
          <span class="price-value">${formatBaht(price)}</span>
          <span class="price-unit"> ${unitText}</span>
        </div>
        <ul class="price-list">
          ${p.included
            .map(
              (item) => `
            <li>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              <span>${escapeHtml(item)}</span>
            </li>
          `
            )
            .join('')}
        </ul>
        <div class="range-mini-note">
          ${p.rangeBreakdown.map((r) => `<div>• ${escapeHtml(r)}</div>`).join('')}
        </div>
        <button class="btn ${btnCls} btn-block" data-plan-name="${escapeHtml(p.name)}" type="button" ${p.accent === 'dark' ? 'style="background:#fff;color:#0F172A;"' : ''}>
          เลือกแพ็กเกจนี้ (Mock)
        </button>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-plan-name]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!state.user) {
        openModal('authModal');
        showToast(`เข้าสู่ระบบเพื่อทดลองเลือก "${btn.dataset.planName}"`);
        return;
      }
      state.user.plan = btn.dataset.planName;
      persistState();
      showToast(`อัปเดตแพ็กเกจตัวอย่างเป็น "${btn.dataset.planName}" แล้ว`, 'success');
      openDashboard();
    });
  });

  // Render M.1–M.6 Price Matrix Table
  const tbody = document.getElementById('priceMatrixBody');
  const label = document.getElementById('matrixBillingLabel');
  label.textContent = isYear ? 'หน่วย: บาท / ปี (12 เดือน)' : 'หน่วย: บาท / เทอม (6 เดือน)';
  const pk = isYear ? 'priceYear' : 'priceTerm';

  tbody.innerHTML = [1, 2, 3, 4, 5, 6]
    .map((g) => {
      const th = COURSES.find((c) => c.grade === g && c.subject === 'thai');
      const ma = COURSES.find((c) => c.grade === g && c.subject === 'math');
      const en = COURSES.find((c) => c.grade === g && c.subject === 'eng');
      const sum = th[pk] + ma[pk] + en[pk];
      const rec =
        g <= 3
          ? `แพ็กเกจ ม.ต้น (${formatBaht(isYear ? 5990 : 3490)})`
          : `แพ็กเกจ ม.ปลาย (${formatBaht(isYear ? 6890 : 3990)})`;
      return `
        <tr>
          <td><strong>มัธยมศึกษาปีที่ ${g} (ม.${g})</strong></td>
          <td>${formatBaht(th[pk])}</td>
          <td>${formatBaht(ma[pk])}</td>
          <td>${formatBaht(en[pk])}</td>
          <td><strong>${formatBaht(sum)}</strong></td>
          <td><span class="chip ${g <= 3 ? 'chip-cobalt' : 'chip-teal'}">${rec}</span></td>
        </tr>
      `;
    })
    .join('');
}

// ================= INTERACTIVE QUIZ ENGINE =================
function getActiveQuizSet() {
  return QUIZ_BANK[state.quiz.subject][state.quiz.level];
}

function resetQuizRun() {
  state.quiz.index = 0;
  state.quiz.answers = {};
  state.quiz.submitted = false;
}

function syncQuizConfigUI() {
  document.querySelectorAll('#quizSubjectBtns .q-select-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.qsubject === state.quiz.subject);
  });
  document.querySelectorAll('#quizLevelBtns .q-level-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.qlevel === state.quiz.level);
  });
}

function renderQuizStage() {
  const stage = document.getElementById('quizStage');
  const quizSet = getActiveQuizSet();
  const total = quizSet.questions.length;
  const subj = SUBJECTS[state.quiz.subject];
  const letters = ['A', 'B', 'C', 'D'];

  const hintEl = document.getElementById('quizLoginHint');
  if (hintEl) {
    hintEl.textContent = state.user
      ? `ล็อกอินแล้วในชื่อ ${state.user.nickname || state.user.name} • คะแนนจะถูกบันทึกอัตโนมัติ`
      : 'เข้าสู่ระบบเพื่อบันทึกประวัติคะแนนลงแดชบอร์ดของฉัน';
  }

  if (state.quiz.submitted) {
    let score = 0;
    quizSet.questions.forEach((q) => {
      if (state.quiz.answers[q.id] === q.answer) score++;
    });
    const pct = Math.round((score / total) * 100);
    const radius = 46;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (pct / 100) * circumference;
    const ringColor = pct >= 75 ? '#059669' : pct >= 50 ? '#2563EB' : '#D97706';
    const headline =
      pct === 100
        ? 'ยอดเยี่ยมมาก! ทำได้เต็มทุกข้อ 🎉'
        : pct >= 75
          ? 'เก่งมาก! เข้าใจเนื้อหาแม่นยำ'
          : pct >= 50
            ? 'ทำได้ดี! ลองดูเฉลยข้อที่พลาดเพื่อต่อยอด'
            : 'เริ่มต้นได้ดีแล้ว ลองทบทวนคำอธิบายด้านล่างนะครับ';

    stage.innerHTML = `
      <div>
        <div class="result-summary">
          <div class="score-ring-wrap">
            <svg class="score-ring-svg" width="112" height="112" viewBox="0 0 112 112">
              <circle cx="56" cy="56" r="${radius}" fill="none" stroke="#E2E8F0" stroke-width="10"></circle>
              <circle cx="56" cy="56" r="${radius}" fill="none" stroke="${ringColor}" stroke-width="10"
                stroke-linecap="round"
                stroke-dasharray="${circumference}"
                stroke-dashoffset="${offset}"
                style="transition: stroke-dashoffset 0.8s var(--ease);"></circle>
            </svg>
            <div class="score-ring-text">
              <strong>${score}/${total}</strong>
              <span>${pct}%</span>
            </div>
          </div>
          <div class="result-copy">
            <span class="chip chip-soft" style="margin-bottom:8px;">${escapeHtml(quizSet.title)}</span>
            <h3>${headline}</h3>
            <p>${state.user ? 'บันทึกคะแนนรอบนี้ลงในประวัติการสอบของคุณเรียบร้อยแล้ว' : 'กดเข้าสู่ระบบเพื่อเก็บสถิติคะแนนย้อนหลังได้ครับ'}</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button class="btn btn-primary btn-sm" id="btnRetryQuiz" type="button">ทำชุดนี้อีกครั้ง</button>
              <button class="btn btn-outline btn-sm" id="btnNextSubjectQuiz" type="button">ลองวิชาถัดไป</button>
            </div>
          </div>
        </div>

        <h4 style="margin-bottom:12px;font-size:0.98rem;">เฉลยและคำอธิบายละเอียด (${total} ข้อ)</h4>
        <div class="review-list">
          ${quizSet.questions
            .map((q, idx) => {
              const chosen = state.quiz.answers[q.id];
              const isOk = chosen === q.answer;
              return `
                <div class="review-item ${isOk ? 'is-correct' : 'is-wrong'}">
                  <div class="review-head">
                    <div>
                      <span class="chip chip-soft" style="margin-right:6px;">ข้อ ${idx + 1} • ${q.gradeTag}</span>
                      <strong>${escapeHtml(q.prompt)}</strong>
                    </div>
                    <span class="review-status ${isOk ? 'ok' : 'bad'}">${isOk ? 'ตอบถูก' : 'ตอบผิด'}</span>
                  </div>
                  <div class="review-answers">
                    คำตอบของคุณ: <strong>${chosen !== undefined ? `${letters[chosen]}. ${escapeHtml(q.options[chosen])}` : 'ไม่ได้เลือก'}</strong>
                    ${!isOk ? ` • เฉลยที่ถูก: <strong style="color:#059669;">${letters[q.answer]}. ${escapeHtml(q.options[q.answer])}</strong>` : ''}
                  </div>
                  <div class="review-explain"><strong>คำอธิบาย:</strong> ${escapeHtml(q.explanation)}</div>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;

    document.getElementById('btnRetryQuiz').addEventListener('click', () => {
      resetQuizRun();
      renderQuizStage();
    });
    document.getElementById('btnNextSubjectQuiz').addEventListener('click', () => {
      const order = ['thai', 'math', 'eng'];
      state.quiz.subject = order[(order.indexOf(state.quiz.subject) + 1) % order.length];
      resetQuizRun();
      syncQuizConfigUI();
      renderQuizStage();
    });
    return;
  }

  // Active Question View
  const q = quizSet.questions[state.quiz.index];
  const selected = state.quiz.answers[q.id];
  const progressPct = ((state.quiz.index + 1) / total) * 100;
  const answeredCount = Object.keys(state.quiz.answers).length;
  const isLast = state.quiz.index === total - 1;

  stage.innerHTML = `
    <div>
      <div class="quiz-top-meta">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="chip ${state.quiz.subject === 'thai' ? 'chip-thai' : state.quiz.subject === 'math' ? 'chip-cobalt' : 'chip-teal'}">${subj.name}</span>
          <span class="grade-tag">${q.gradeTag}</span>
          <span style="font-size:0.84rem;color:var(--ink-muted);">${escapeHtml(quizSet.title)}</span>
        </div>
        <strong style="font-size:0.9rem;color:var(--ink-secondary);">ข้อที่ ${state.quiz.index + 1} / ${total}</strong>
      </div>

      <div class="quiz-progress-bar">
        <div class="quiz-progress-fill" style="width:${progressPct}%"></div>
      </div>

      <h3 class="quiz-question-title">${escapeHtml(q.prompt)}</h3>

      <div class="quiz-options">
        ${q.options
          .map(
            (opt, i) => `
          <button class="quiz-option ${selected === i ? 'selected' : ''}" data-opt-index="${i}" type="button">
            <span class="opt-letter">${letters[i]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `
          )
          .join('')}
      </div>
    </div>

    <div class="quiz-actions-row">
      <button class="btn btn-outline btn-md" id="btnQuizPrev" type="button" ${state.quiz.index === 0 ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : ''}>
        ย้อนกลับ
      </button>
      <span style="font-size:0.82rem;color:var(--ink-muted);">ตอบแล้ว ${answeredCount}/${total} ข้อ</span>
      ${
        isLast
          ? `<button class="btn btn-accent btn-md" id="btnQuizSubmit" type="button">ส่งคำตอบ & ดูเฉลย</button>`
          : `<button class="btn btn-primary btn-md" id="btnQuizNext" type="button">ข้อถัดไป</button>`
      }
    </div>
  `;

  stage.querySelectorAll('.quiz-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.quiz.answers[q.id] = Number(btn.dataset.optIndex);
      renderQuizStage();
    });
  });

  document.getElementById('btnQuizPrev')?.addEventListener('click', () => {
    if (state.quiz.index > 0) {
      state.quiz.index--;
      renderQuizStage();
    }
  });

  document.getElementById('btnQuizNext')?.addEventListener('click', () => {
    if (state.quiz.index < total - 1) {
      state.quiz.index++;
      renderQuizStage();
    }
  });

  document.getElementById('btnQuizSubmit')?.addEventListener('click', () => {
    if (Object.keys(state.quiz.answers).length < total) {
      showToast('กรุณาเลือกคำตอบให้ครบทุกข้อก่อนส่งนะครับ');
      return;
    }
    state.quiz.submitted = true;
    let score = 0;
    quizSet.questions.forEach((item) => {
      if (state.quiz.answers[item.id] === item.answer) score++;
    });
    state.quizHistory.unshift({
      id: `qh-${Date.now()}`,
      title: quizSet.title,
      subject: state.quiz.subject,
      score,
      total,
      pct: Math.round((score / total) * 100),
      date: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
    });
    state.quizHistory = state.quizHistory.slice(0, 10);
    persistState();
    renderQuizStage();
    showToast(`ตรวจคะแนนเรียบร้อย! ได้ ${score}/${total} ข้อ`, 'success');
  });
}

// ================= Q&A BOARD =================
function renderQa() {
  const list = document.getElementById('qaList');
  const items = state.qaList.filter((q) => state.qaFilter === 'all' || q.subject === state.qaFilter);

  list.innerHTML = items
    .map((item) => {
      const subj = SUBJECTS[item.subject];
      const chipCls = item.subject === 'thai' ? 'chip-thai' : item.subject === 'math' ? 'chip-cobalt' : 'chip-teal';
      const liked = Boolean(state.likedQa[item.id]);
      return `
        <article class="qa-card">
          <div class="qa-card-meta">
            <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
              <span class="chip ${chipCls}">${subj.name}</span>
              <span class="chip chip-soft">${escapeHtml(item.grade)}</span>
              <span>โดย ${escapeHtml(item.author)}</span>
            </div>
            <span>${escapeHtml(item.time)}</span>
          </div>
          <p class="qa-question">Q: ${escapeHtml(item.question)}</p>
          <div class="qa-answer-box">
            <strong>คำตอบจากติวเตอร์:</strong> ${escapeHtml(item.answer)}
            <div class="qa-answer-tutor">
              <span>ตอบโดย <strong>${escapeHtml(item.tutor)}</strong></span>
              <button class="like-btn ${liked ? 'liked' : ''}" data-like-id="${item.id}" type="button">
                ♥ ${item.likes + (liked ? 1 : 0)} เป็นประโยชน์
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  list.querySelectorAll('[data-like-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.likeId;
      state.likedQa[id] = !state.likedQa[id];
      persistState();
      renderQa();
    });
  });
}

const TUTOR_BY_SUBJECT = {
  thai: 'ครูพิมพ์ชนก วัฒนากูล',
  math: 'ครูณัฐพล ศิริเจริญ',
  eng: 'ครูกานต์พิชชา ลีลาวงศ์'
};

function setupQaForm() {
  document.getElementById('qaForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const subject = document.getElementById('qaSubject').value;
    const grade = document.getElementById('qaGrade').value;
    const question = document.getElementById('qaInput').value.trim();
    if (!question) return;

    const author = state.user ? `${state.user.nickname || state.user.name} (${grade})` : `ผู้เยี่ยมชม (${grade})`;
    const mockReplies = {
      thai: 'ได้รับคำถามแล้วครับ แนะนำให้สังเกตคำเชื่อมและบริบทของประโยคก่อนเสมอ ครูจะยกตัวอย่างข้อสอบจริงเทียบให้ดูในคลิปสรุปบทนี้ครับ (ข้อความตอบกลับจำลอง)',
      math: 'คำถามดีมากครับ ลองเขียนเงื่อนไขที่โจทย์กำหนดออกมาเป็นสมการหรือภาพก่อน จะเห็นความสัมพันธ์ของตัวแปรง่ายขึ้นมากครับ (ข้อความตอบกลับจำลอง)',
      eng: 'Great question! ลองดูตำแหน่งคำหน้า-หลังช่องว่างและคำบอกเวลาก่อน เพื่อแยก Tense กับ Part of Speech ได้เร็วขึ้นครับ (ข้อความตอบกลับจำลอง)'
    };

    const newItem = {
      id: `qa-${Date.now()}`,
      subject,
      grade,
      author,
      time: 'เมื่อสักครู่',
      question,
      answer: mockReplies[subject],
      tutor: TUTOR_BY_SUBJECT[subject],
      likes: 0
    };

    state.qaList.unshift(newItem);
    state.qaFilter = 'all';
    document.querySelectorAll('#qaFilterBar .pill-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.qasub === 'all');
    });
    document.getElementById('qaInput').value = '';
    persistState();
    renderQa();
    showToast('ส่งคำถามเรียบร้อย และจำลองคำตอบจากติวเตอร์แล้ว!', 'success');
  });
}

// ================= AUTH & DASHBOARD =================
function renderAuthNav() {
  const area = document.getElementById('authArea');
  if (!state.user) {
    area.innerHTML = `<button class="btn btn-primary btn-sm" id="btnOpenLogin" type="button">เข้าสู่ระบบ</button>`;
    document.getElementById('btnOpenLogin').addEventListener('click', () => openModal('authModal'));
    return;
  }
  const initial = (state.user.nickname || state.user.name || 'U').slice(0, 1);
  const label = state.user.nickname || state.user.name;
  area.innerHTML = `
    <button class="user-pill-btn" id="btnOpenDashboard" type="button" aria-label="เปิดแดชบอร์ดของฉัน">
      <span class="user-avatar">${escapeHtml(initial)}</span>
      <span>${escapeHtml(label)}</span>
    </button>
  `;
  document.getElementById('btnOpenDashboard').addEventListener('click', openDashboard);
}

function openDashboard() {
  if (!state.user) {
    openModal('authModal');
    return;
  }
  const content = document.getElementById('dashboardContent');
  const enrolledCourses = (state.user.enrolledIds || [])
    .map((id) => COURSES.find((c) => c.id === id))
    .filter(Boolean);

  document.getElementById('dashUserName').textContent = state.user.name;

  content.innerHTML = `
    <div class="dash-profile-card">
      <h4>${escapeHtml(state.user.name)}</h4>
      <p>${escapeHtml(state.user.email)} • ระดับชั้น ${escapeHtml(state.user.grade || 'ม.3')}</p>
      <span class="dash-plan-badge">${escapeHtml(state.user.plan || 'บัญชีทดลองใช้งาน')}</span>
    </div>

    <div class="dash-section">
      <h4>คอร์สที่ลงทะเบียน (${enrolledCourses.length})</h4>
      ${
        enrolledCourses.length
          ? enrolledCourses
              .map((c) => {
                const prog = state.user.progress?.[c.id] ?? 15;
                const subj = SUBJECTS[c.subject];
                return `
                  <div class="dash-course-item">
                    <div class="dash-course-top">
                      <span>${escapeHtml(c.title)}</span>
                      <span style="color:${subj.color};">${prog}%</span>
                    </div>
                    <div class="bar-track">
                      <div class="bar-fill" style="width:${prog}%;background:${subj.color};"></div>
                    </div>
                  </div>
                `;
              })
              .join('')
          : `<p style="font-size:0.86rem;color:var(--ink-muted);">ยังไม่มีคอร์สที่ลงทะเบียน ลองกดเลือกคอร์สจากหน้าเว็บได้เลยครับ</p>`
      }
    </div>

    <div class="dash-section">
      <h4>ประวัติคะแนนทำแบบทดสอบ (${state.quizHistory.length})</h4>
      ${
        state.quizHistory.length
          ? state.quizHistory
              .map(
                (h) => `
            <div class="dash-history-item">
              <div>
                <strong style="display:block;font-size:0.84rem;">${escapeHtml(h.title)}</strong>
                <span style="font-size:0.74rem;color:var(--ink-muted);">เวลา ${escapeHtml(h.date)} น.</span>
              </div>
              <span class="chip ${h.pct >= 75 ? 'chip-teal' : 'chip-cobalt'}">${h.score}/${h.total} (${h.pct}%)</span>
            </div>
          `
              )
              .join('')
          : `<p style="font-size:0.86rem;color:var(--ink-muted);">ยังไม่มีประวัติคะแนน ลองไปที่ส่วน "ทดลองทำข้อสอบ"</p>`
      }
    </div>

    <div style="margin-top:auto;padding-top:16px;border-top:1px solid var(--border);">
      <button class="btn btn-outline btn-block" id="btnLogout" type="button">ออกจากระบบ</button>
    </div>
  `;

  document.getElementById('btnLogout').addEventListener('click', () => {
    state.user = null;
    persistState();
    closeModal('dashboardDrawer');
    renderAuthNav();
    renderCourses();
    renderQuizStage();
    showToast('ออกจากระบบเรียบร้อยแล้ว');
  });

  document.getElementById('dashboardDrawer').classList.add('open');
  document.getElementById('dashboardDrawer').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function setupAuthModal() {
  document.querySelectorAll('.auth-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.authTab = tab.dataset.authtab;
      document.querySelectorAll('.auth-tab').forEach((t) => t.classList.toggle('active', t === tab));
      document.querySelectorAll('.register-only').forEach((el) => {
        el.classList.toggle('hidden', state.authTab !== 'register');
      });
      document.getElementById('authModalTitle').textContent =
        state.authTab === 'login' ? 'เข้าสู่ระบบ ClassF Academy' : 'สมัครสมาชิกใหม่ (Mock)';
      document.getElementById('authSubmitBtn').textContent =
        state.authTab === 'login' ? 'เข้าสู่ระบบ' : 'สร้างบัญชีผู้เรียน';
    });
  });

  document.getElementById('authForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('authEmail').value.trim();
    const password = document.getElementById('authPassword').value.trim();
    if (!email || password.length < 4) {
      showToast('กรุณากรอกอีเมลและรหัสผ่านอย่างน้อย 4 ตัวอักษร');
      return;
    }

    if (state.authTab === 'register') {
      const name = document.getElementById('authName').value.trim() || email.split('@')[0];
      const grade = document.getElementById('authGrade').value;
      state.user = {
        id: `user-${Date.now()}`,
        name,
        nickname: name.split(' ')[0],
        email,
        grade,
        plan: 'บัญชีทดลองใช้งาน (Free Mock)',
        enrolledIds: [],
        progress: {}
      };
      showToast(`สมัครสมาชิกสำเร็จ ยินดีต้อนรับ ${state.user.nickname}!`, 'success');
    } else {
      const found = DEMO_ACCOUNTS.find((a) => a.email === email);
      state.user = found
        ? { ...found, progress: { ...found.progress }, enrolledIds: [...found.enrolledIds] }
        : {
            id: `user-${Date.now()}`,
            name: email.split('@')[0],
            nickname: email.split('@')[0],
            email,
            grade: 'ม.3',
            plan: 'บัญชีทดลองใช้งาน (Mock)',
            enrolledIds: ['math-m3'],
            progress: { 'math-m3': 35 }
          };
      showToast(`เข้าสู่ระบบสำเร็จในชื่อ ${state.user.nickname}`, 'success');
    }

    persistState();
    closeModal('authModal');
    renderAuthNav();
    renderCourses();
    renderQuizStage();
  });

  document.querySelectorAll('[data-demo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const acc = DEMO_ACCOUNTS.find((a) => a.id === btn.dataset.demo);
      if (!acc) return;
      state.user = { ...acc, progress: { ...acc.progress }, enrolledIds: [...acc.enrolledIds] };
      persistState();
      closeModal('authModal');
      renderAuthNav();
      renderCourses();
      renderQuizStage();
      showToast(`เข้าสู่ระบบด่วนในชื่อ ${acc.nickname} (${acc.grade})`, 'success');
    });
  });
}

// ================= MODAL UTILITIES =================
function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function setupModalsAndDrawers() {
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });
  document.querySelectorAll('.modal-backdrop, .drawer-backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) closeModal(bd.id);
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.open, .drawer-backdrop.open').forEach((el) => {
        closeModal(el.id);
      });
    }
  });
}

// ================= SCROLL & NAV UX =================
function setupScrollEffects() {
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scrollProgress');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);

  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      navbar.classList.toggle('scrolled', y > 18);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;

      let currentId = '';
      sections.forEach((sec) => {
        if (y >= sec.offsetTop - 160) currentId = `#${sec.id}`;
      });
      navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === currentId));
    },
    { passive: true }
  );

  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const linksEl = document.getElementById('navLinks');
  mobileBtn.addEventListener('click', () => linksEl.classList.toggle('open'));
  linksEl.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => linksEl.classList.remove('open'));
  });

  // Scroll Reveal Observer
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => entry.target.classList.add('visible'), delay);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
}

// ================= INIT =================
document.addEventListener('DOMContentLoaded', () => {
  loadState();

  // Hero stage controls
  document.querySelectorAll('.stage-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      setHeroSlide(Number(dot.dataset.target));
      startHeroAuto();
    });
  });
  const stageFrame = document.querySelector('.stage-frame');
  stageFrame?.addEventListener('mouseenter', stopHeroAuto);
  stageFrame?.addEventListener('mouseleave', startHeroAuto);
  startHeroAuto();

  // Roadmap quick jumps
  document.querySelectorAll('#gradeRoadmap .roadmap-step').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.gradeFilter = btn.dataset.grade;
      state.subjectFilter = 'all';
      syncCourseFilterUI();
      renderCourses();
      document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Course Filters
  document.querySelectorAll('#subjectFilters .pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.subjectFilter = btn.dataset.subject;
      syncCourseFilterUI();
      renderCourses();
    });
  });
  document.querySelectorAll('#gradeFilters .grade-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.gradeFilter = btn.dataset.grade;
      syncCourseFilterUI();
      renderCourses();
    });
  });
  document.getElementById('courseSearch').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderCourses();
  });

  // Billing toggle
  document.querySelectorAll('.billing-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.billing = btn.dataset.billing;
      document.querySelectorAll('.billing-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderPricing();
      renderCourses();
    });
  });

  // Quiz selectors
  document.querySelectorAll('#quizSubjectBtns .q-select-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.quiz.subject = btn.dataset.qsubject;
      resetQuizRun();
      syncQuizConfigUI();
      renderQuizStage();
    });
  });
  document.querySelectorAll('#quizLevelBtns .q-level-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.quiz.level = btn.dataset.qlevel;
      resetQuizRun();
      syncQuizConfigUI();
      renderQuizStage();
    });
  });

  // Q&A filter bar
  document.querySelectorAll('#qaFilterBar .pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.qaFilter = btn.dataset.qasub;
      document.querySelectorAll('#qaFilterBar .pill-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderQa();
    });
  });

  // Summary jump button
  document.getElementById('btnPresentationJump')?.addEventListener('click', () => {
    document.getElementById('roadmap').scrollIntoView({ behavior: 'smooth' });
  });

  // Initial renders
  renderSubjects();
  renderCourses();
  renderPricing();
  syncQuizConfigUI();
  renderQuizStage();
  renderQa();
  renderAuthNav();
  setupQaForm();
  setupAuthModal();
  setupModalsAndDrawers();
  setupScrollEffects();
});
