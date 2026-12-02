const departments = [
  { name: 'General Medicine', icon: 'stethoscope', desc: 'Blood pressure, diabetes, thyroid, respiratory diseases, malaria, dengue, typhoid, and digestive care.' },
  { name: 'Pediatrics', icon: 'child_care', desc: 'Child healthcare (0–18 years), NICU, PICU, premature baby care, neonatal ventilation, and asthma clinics.' },
  { name: 'ENT', icon: 'hearing', desc: 'Endoscopic ENT exams, audiometry, speech evaluation, and coblation, microdebrider, and laser procedures.' },
  { name: 'Gynaecology', icon: 'pregnant_woman', desc: 'Normal & caesarean delivery, infertility treatment, laparoscopic surgery, and ectopic pregnancy care.' },
  { name: 'Orthopaedics', icon: 'orthopedics', desc: 'Orthopaedic OPD/IPD, arthroscopy, joint surgery, musculoskeletal care, and rehabilitation.' },
  { name: 'Surgery', icon: 'surgical', desc: 'Laparoscopic, appendix, breast, abdominal, hernia, hydrocele, piles, fissure, and varicose vein surgery.' },
  { name: 'Dentistry', icon: 'dentistry', desc: 'Dental fillings, zirconia crowns, root canal treatment, scaling, extractions, and teeth whitening.' },
  { name: 'Anaesthetics', icon: 'medical_services', desc: 'General, cardiac, and pediatric anaesthesia with continuous surgical pain and vital monitoring.' },
  { name: 'Physiotherapy', icon: 'physical_therapy', desc: 'Muscle & joint pain, sports injury, post-fracture, joint replacement, stroke, and pediatric rehab.' },
  { name: 'Endocrinology', icon: 'endocrinology', desc: 'Diabetes, thyroid, PCOS, hormonal disorders, obesity management, and cholesterol care.' },
  { name: 'Medicine Casualty', icon: 'emergency', desc: '24/7 emergency medical treatment, immediate patient assessment, and urgent medical attention.' },
  { name: 'Dermatology / Skin', icon: 'dermatology', desc: 'Acne & pigmentation care, skin rejuvenation, hair reduction, wart/mole removal, and radiofrequency.' },
  { name: 'Ophthalmology / Eye Care', icon: 'visibility', desc: 'Vision testing, eye disease treatment, and comprehensive eye-health checkups.' }
];

