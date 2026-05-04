/**
 * main.js – Shared JavaScript for Greenfield High School
 * - Navbar toggle (hamburger menu)
 * - Active page highlighting
 * - Calendar logic (term dates, countdowns, tooltips) – only runs on calendar page
 */

(function() {
  // ========== 2026 SOUTH AFRICAN SCHOOL TERM DATES ==========
  const termData = [
    { name: 'Term 1', start: '2026-01-14', end: '2026-03-27' },
    { name: 'Term 2', start: '2026-04-08', end: '2026-06-26' },
    { name: 'Term 3', start: '2026-07-21', end: '2026-09-23' },
    { name: 'Term 4', start: '2026-10-06', end: '2026-12-09' }
  ];
  
  const holidayPeriods = [
    { name: 'Term 1 holiday', start: '2026-03-28', end: '2026-04-07' },
    { name: 'Term 2 holiday', start: '2026-06-27', end: '2026-07-20' },
    { name: 'Term 3 holiday', start: '2026-09-24', end: '2026-10-05' }
  ];
  
  const publicHolidays = [
    { date: '2026-01-01', name: 'New Year\'s Day' },
    { date: '2026-03-21', name: 'Human Rights Day' },
    { date: '2026-04-03', name: 'Good Friday' },
    { date: '2026-04-06', name: 'Family Day' },
    { date: '2026-04-27', name: 'Freedom Day' },
    { date: '2026-05-01', name: 'Workers\' Day' },
    { date: '2026-06-15', name: 'Special school holiday' },
    { date: '2026-06-16', name: 'Youth Day' },
    { date: '2026-08-09', name: 'National Women\'s Day' },
    { date: '2026-08-10', name: 'Public Holiday observed' },
    { date: '2026-09-24', name: 'Heritage Day' },
    { date: '2026-12-16', name: 'Day of Reconciliation' },
    { date: '2026-12-25', name: 'Christmas Day' },
    { date: '2026-12-26', name: 'Day of Goodwill' }
  ];

  const holidayNameMap = new Map(publicHolidays.map(h => [h.date, h.name]));

  // ---------- CALENDAR RENDERING ----------
  const monthDisplay = document.getElementById('displayMonthYear');
  const grid = document.getElementById('calendarGrid');
  const prevBtn = document.getElementById('prevMonth');
  const nextBtn = document.getElementById('nextMonth');

  // Only run calendar code if elements exist (on calendar page)
  if (monthDisplay && grid && prevBtn && nextBtn) {
    let currentDate = new Date();

    function getLocalDateString(date) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    }

    function isTermDay(date) {
      const dayOfWeek = date.getDay();
      if (dayOfWeek === 0 || dayOfWeek === 6) return false;
      const dateStr = getLocalDateString(date);
      for (let term of termData) {
        if (dateStr >= term.start && dateStr <= term.end) return true;
      }
      return false;
    }

    function isHolidayDay(date) {
      const dateStr = getLocalDateString(date);
      for (let holiday of holidayPeriods) {
        if (dateStr >= holiday.start && dateStr <= holiday.end) return true;
      }
      return false;
    }

    function isPublicHoliday(date) {
      const dateStr = getLocalDateString(date);
      return holidayNameMap.has(dateStr);
    }

    function isToday(date) {
      const todayStr = getLocalDateString(new Date());
      return getLocalDateString(date) === todayStr;
    }

    function renderCalendar(date) {
      const year = date.getFullYear();
      const month = date.getMonth();
      const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      monthDisplay.textContent = `${monthNames[month]} ${year}`;

      const firstDay = new Date(year, month, 1).getDay();
      const lastDate = new Date(year, month + 1, 0).getDate();
      const prevLastDate = new Date(year, month, 0).getDate();

      let cells = '';
      
      for (let i = 0; i < firstDay; i++) {
        const prevDate = prevLastDate - firstDay + i + 1;
        cells += `<div class="cal-day other-month">${prevDate}</div>`;
      }

      for (let day = 1; day <= lastDate; day++) {
        const currentDayDate = new Date(year, month, day);
        const dateStr = getLocalDateString(currentDayDate);
        const isPublic = isPublicHoliday(currentDayDate);
        const isTerm = isTermDay(currentDayDate);
        const isHoliday = isHolidayDay(currentDayDate);
        const isTodayFlag = isToday(currentDayDate);
        
        let dayClass = 'cal-day';
        if (isPublic) dayClass += ' public-holiday';
        else if (isTerm) dayClass += ' term-day';
        else if (isHoliday) dayClass += ' holiday-day';
        
        if (isTodayFlag) dayClass += ' today';
        
        let indicator = '';
        if (isPublic) indicator = '<i class="fas fa-star event-indicator"></i>';
        
        const dataAttr = isPublic ? ` data-date="${dateStr}"` : '';
        
        cells += `<div class="${dayClass}"${dataAttr}>${day} ${indicator}</div>`;
      }

      const totalCells = 42;
      const remaining = totalCells - (firstDay + lastDate);
      for (let i = 1; i <= remaining; i++) {
        cells += `<div class="cal-day other-month">${i}</div>`;
      }
      grid.innerHTML = cells;
    }

    renderCalendar(currentDate);

    prevBtn.addEventListener('click', () => {
      currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
      renderCalendar(currentDate);
    });
    nextBtn.addEventListener('click', () => {
      currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
      renderCalendar(currentDate);
    });

    // ---------- CLICK HANDLER FOR PUBLIC HOLIDAYS ----------
    const tooltip = document.createElement('div');
    tooltip.className = 'holiday-tooltip';
    document.body.appendChild(tooltip);

    function showTooltip(event, text) {
      tooltip.textContent = text;
      tooltip.style.display = 'block';
      const rect = event.target.closest('.cal-day').getBoundingClientRect();
      tooltip.style.left = rect.left + window.scrollX + 'px';
      tooltip.style.top = (rect.top + window.scrollY - tooltip.offsetHeight - 8) + 'px';
      
      setTimeout(() => {
        tooltip.style.display = 'none';
      }, 3000);
    }

    grid.addEventListener('click', (e) => {
      const dayCell = e.target.closest('.cal-day');
      if (!dayCell) return;
      
      if (dayCell.classList.contains('public-holiday')) {
        const dateStr = dayCell.dataset.date;
        if (dateStr && holidayNameMap.has(dateStr)) {
          showTooltip(e, holidayNameMap.get(dateStr));
        }
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.public-holiday')) {
        tooltip.style.display = 'none';
      }
    });

    // ---------- COUNTDOWNS ----------
    function getTimeRemaining(targetDate) {
      const total = Date.parse(targetDate) - Date.parse(new Date());
      if (total <= 0) return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
      const seconds = Math.floor((total / 1000) % 60);
      const minutes = Math.floor((total / 1000 / 60) % 60);
      const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
      const days = Math.floor(total / (1000 * 60 * 60 * 24));
      return { total, days, hours, minutes, seconds };
    }

    function pad(num) {
      return String(num).padStart(2, '0');
    }

    function updateCountdown(elementId, targetIso) {
      const el = document.getElementById(elementId);
      if (!el) return;
      const target = new Date(targetIso + 'T07:00:00');
      
      function tick() {
        const t = getTimeRemaining(target);
        el.innerHTML = `
          <span class="days-unit">${pad(t.days)}d</span>
          <span class="hours-unit">${pad(t.hours)}h</span>
          <span class="minutes-unit">${pad(t.minutes)}m</span>
          <span class="seconds-unit">${pad(t.seconds)}s</span>
        `;
      }
      
      tick();
      setInterval(tick, 1000);
    }

    updateCountdown('countdown1', '2026-01-14');
    updateCountdown('countdown2', '2026-04-08');
    updateCountdown('countdown3', '2026-07-21');
    updateCountdown('countdown4', '2026-10-06');
  }
})();

// ========== SHARED NAVBAR FUNCTIONALITY (with debug) ==========
document.addEventListener("DOMContentLoaded", function() {
  console.log("DOM fully loaded, setting up navbar...");
  
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger && navLinks) {
    console.log("Hamburger and nav-links found, attaching click listener.");
    
    hamburger.addEventListener("click", function(event) {
      console.log("Hamburger clicked!");
      event.stopPropagation(); // Prevent any unexpected bubbling
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("active");
      console.log("Hamburger active class:", hamburger.classList.contains("active"));
      console.log("Nav-links active class:", navLinks.classList.contains("active"));
    });
  } else {
    console.error("Hamburger or nav-links not found!");
    if (!hamburger) console.error("Missing .hamburger element");
    if (!navLinks) console.error("Missing .nav-links element");
  }

  // Highlight active page – remove any existing active class first
  const currentPage = location.pathname.split("/").pop() || "index.html";
  const links = document.querySelectorAll(".nav-links a");
  
  links.forEach(link => link.classList.remove("active"));
  
  links.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
      console.log("Active page set to:", href);
    }
  });
});