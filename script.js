(function() {
  'use strict';

  // === Конфигурация бэкенда ===
  // Бэкенд Django доступен по этому адресу
  const BACKEND_API = 'http://volshvs.gitverse.site/ok-les/api';
  const FRONTEND_URL = 'http://xn--80aekbpbca2c6a.xn--p1ai/';

  // === Плавная прокрутка ===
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

  // === Анимация карточек при скролле ===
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

  cards.forEach(function(card) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  cards.forEach(function(card, index) {
    card.style.transitionDelay = (index * 0.1) + 's';
  });

  window.addEventListener('scroll', checkCardsVisibility);
  window.addEventListener('load', checkCardsVisibility);

  // === Подсветка навигации при скролле ===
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

  // === Эффект нажатия на карточки ===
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

  // === Динамическая температура ===
  var weatherInfo = document.querySelector('.weather-info');
  if (weatherInfo) {
    var temperatures = [10, 12, 8, 11, 14, 9, 7, 13];
    var currentTemp = temperatures[Math.floor(Math.random() * temperatures.length)];
    weatherInfo.textContent = 'В Григорьевском +' + currentTemp + '\u00B0C';
  }

  // === Загрузка данных с бэкенда ===
  function loadFromBackend(endpoint, callback) {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', BACKEND_API + endpoint, true);
    xhr.setRequestHeader('Accept', 'application/json');
    xhr.timeout = 5000;
    
    xhr.onreadystatechange = function() {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          try {
            var data = JSON.parse(xhr.responseText);
            callback(null, data);
          } catch(e) {
            callback('Parse error', null);
          }
        } else {
          // Бэкенд ещё не доступен — показываем заглушки
          console.log('Backend not available, using static content');
        }
      }
    };
    
    xhr.onerror = function() {
      console.log('Backend connection error');
    };
    
    xhr.send();
  }

  // Загружаем голосование (если API есть)
  var votingSection = document.querySelector('h2:contains("Голосовалка")') || 
                      Array.from(document.querySelectorAll('.card')).find(function(c) {
                        return c.querySelector('.card-title') && 
                               c.querySelector('.card-title').textContent.includes('Голосовалка');
                      });

  if (votingSection) {
    loadFromBackend('/voting/', function(err, data) {
      if (!err && data) {
        console.log('Voting data loaded:', data);
        // TODO: отрисовать данные голосования
      }
    });
  }

  // Загружаем погоду (если API есть)
  loadFromBackend('/weather/', function(err, data) {
    if (!err && data && weatherInfo) {
      weatherInfo.textContent = 'В Григорьевском +' + data.temperature + '\u00B0C';
    }
  });

})();