const doctors = [
  { name: 'Dr. Navneet Suthar', speciality: 'ENT', qual: 'MBBS, MS', img: 'assets/Dr.-Navneet-Suthar.webp' },
  { name: 'Dr. Shashwat Datt Mehta', speciality: 'ENT', qual: 'MBBS, MS', img: 'assets/Dr.-Shashwat-Datt-Mehta.webp' },
  { name: 'Dr. Madan Gopal Bhattar', speciality: 'ENT', qual: 'MBBS' },
  { name: 'Dr. Shashi Suthar', speciality: 'Gynaecology', qual: 'MBBS, MS' },
  { name: 'Dr. Dayal Sharma', speciality: 'Medicine', qual: 'MBBS, MD', img: 'assets/Dr.-Dayal-Sharma.webp' },
  { name: 'Dr. Rakesh Kumar', speciality: 'Medicine', qual: 'MBBS, MD' },
  { name: 'Dr. Satya Narayan Jotishi', speciality: 'Medicine', qual: 'MBBS' },
  { name: 'Dr. Shiva Madan', speciality: 'Endocrinology', qual: 'MBBS, MD, DM' },
  { name: 'Dr. Arvind Kumar Sharma', speciality: 'Dentistry', qual: 'BDS' },
  { name: 'Dr. Pramod Kumar Narang', speciality: 'General & Laparoscopic Surgery', qual: 'MBBS, MS' },
  { name: 'Dr. Chetan Shrivastava', speciality: 'Orthopaedics', qual: 'MBBS, MS' },
  { name: 'Dr. Rochak Tater', speciality: 'Orthopaedics', qual: 'MBBS, MS' },
  { name: 'Dr. Amit Sethia', speciality: 'Orthopaedics', qual: 'MBBS, MS' },
  { name: 'Dr. Gaurav Gomber', speciality: 'Pediatrics', qual: 'MBBS, MD', img: 'assets/Dr.-GAURAV-gomber-JI.webp' },
  { name: 'Dr. Pratap Singh', speciality: 'Pediatrics', qual: 'MBBS, DCH' },
  { name: 'Dr. Narendra Kumar Pareek', speciality: 'Pediatrics', qual: 'MBBS, DCH' },
  { name: 'Dr. Devi Sankhlecha', speciality: 'Pediatrics', qual: 'MBBS, MD' },
  { name: 'Dr. Girish Prabhakar', speciality: 'Pediatric Surgery', qual: 'MBBS, MS, MCh' },
  { name: 'Dr. Bharat Khatri', speciality: 'Physiotherapy', qual: 'MPT, MIAP' },
  { name: 'Dr. Amit Purohit', speciality: 'Physiotherapy', qual: 'MPT' },
  { name: 'Dr. Avinash Sharma', speciality: 'Dermatology', qual: 'MBBS, MD' },
  { name: 'Dr. Nishant Verma', speciality: 'Gastroenterology', qual: 'MBBS, MD, DNB' },
  { name: 'Dr. Ashish Swami', speciality: 'Gastroenterology Surgery', qual: 'MBBS, MS, MCh' },
  { name: 'Dr. Imran Khan', speciality: 'Psychiatry', qual: 'MBBS, MD' },
  { name: 'Dr. Ashok Kumar', speciality: 'Urology', qual: 'MBBS, MS, MCh' },
  { name: 'Dr. Ashok Singhal', speciality: 'Oncology', qual: 'MBBS, MD, DM' },
  { name: 'Dr. Ayushi Shrivastava', speciality: 'Hemato-Oncology', qual: 'MBBS, DNB' },
  { name: 'Dr. Neha Nagpal', speciality: 'Radiology', qual: 'MBBS, MD' },
  { name: 'Dr. Vikas Ojha', speciality: 'Radiology', qual: 'MBBS, MD' },
  { name: 'Dr. Lokesh Arora', speciality: 'Anaesthetics', qual: 'MBBS, DA' },
  { name: 'Dr. Ritu Narang', speciality: 'Anaesthetics', qual: 'MBBS, DA' },
  { name: 'Dr. Sonika Soni', speciality: 'Intensivist', qual: 'MBBS, MD', img: 'assets/Dr.-Sonika-soni.webp' },
  { name: 'Dr. Garima Choudhary', speciality: 'Intensivist', qual: 'MBBS, MD' },
  { name: 'Dr. Tarik Mohammad Tasleem', speciality: 'Cardiology', qual: 'MBBS, MD, DM' },
  { name: 'Dr. Chanchal Gupta', speciality: 'Ophthalmology', qual: 'MBBS, MD' },
  { name: 'Dt. Arpita Bhatter', speciality: 'Dietician', qual: 'B.Sc, PGDDAN' }
];

const testimonials = [
  {
    quote: '“I received prompt, professional care for my vein pain at Marwar Hospital. The doctors explained every step clearly and my recovery was smooth.”',
    author: 'Rajesh Sharma',
    meta: 'Patient • Bikaner, Rajasthan'
  },
  {
    quote: '“The varicose vein treatment and follow-up support at Marwar Hospital made a huge difference. The nursing staff was attentive throughout.”',
    author: 'Neha Kapoor',
    meta: 'Patient • Bikaner, Rajasthan'
  },
  {
    quote: '“My leg swelling and discomfort improved significantly after consulting the specialists here. Clean facilities and transparent guidance.”',
    author: 'Rohit Malhotra',
    meta: 'Patient • Bikaner, Rajasthan'
  }
];

function renderDepartments() {
  const grid = document.getElementById('departmentsGrid');
  const deptSelect = document.getElementById('bookingDept');
  if (!grid || !deptSelect) return;

  grid.innerHTML = departments.map((dept, i) => `
    <article class="clean-card">
      <div>
        <div class="icon-pill ${i % 2 === 1 ? 'green' : ''}" style="margin-bottom: 14px;">
          <span class="material-symbols-outlined" aria-hidden="true">${dept.icon}</span>
        </div>
        <h3 class="card-title">${dept.name}</h3>
        <p class="card-text" style="margin-top: 6px;">${dept.desc}</p>
      </div>
      <button type="button" class="card-action" onclick="selectDepartment('${dept.name.replace(/'/g, "\\'")}')">
        <span>Enquire ${dept.name}</span>
        <span class="material-symbols-outlined" aria-hidden="true" style="font-size:16px;">arrow_forward</span>
      </button>
    </article>
  `).join('');

  deptSelect.innerHTML = departments.map(d => `<option value="${d.name}">${d.name}</option>`).join('');
}

