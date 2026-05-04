// assets/js/hall-of-fame.js
document.addEventListener('DOMContentLoaded', function() {
  const yearSelect = document.getElementById('yearSelect');
  const achieversGrid = document.getElementById('achieversGrid');

  // Fetch Hall of Fame data from JSON file
  fetch('data/hall-of-fame.json')
    .then(response => response.json())
    .then(data => {
      window.achieversByYear = data;
      const defaultYear = yearSelect.value;
      renderYear(defaultYear);

      yearSelect.addEventListener('change', function() {
        renderYear(this.value);
      });
    })
    .catch(error => console.error('Error loading Hall of Fame data:', error));

  function renderYear(year) {
    const data = window.achieversByYear[year];
    if (!data) return;

    achieversGrid.innerHTML = '';

    const order = ['second', 'first', 'third'];
    order.forEach(rank => {
      const achiever = data[rank];
      if (!achiever) return;

      const card = document.createElement('div');
      card.className = `achiever-card ${rank}`;

      let rankText = '';
      if (rank === 'first') rankText = '🥇 1st Place';
      else if (rank === 'second') rankText = '🥈 2nd Place';
      else if (rank === 'third') rankText = '🥉 3rd Place';

      const photoHTML = achiever.photo 
        ? `<img src="assets/images/students/${year}/${achiever.photo}" alt="${achiever.name}">`
        : `<i class="fas fa-user-graduate"></i>`;

      const achievementsHTML = achiever.achievements.map(ach => 
        `<li><i class="fas fa-star"></i> ${ach}</li>`
      ).join('');

      card.innerHTML = `
        <div class="rank-badge">${rankText}</div>
        <div class="photo-circle">${photoHTML}</div>
        <div class="achiever-name">${achiever.name}</div>
        <div class="achiever-year">Class of ${year}</div>
        <ul class="achievements">${achievementsHTML}</ul>
        <div class="quote">“${achiever.quote}”</div>
      `;
      achieversGrid.appendChild(card);
    });
  }
});