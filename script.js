(function() {
  'use strict';

  // Плавная прокрутка для навигации
  document.querySelectorAll('.nav-link').forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      var targetId = this.getAttribute('href').substring(1);
      var target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Анимация появления карточек при скролле
  var cards = document.querySelectorAll('.card');

  function checkCardsVisibility() {
    var windowHeight = window.innerHeight;
    var triggerPoint = windowHeight * 0.85;

    cards.forEach(function(card, index) {
      var rect = card.getBoundingClientRect();
      if (rect.top < triggerPoint) {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }
    });
  }

  // Инициализация карточек
  cards.forEach(function(card) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  // Задержка анимации для каждой карточки
  cards.forEach(function(card, index) {
    card.style.transitionDelay = (index * 0.1) + 's';
  });

  window.addEventListener('scroll', checkCardsVisibility);
  window.addEventListener('load', checkCardsVisibility);

  // Подсветка навигации при скролле
  var navLinks = document.querySelectorAll('.nav-link');
  var sections = [];

  navLinks.forEach(function(link) {
    var sectionId = link.getAttribute('href').substring(1);
    var section = document.getElementById(sectionId);
    if (section) {
      sections.push({ element: section, link: link });
    }
  });

  function updateActiveNav() {
    var scrollPos = window.scrollY + window.innerHeight * 0.3;

    sections.forEach(function(item) {
      var top = item.element.offsetTop;
      var bottom = top + item.element.offsetHeight;

      if (scrollPos >= top && scrollPos < bottom) {
        item.link.style.backgroundColor = 'rgba(255, 255, 255, 0.4)';
        item.link.style.color = '#2a4a1a';
      } else {
        item.link.style.backgroundColor = '';
        item.link.style.color = '';
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);

  // Интерактивность карточек — эффект "нажатия"
  cards.forEach(function(card) {
    card.addEventListener('mousedown', function() {
      card.style.transform = 'scale(0.98)';
      card.style.transition = 'transform 0.1s ease';
    });

    card.addEventListener('mouseup', function() {
      card.style.transform = '';
      card.style.transition = 'transform 0.3s ease';
    });

    card.addEventListener('mouseleave', function() {
      card.style.transform = '';
      card.style.transition = 'transform 0.3s ease';
    });
  });

  // Динамическая температура (имитация)
  var weatherInfo = document.querySelector('.weather-info');
  if (weatherInfo) {
    var temperatures = [10, 12, 8, 11, 14, 9, 7, 13];
    var currentTemp = temperatures[Math.floor(Math.random() * temperatures.length)];
    weatherInfo.textContent = 'В Григорьевском +' + currentTemp + '&deg;C';
  }

})();
