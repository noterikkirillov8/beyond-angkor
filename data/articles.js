// All articles. The Discover page shows `discoverOrder` first, then the rest
// under "More from our days". Each day page embeds the articles in its `reads`.
import { historyArticles } from './articles-history.js';
import { lifeArticles } from './articles-life.js';
import { dayArticles } from './articles-days.js';

const all = [...historyArticles, ...lifeArticles, ...dayArticles];
export const articles = Object.fromEntries(all.map((a) => [a.id, a]));

export const discoverOrder = [
  'khmer-empire', 'building-angkor-wat', 'hinduism-buddhism', 'water', 'mahendraparvata', 'lidar',
  'modern-history', 'wildlife', 'tonlesap', 'cuisine', 'everyday-life',
];
export const moreReads = all.map((a) => a.id).filter((id) => !discoverOrder.includes(id));
