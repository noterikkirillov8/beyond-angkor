import { t } from '../i18n.js';

export function footer() {
  return `<footer class="foot"><div class="wrap">
    <p>${t({
      en: 'Made for Ksenia, Stas and Erik. Historical facts were checked against UNESCO, academic papers and museum sources (November 2026); sources are listed under each story.',
      ru: 'Сделано для Ксении, Стаса и Эрика. Исторические факты сверены с источниками ЮНЕСКО, научными статьями и музеями (ноябрь 2026); источники указаны под каждой историей.',
    })}</p>
    <div class="row"><a href="#/info">${t({ en: 'Practical information', ru: 'Полезная информация' })}</a><a href="#/discover">${t({ en: 'Discover Cambodia', ru: 'Открывая Камбоджу' })}</a><a href="#/game">${t({ en: 'Guardians of Angkor: Erik’s game', ru: 'Стражи Ангкора: игра Эрика' })}</a></div>
    <p class="small" style="margin-top:1rem">${t({ en: 'Photos: Wikimedia Commons contributors, credited on each image. Maps: © OpenStreetMap contributors.', ru: 'Фото: авторы Wikimedia Commons, указаны на каждом снимке. Карты: © участники OpenStreetMap.' })}</p>
  </div></footer>`;
}
