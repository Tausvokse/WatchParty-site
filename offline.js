let savedLocale
try {
  savedLocale = localStorage.getItem('watchparty.locale')
} catch {
  // The page already uses English when storage is unavailable.
}
const retry = document.querySelector('button')

if (savedLocale === 'uk') {
  document.documentElement.lang = 'uk'
  document.title = 'Кінозал · Немає з’єднання'
  document.getElementById('brand').textContent = 'Кінозал'
  document.querySelector('h1').textContent = 'Немає з’єднання'
  document.querySelector('p').textContent = 'Під’єднайтеся до інтернету, щоб відкрити кімнату й продовжити перегляд.'
  retry.textContent = 'Спробувати ще раз'
}

retry.addEventListener('click', () => location.reload())