function populateDoctorFilters() {
  const filterSelect = document.getElementById('doctorSpecialityFilter');
  const bookingDoctor = document.getElementById('bookingDoctor');
  if (!filterSelect || !bookingDoctor) return;

  const specialities = [...new Set(doctors.map(d => d.speciality))].sort();
  specialities.forEach(spec => {
    const opt = document.createElement('option');
    opt.value = spec;
    opt.textContent = spec;
    filterSelect.appendChild(opt);
  });

  doctors.forEach(doc => {
    const opt = document.createElement('option');
    opt.value = doc.name;
    opt.textContent = `${doc.name} (${doc.speciality})`;
    bookingDoctor.appendChild(opt);
  });
}

function renderDoctors(searchText = '', speciality = 'All') {
  const grid = document.getElementById('doctorsGrid');
  const noMsg = document.getElementById('noDoctorsMsg');
  if (!grid || !noMsg) return;

  const query = searchText.trim().toLowerCase();
  const filtered = doctors.filter(doc => {
    const matchesName = doc.name.toLowerCase().includes(query) || doc.speciality.toLowerCase().includes(query);
    const matchesSpec = speciality === 'All' || doc.speciality === speciality;
    return matchesName && matchesSpec;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    noMsg.style.display = 'block';
    return;
  }

  noMsg.style.display = 'none';
  grid.innerHTML = filtered.map(doc => `
    <article class="clean-card" style="padding: 20px;">
      <div>
        ${doc.img ? `<img src="${doc.img}" alt="${doc.name}" class="doc-thumb">` : ''}
        <span class="spec-tag">${doc.speciality}</span>
        <h3 class="card-title" style="font-size: 15px;">${doc.name}</h3>
        <p class="card-text" style="margin-top: 4px; font-size: 13px;">${doc.qual}</p>
      </div>
      <button type="button" class="btn btn-outline btn-sm" onclick="selectDoctor('${doc.name.replace(/'/g, "\\'")}')">
        Enquire Visit
      </button>
    </article>
  `).join('');
}

window.selectDepartment = function (deptName) {
  const deptSelect = document.getElementById('bookingDept');
  if (deptSelect) deptSelect.value = deptName;
  document.getElementById('appointments')?.scrollIntoView({ behavior: 'smooth' });
};

window.selectDoctor = function (doctorName) {
  const docSelect = document.getElementById('bookingDoctor');
  if (docSelect) docSelect.value = doctorName;
  document.getElementById('appointments')?.scrollIntoView({ behavior: 'smooth' });
};

document.addEventListener('DOMContentLoaded', () => {
  renderDepartments();
  populateDoctorFilters();
  renderDoctors();

  const dateInput = document.getElementById('bookingDate');
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.value = tomorrow.toISOString().split('T')[0];
  }

  const searchInput = document.getElementById('doctorSearch');
  const specFilter = document.getElementById('doctorSpecialityFilter');
  if (searchInput && specFilter) {
    const update = () => renderDoctors(searchInput.value, specFilter.value);
    searchInput.addEventListener('input', update);
    specFilter.addEventListener('change', update);
  }

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('primaryNav');
  if (mobileBtn && nav) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Testimonial Switcher
  const quoteEl = document.getElementById('testimonialQuote');
  const authorEl = document.getElementById('testimonialAuthor');
  const metaEl = document.getElementById('testimonialMeta');
  document.querySelectorAll('.dot-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.index);
      const item = testimonials[idx];
      if (!item || !quoteEl || !authorEl || !metaEl) return;
      quoteEl.textContent = item.quote;
      authorEl.textContent = item.author;
      metaEl.textContent = item.meta;
      document.querySelectorAll('.dot-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.toggle('open');
      const icon = btn.querySelector('.material-symbols-outlined');
      if (icon) {
        icon.textContent = isOpen ? 'remove_circle_outline' : 'add_circle_outline';
      }
    });
  });

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  // Back to Top Button
  const backBtn = document.getElementById('backToTopBtn');
  if (backBtn) {
    window.addEventListener('scroll', () => {
      backBtn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    backBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Appointment Form
  const form = document.getElementById('bookingForm');
  const confirmation = document.getElementById('bookingConfirmation');
  const summary = document.getElementById('bookingSummary');

  if (form && confirmation && summary) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const dept = document.getElementById('bookingDept').value;
      const doc = document.getElementById('bookingDoctor').value;
      const name = document.getElementById('bookingName').value.trim() || 'Patient';
      const date = document.getElementById('bookingDate').value;

      const formData = new FormData(form);
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString()
      }).catch(() => {});

      summary.textContent = `Thank you, ${name}. Your enquiry for ${dept} (${doc}) on ${date} has been recorded. Our reception will contact you to confirm.`;
      confirmation.classList.add('visible');
    });
  }
});
