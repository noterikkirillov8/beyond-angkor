// Guardians of Angkor — unit models and buildings.
// Our own drawings (no outside art): chunky outlined figures that walk onto
// the battlefield when Erik plays a card, the stone guardians that answer,
// and the shrines and towers they fight over. Every card maps to a model.

const S = '#21160e';
const W = 'stroke="#21160e" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"';
const SKIN = '#F1C9A0';
const GOLD = '#E2B54A';

const shadow = (rx = 15) => `<ellipse class="m-shadow" cx="32" cy="60" rx="${rx}" ry="3.2" fill="rgba(0,0,0,.28)"/>`;
const limb = (d, color, w = 3.4) => `<path d="${d}" fill="none" stroke="${S}" stroke-width="${w + 2.2}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
const eyes = (y = 22, gap = 3.6, cx = 32) => `<g stroke="none"><ellipse cx="${cx - gap}" cy="${y}" rx="1.7" ry="2.2" fill="${S}"/><ellipse cx="${cx + gap}" cy="${y}" rx="1.7" ry="2.2" fill="${S}"/><circle cx="${cx - gap + 0.6}" cy="${y - 0.8}" r=".6" fill="#fff"/><circle cx="${cx + gap + 0.6}" cy="${y - 0.8}" r=".6" fill="#fff"/></g>`;
const calm = (y = 21, gap = 3.6, cx = 32) => `<path d="M${cx - gap - 1.6} ${y}q1.6 1.2 3.2 0M${cx + gap - 1.6} ${y}q1.6 1.2 3.2 0" fill="none"/>`;
const smile = (y = 26, cx = 32) => `<path d="M${cx - 2.4} ${y}q2.4 1.9 4.8 0" fill="none"/>`;
const blush = (y = 24.5, gap = 6, cx = 32) => `<g stroke="none" fill="#E58A6F" opacity=".45"><ellipse cx="${cx - gap}" cy="${y}" rx="1.8" ry="1"/><ellipse cx="${cx + gap}" cy="${y}" rx="1.8" ry="1"/></g>`;
const red = (y = 22, gap = 3.4, cx = 32) => `<g stroke="none" class="m-glow"><circle cx="${cx - gap}" cy="${y}" r="1.7" fill="#FF6B4A"/><circle cx="${cx + gap}" cy="${y}" r="1.7" fill="#FF6B4A"/></g>`;

// ---------------------------------------------------------------- figures
const M = {
  explorer: () => `${shadow()}<g ${W}>
    <path d="M26 46v10h5V46zM33 46v10h5V46z" fill="#6B5A3A"/><path d="M25 56h7v3h-7zM32 56h7v3h-7z" fill="#3A2A1A"/>
    <path d="M22 35q0-7 10-7t10 7v12H22z" fill="#C9A86A"/>
    <path d="M24 30l14 16" stroke="#7A4B22" stroke-width="2.4" fill="none"/>
    <circle cx="37" cy="41" r="3" fill="${GOLD}"/>
    ${limb('M23 35l-5 8', '#C9A86A')}<circle cx="17.5" cy="44" r="2.4" fill="${SKIN}"/>
    ${limb('M41 35l6-7', '#C9A86A')}<path d="M49 28l2.4-9" stroke="#6B3F1D" stroke-width="2.4"/>
    <path d="M51.5 19.5c-3-2-2-6 1-8 0 3 3 3 2 6-.5 1.5-1.8 2.3-3 2z" fill="#F6A03A" class="m-flame"/>
    <circle cx="48.5" cy="28.5" r="2.4" fill="${SKIN}"/>
    <circle cx="32" cy="21" r="10" fill="${SKIN}"/>${eyes(22)}${smile(26.5)}${blush()}
    <path d="M23.5 15q0-9 8.5-9t8.5 9z" fill="#8E9B55"/><path d="M23.5 13.5h17" stroke="#5B4426" stroke-width="2.2"/>
    <path d="M17 15.5q15-5 30 0-3 2.6-15 2.6T17 15.5z" fill="#7D8A4A"/></g>`,

  dancer: (p) => `${shadow(12)}<g ${W}>
    <path d="M28 50l-2 8h4l1-8zM35 50l2 8h-4l-1-8z" fill="${SKIN}"/>
    <path d="M22 51q10-4 20 0l-3-13H25z" fill="${p.a}"/><path d="M32 40v10M28 41l-2 8M36 41l2 8" fill="none" stroke-width="1"/>
    <path d="M24.5 38h15" stroke="${GOLD}" stroke-width="2.6"/>
    <path d="M26 38q-1-8 6-9 7 1 6 9z" fill="${SKIN}"/>
    ${limb('M27 32q-7-2-8-9', SKIN)}<circle cx="19" cy="23" r="2" fill="${SKIN}"/>
    ${limb('M37 32q6 3 9 0', SKIN)}<circle cx="46.5" cy="31.5" r="2" fill="${SKIN}"/>
    <path d="M27 31q5 4 10 0" fill="none" stroke="${GOLD}" stroke-width="2.4"/>
    <circle cx="32" cy="21" r="8.5" fill="${SKIN}"/>${calm(21.5)}${smile(25.5)}${blush(24, 5.4)}
    <path d="M24.5 16l7.5-13 7.5 13z" fill="${p.b}"/><path d="M27 12h10M29 8h6" fill="none" stroke-width="1.1"/>
    <path d="M24 16.5h16" stroke="${p.b}" stroke-width="3"/><circle cx="23.5" cy="23" r="1.4" fill="${GOLD}"/><circle cx="40.5" cy="23" r="1.4" fill="${GOLD}"/></g>`,

  naga: (p) => `${shadow(17)}<g ${W}>
    <ellipse cx="32" cy="54" rx="16" ry="5.5" fill="${p.a}"/><ellipse cx="32" cy="48" rx="12" ry="5" fill="${p.a}"/>
    <path d="M26.5 47q-2-14 5.5-22 7.5 8 5.5 22z" fill="${p.a}"/><path d="M30 46q-1-10 2-17 3 7 2 17z" fill="${p.b}" stroke="none"/>
    <path d="M10 28q4-18 22-20 18 2 22 20-7-5-22-5t-22 5z" fill="${p.a}"/>
    <path d="M20 19q12-7 24 0" fill="none" stroke="${p.b}" stroke-width="1.4"/>
    ${[[13, 25, 4.2], [20.5, 15.5, 4.6], [43.5, 15.5, 4.6], [51, 25, 4.2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${p.a}"/><g stroke="none" fill="#F6D985"><circle cx="${x - 1.4}" cy="${y - .4}" r=".9"/><circle cx="${x + 1.4}" cy="${y - .4}" r=".9"/></g>`).join('')}
    <circle cx="32" cy="12" r="6" fill="${p.a}"/><g stroke="none" fill="#F6D985"><circle cx="29.8" cy="11.4" r="1.2"/><circle cx="34.2" cy="11.4" r="1.2"/></g>
    <path d="M32 18v3l-1.2 1.5M32 21l1.2 1.5" stroke="#E2604E" fill="none" stroke-width="1"/></g>`,

  villager: (p) => `${shadow(13)}<g ${W}>
    <path d="M27 50v8h4v-8zM33 50v8h4v-8z" fill="${SKIN}"/>
    <path d="M24 38h16l2 14H22z" fill="${p.a}"/><path d="M33 39l1 12" fill="none" stroke-width="1"/>
    <path d="M23 40q0-10 9-10t9 10z" fill="${p.b}"/>
    ${p.prop === 'bowl' ? `${limb('M25 36l-1 6', p.b)}${limb('M39 36l1 6', p.b)}
      <path d="M23 42h18q-1 7-9 7t-9-7z" fill="#6B8F3A"/><ellipse cx="32" cy="42" rx="9" ry="2.2" fill="#F2C14E"/>
      <path d="M29 38q-1-2 0-4M33 37q-1-2 0-4M36.5 38q-1-2 0-4" fill="none" stroke="#fff" stroke-width="1.1" opacity=".8"/>`
    : p.prop === 'basket' ? `${limb('M25 36l-1 6', p.b)}${limb('M39 36l1 6', p.b)}
      <circle cx="27" cy="40" r="3" fill="#E2604E"/><circle cx="32" cy="39" r="3.2" fill="#F6A03A"/><circle cx="37" cy="40" r="3" fill="#7FB04A"/>
      <path d="M22.5 42h19l-2 8h-15z" fill="#B07A3A"/><path d="M25 45h14M26 48h12" fill="none" stroke-width="1"/>`
    : `${limb('M25 36l-3 7', p.b)}<circle cx="21.5" cy="43.5" r="2.2" fill="${SKIN}"/>${limb('M39 35l6-9', p.b)}
      <path d="M43 10h12v16H43z" fill="#C8453A"/><path d="M43 14h12M43 18h12M43 22h12M46 10v16M49 10v16M52 10v16" stroke="#fff" stroke-width=".9" fill="none"/>
      <circle cx="45.5" cy="25.5" r="2.2" fill="${SKIN}"/>`}
    <path d="M25 31.5q7 5 14 0l1 3q-8 5-16 0z" fill="#C8453A"/><path d="M25.5 33q6.5 4.5 13.5 0" stroke="#fff" stroke-width="1.2" stroke-dasharray="1.5 1.5" fill="none"/>
    <circle cx="32" cy="21" r="9" fill="${SKIN}"/><path d="M23 20q0-10 9-10t9 10q-3-4-9-4t-9 4z" fill="#2B1D14"/>
    ${eyes(22)}${smile(26)}${blush(24.5, 5.8)}</g>`,

  king: (p) => `${shadow(14)}<g ${W}>
    ${p.parasol ? `<path d="M46 57V9" stroke="#6B3F1D" stroke-width="2.2"/><path d="M36 13q10-9 20 0z" fill="${p.b}"/><path d="M34 17q12-7 24 0l-2 2H36z" fill="${p.b}"/><path d="M36 19v2M40 19v2M44 19v2M48 19v2M52 19v2M56 19v2" fill="none" stroke="${GOLD}" stroke-width="1.2"/>` : ''}
    <path d="M21 58l3-22q8-5 16 0l3 22z" fill="${p.a}"/><path d="M22 54h20M32 33v25" stroke="${GOLD}" stroke-width="2.2" fill="none"/>
    ${p.parasol ? `${limb('M39 37l6 4', p.a)}<circle cx="46" cy="41.5" r="2.3" fill="${SKIN}"/>` : `${limb('M25 38q3 6 7 6', p.a)}${limb('M39 38q-3 6-7 6', p.a)}<circle cx="32" cy="44" r="2.6" fill="${SKIN}"/>`}
    ${limb('M25 37l-4 8', p.a)}<path d="M21 46l-3 10" stroke="#C9CED3" stroke-width="2.4"/><circle cx="21" cy="45.5" r="2.3" fill="${SKIN}"/>
    <path d="M27 33q5 4 10 0" stroke="${GOLD}" stroke-width="2.4" fill="none"/>
    <circle cx="32" cy="24" r="8.5" fill="${SKIN}"/>
    ${p.calm ? `${calm(24.5)}<path d="M30 28.3q2 1.2 4 0" fill="none"/><path d="M24.5 21q0-8 7.5-8t7.5 8q-3-3-7.5-3t-7.5 3z" fill="#2B1D14"/><circle cx="32" cy="12.5" r="3.6" fill="#2B1D14"/>`
    : `${eyes(24.5)}${smile(28.5)}<path d="M25 19l7-15 7 15z" fill="${GOLD}"/><path d="M27.5 14h9M29.5 9.5h5" fill="none" stroke-width="1.1"/><circle cx="32" cy="15.5" r="1.4" fill="#E2604E"/><path d="M24 19.5h16" stroke="${GOLD}" stroke-width="3"/>`}</g>`,

  deity: () => `${shadow(14)}<g ${W}>
    <path d="M27 50v8h4v-8zM33 50v8h4v-8z" fill="#4A7FC1"/>
    <path d="M24 44h16l2 8h-8l-2-4-2 4h-8z" fill="#E8B93A"/>
    <path d="M24 44q-1-12 8-13 9 1 8 13z" fill="#4A7FC1"/>
    ${limb('M26 34q-7-3-9-10', '#4A7FC1')}<circle cx="16" cy="18" r="5" fill="none" stroke="#F6D985" stroke-width="2.6" class="m-spin"/><circle cx="16" cy="18" r="1.6" fill="#F6D985"/>
    ${limb('M38 34q7-3 9-10', '#4A7FC1')}<path d="M45 21q4-6 8-1t-4 6z" fill="#FFF6E0"/>
    ${limb('M25 38q-5 4-5 9', '#4A7FC1')}<path d="M20 47v-9" stroke="${GOLD}" stroke-width="2.6"/><circle cx="20" cy="37" r="2.6" fill="${GOLD}"/>
    ${limb('M39 38q5 4 5 9', '#4A7FC1')}<circle cx="44" cy="48" r="2.6" fill="#F2A7B8"/>
    <path d="M27 33q5 4 10 0" stroke="${GOLD}" stroke-width="2.4" fill="none"/>
    <circle cx="32" cy="23" r="8.5" fill="#4A7FC1"/>${eyes(24)}${smile(28)}
    <path d="M26 18V7q6-3 12 0v11z" fill="${GOLD}"/><path d="M26 11h12M26 14.5h12" fill="none" stroke-width="1.1"/></g>`,

  samurai: () => `${shadow(14)}<g ${W}>
    <path d="M23 46h18l3 12h-9l-3-6-3 6h-9z" fill="#5A5F6B"/>
    <path d="M23 46l1-12q8-5 16 0l1 12z" fill="#2D3E6B"/><path d="M28 31l4 6 4-6" fill="none" stroke="#fff" stroke-width="2"/>
    <path d="M24 34l-9 6 3 7 8-4z" fill="#2D3E6B"/><circle cx="17" cy="45" r="2.3" fill="${SKIN}"/>
    <path d="M44 47L55 14" stroke="#8A5A32" stroke-width="2.8"/><path d="M55 14q1-6 4-8-1 5-2 9z" fill="${S}"/>
    <path d="M40 34l9 4-2 7-8-3z" fill="#2D3E6B"/><circle cx="46" cy="44" r="2.3" fill="${SKIN}"/>
    <path d="M23.5 44h17" stroke="#A3302A" stroke-width="2.6"/>
    <circle cx="32" cy="22" r="8.5" fill="${SKIN}"/><path d="M23.5 20q0-9 8.5-9t8.5 9q-2-5-8.5-5t-8.5 5z" fill="${S}"/>
    <path d="M30 11q2-5 5-3-1 3-3 4z" fill="${S}"/>${eyes(23)}<path d="M27 19.5l3 1M37 19.5l-3 1" fill="none"/><path d="M30 27h4" fill="none"/></g>`,

  tree: (p) => `${shadow(16)}<g ${W}>
    <path d="M21 58q5-6 7-13h8q2 7 7 13l-5-1-3-5-3 5z" fill="${p.a}"/>
    <path d="M24 46q-2-15 0-23h16q2 8 0 23z" fill="${p.a}"/><path d="M28 27v15M36 26v17" fill="none" stroke-width="1" opacity=".45"/>
    ${limb('M24 31q-8-2-10-8', p.a)}${limb('M40 31q8-2 10-8', p.a)}
    ${[[19, 16, 7], [45, 16, 7], [32, 11, 9.5], [25.5, 21, 6], [38.5, 21, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${p.b}"/>`).join('')}
    <g stroke="none" fill="#fff" opacity=".25"><circle cx="29" cy="8" r="3"/><circle cx="17" cy="13" r="2"/></g>
    ${eyes(33, 3.6)}${smile(39)}</g>`,

  ruin: () => `${shadow(16)}<g ${W}>
    <path d="M24 52v6h6v-6zM34 52v6h6v-6z" fill="#8F7C62"/>
    <rect x="20" y="24" width="24" height="29" rx="2" fill="#B39A76"/>
    <path d="M20 33h24M20 43h24M30 24v9M36 33v10M27 43v10" fill="none" stroke-width="1" opacity=".55"/>
    <path d="M19 22q6 10 4 31M45 22q-6 12-2 32M31 20q5 14 0 33" fill="none" stroke="${S}" stroke-width="4.6"/>
    <path d="M19 22q6 10 4 31M45 22q-6 12-2 32M31 20q5 14 0 33" fill="none" stroke="#8A6A42" stroke-width="2.6"/>
    ${[[22, 17, 6], [32, 13, 8], [42, 17, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4F8F3A"/>`).join('')}
    ${eyes(37, 5)}<path d="M28.5 46q3.5 2 7 0" fill="none"/></g>`,

  palm: () => `${shadow(12)}<g ${W}>
    <path d="M29.5 58l1.2-36h3l1.2 36z" fill="#8A6A42"/><path d="M30 28h4.5M30 34h4.6M29.8 40h5M29.6 46h5.2" fill="none" stroke-width="1"/>
    <path d="M32 20L12 12l6 7zM32 20L21 3l2 10zM32 20L43 3l-2 10zM32 20l20-8-6 7zM32 20L10 25l7 1zM32 20l22 5-7 1z" fill="#4F8F3A"/>
    <circle cx="29" cy="21" r="2.2" fill="#6B3F1D"/><circle cx="34" cy="22" r="2.2" fill="#6B3F1D"/>
    ${eyes(34, 2.6)}<path d="M30 39q2 1.4 4 0" fill="none"/>
    <path d="M39 58v-6q0-3 3-3h4q3 0 3 3v6z" fill="#9C5A2A"/><path d="M41 49v-2h6v2" fill="none"/></g>`,

  dino: () => `${shadow(20)}<g ${W}>
    <path d="M14 44q-8 0-10-6 6 2 12 0z" fill="#7AA35A"/><path d="M5 37l-2-4 3 2zM8.5 38l-1-4 3 3z" fill="${GOLD}"/>
    <path d="M18 35l3-8 3 7zM24 31l3-9 4 8zM31 29l3-9 4 9zM38 31l3-8 3 8z" fill="#E58A6F"/>
    <path d="M12 46q2-16 20-17 16 1 20 13l-2 4H14z" fill="#7AA35A"/><path d="M18 45q12 4 30 0" fill="none" stroke="#B5D48E" stroke-width="2"/>
    <path d="M18 46v10h5V46zM40 46v10h5V46z" fill="#7AA35A"/>
    <path d="M48 41q4-9 10-7 4 2 2 6-4 3-12 2z" fill="#7AA35A"/><circle cx="56" cy="37" r="1.3" fill="${S}" stroke="none"/><path d="M55 41q2 1 4-.5" fill="none"/></g>`,

  asura: (p) => `${shadow(16)}<g ${W}>
    <path d="M26 48v9h5v-9zM33 48v9h5v-9z" fill="${p.a}"/><path d="M24 46h16l-2 5H26z" fill="#2F5A3A"/>
    ${p.heads > 1 ? `<circle cx="19" cy="19" r="6" fill="${p.a}"/><circle cx="45" cy="19" r="6" fill="${p.a}"/>${red(19, 2, 19)}${red(19, 2, 45)}
      <circle cx="12" cy="24" r="4.6" fill="${p.a}"/><circle cx="52" cy="24" r="4.6" fill="${p.a}"/>${red(24, 1.6, 12)}${red(24, 1.6, 52)}` : ''}
    <path d="M21 47q-2-15 11-16 13 1 11 16z" fill="${p.a}"/>
    ${p.heads > 1 ? `${limb('M22 36l-9 6', p.a)}${limb('M42 36l9 6', p.a)}${limb('M23 40l-7 10', p.a)}${limb('M41 40l7 10', p.a)}<path d="M51 42l7-14" stroke="#C9CED3" stroke-width="2.6"/>`
    : `<path d="M3 41q14 4 29 2t29-2" fill="none" stroke="${S}" stroke-width="6"/><path d="M3 41q14 4 29 2t29-2" fill="none" stroke="#3F9B5A" stroke-width="3.8"/>
      ${limb('M23 37l-1 5', p.a)}${limb('M41 37l1 5', p.a)}<circle cx="22" cy="42.5" r="2.5" fill="${p.a}"/><circle cx="42" cy="42.5" r="2.5" fill="${p.a}"/>`}
    <circle cx="32" cy="21" r="9" fill="${p.a}"/>
    <path d="M24.5 15q-4-6-2-10 3 4 5 7zM39.5 15q4-6 2-10-3 4-5 7z" fill="#F3EBD9"/>
    <path d="M27 18l3.5 1.5M37 18l-3.5 1.5" fill="none"/>${red(21.5, 3.4)}
    <path d="M28.5 26q3.5 2 7 0" fill="none"/><path d="M29.4 26.3l.8 1.9.8-1.5M33.2 26.7l.8 1.5.8-1.9" fill="#fff" stroke-width="1"/></g>`,

  elephant: () => `${shadow(19)}<g ${W}>
    <path d="M14 44h6v13h-6zM22 46h6v12h-6zM36 46h6v12h-6zM44 44h6v13h-6z" fill="#8D9097"/>
    <path d="M14 38q-5 2-5 8" fill="none"/>
    <ellipse cx="30" cy="40" rx="17" ry="11" fill="#8D9097"/>
    <path d="M17 32h24l-2 10H19z" fill="#A3302A"/><path d="M19 42v2M23 42v2M27 42v2M31 42v2M35 42v2M39 42v2" fill="none" stroke="${GOLD}" stroke-width="1.2"/>
    <path d="M20 31h18l-2-8H22z" fill="#C8453A"/><path d="M19 23q10-9 20 0z" fill="${GOLD}"/>
    <circle cx="47" cy="33" r="9" fill="#8D9097"/>
    <path d="M42 27q-7 2-6 11 2 6 8 4z" fill="#7B7F86"/>
    <path d="M54 36q6 4 4 10-1 4 3 4" fill="none" stroke="${S}" stroke-width="6.2"/><path d="M54 36q6 4 4 10-1 4 3 4" fill="none" stroke="#8D9097" stroke-width="4"/>
    <path d="M51 39q4 2 6 0" stroke="#F3EBD9" stroke-width="2.4" fill="none"/>
    <circle cx="49.5" cy="31" r="1.4" fill="${S}" stroke="none"/></g>`,

  scholar: () => `${shadow(14)}<g ${W}>
    <path d="M21 58l2-20q9-6 18 0l2 20z" fill="#2F6F6A"/><path d="M27 31l5 6 5-6" fill="none" stroke="#F3EBD9" stroke-width="2"/>
    <path d="M23 38l-4 9 6 1zM41 38l4 9-6 1z" fill="#2F6F6A"/>
    <rect x="21" y="38" width="22" height="11" fill="#F3EBD9"/><path d="M21 37v13M43 37v13" stroke="#8A5A32" stroke-width="2.8"/>
    <path d="M26 41v6M29.5 41v5M33 41v6M36.5 41v4" fill="none" stroke-width="1"/>
    <circle cx="32" cy="22" r="8.5" fill="${SKIN}"/>${eyes(23)}<path d="M29 27.5q3 1.6 6 0M30 30q2 3 4 0" fill="none"/>
    <path d="M23 19q0-9 9-9t9 9z" fill="${S}"/><path d="M22 19h20" stroke="${S}" stroke-width="2.4"/></g>`,

  face: () => `${shadow(16)}<g ${W}>
    <path d="M24 52v6h6v-6zM34 52v6h6v-6z" fill="#8F7C62"/>
    <path d="M18 54V30h28v24z" fill="#A89070"/>
    <path d="M21 30l3-8h16l3 8z" fill="#B39A76"/><path d="M25 22l2-7h10l2 7z" fill="#A89070"/><path d="M29 15l3-8 3 8z" fill="#B39A76"/>
    <path d="M23 35q4-2 7 0M34 35q4-2 7 0" fill="none"/><path d="M23.5 39q3 2 6 0M34.5 39q3 2 6 0" fill="none"/>
    <path d="M32 38v6l-2 1" fill="none"/><path d="M26.5 48q5.5 3 11 0q-5.5 1.2-11 0z" fill="#8F6C52"/>
    <g stroke="none" fill="#5E8C4A" opacity=".6"><ellipse cx="21" cy="52" rx="3" ry="1.6"/><ellipse cx="43" cy="31" rx="2.6" ry="1.4"/></g></g>`,

  garuda: () => `${shadow(18)}<g ${W}>
    <path d="M28 34q-14-14-24-8 6 2 8 6-6 0-8 4 8 0 12 4-4 2-4 6 10-2 16-8z" fill="#C8453A" class="m-wing-l"/>
    <path d="M36 34q14-14 24-8-6 2-8 6 6 0 8 4-8 0-12 4 4 2 4 6-10-2-16-8z" fill="#C8453A" class="m-wing-r"/>
    <path d="M28.5 50l-2.4 8M35.5 50l2.4 8" stroke="${GOLD}" stroke-width="2.6"/>
    <path d="M25 50q-2-14 7-17 9 3 7 17z" fill="${GOLD}"/><path d="M29 40l3 3 3-3M29 45l3 3 3-3" fill="none" stroke-width="1"/>
    <circle cx="32" cy="22" r="8" fill="#C8453A"/>
    <path d="M28.5 24h7l-3.5 6.5z" fill="#F2C14E"/>
    <path d="M27 19.5l3 1M37 19.5l-3 1" fill="none"/>${eyes(21.5, 3.4)}
    <path d="M25.5 16l6.5-11 6.5 11z" fill="${GOLD}"/></g>`,

  horse: () => `${shadow(18)}<g ${W}>
    <path d="M18 44v13M23 46v12M37 46v12M42 44v13" stroke="${S}" stroke-width="5.2"/><path d="M18 44v13M23 46v12M37 46v12M42 44v13" stroke="#F3EBD9" stroke-width="3.2"/>
    <path d="M15 37q-8 2-9 11 4-2 8-4z" fill="#7FB3D5"/>
    <ellipse cx="30" cy="39" rx="15" ry="9" fill="#F3EBD9"/>
    <path d="M40 35q2-12 10-14 6 0 8 6l-6 3-4-1-2 8z" fill="#F3EBD9"/>
    <path d="M44 18q-6 4-7 16 3-6 6-8-2 5-1 9 2-8 6-12z" fill="#7FB3D5"/>
    <circle cx="51" cy="24" r="1.4" fill="${S}" stroke="none"/><circle cx="56.5" cy="27.5" r=".8" fill="${S}" stroke="none"/>
    <path d="M6 30h7M4 35h6M8 25h5" stroke="#F6D985" stroke-width="1.4" opacity=".8"/></g>`,

  gibbon: () => `${shadow(10)}<g ${W}>
    <path d="M6 9h52" stroke="${S}" stroke-width="5"/><path d="M6 9h52" stroke="#6B4A2A" stroke-width="3"/>
    <circle cx="10" cy="7" r="3.4" fill="#4F8F3A"/><circle cx="56" cy="7" r="3.4" fill="#4F8F3A"/>
    ${limb('M26 36q-8-10-6-26', '#2B2520', 3.6)}${limb('M38 36q8-10 6-26', '#2B2520', 3.6)}
    <path d="M28 50l-1 6M36 50l1 6" stroke="#2B2520" stroke-width="3.4"/>
    <ellipse cx="32" cy="42" rx="8.5" ry="9.5" fill="#2B2520"/>
    <circle cx="32" cy="27" r="7.5" fill="#2B2520"/>
    <ellipse cx="32" cy="28" rx="4.6" ry="4.2" fill="#3B302A" stroke="#E8E0CC" stroke-width="1.6"/>
    <g stroke="none" fill="#fff"><circle cx="30.4" cy="27.4" r=".9"/><circle cx="33.6" cy="27.4" r=".9"/></g></g>`,

  water: (p) => `${shadow(14)}<g ${W}>
    <path d="M32 6q14 18 14 32a14 14 0 01-28 0q0-14 14-32z" fill="${p.a}"/>
    <path d="M25 31q0-8 5-14" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>
    ${eyes(38, 4.4)}${smile(43.5)}${blush(42, 7.5)}
    <path d="M12 56q4-4 8 0t8 0 8 0 8 0 8 0" fill="none" stroke="${p.b}" stroke-width="2.4"/>
    ${p.lingas ? '<path d="M14 58v-6a2 2 0 014 0v6zM46 58v-6a2 2 0 014 0v6z" fill="#A89070"/>' : ''}
    ${p.fish ? '<path d="M44 20q6-4 12 0-6 4-12 0zM44 20l-4-3v6z" fill="#B5C0C8"/>' : ''}</g>`,

  buddha: (p) => `${shadow(17)}<g ${W}>
    <circle cx="32" cy="24" r="15" fill="#F6D985" opacity=".35" stroke="none" class="m-halo"/>
    <path d="M15 57q2-9 17-9t17 9z" fill="${p.a}"/>
    <path d="M22 51q-1-17 10-19 11 2 10 19z" fill="${p.a}"/><path d="M26 33l12 16" fill="none" stroke-width="1"/>
    <ellipse cx="32" cy="48.5" rx="5.4" ry="2.6" fill="${p.s}"/>
    <circle cx="32" cy="24" r="8" fill="${p.s}"/><circle cx="32" cy="14.5" r="3.4" fill="${p.s}"/>
    <path d="M24 22v5M40 22v5" fill="none" stroke-width="2.4"/>${calm(24.5)}<path d="M30.4 28.4q1.6 1 3.2 0" fill="none"/></g>`,

  reclining: (p) => `${shadow(22)}<g ${W}>
    <rect x="6" y="46" width="13" height="8" rx="3" fill="#A3302A"/>
    <path d="M14 56q0-12 15-12h19q9 0 9 7v5z" fill="${p.a}"/><path d="M24 46l20 9" fill="none" stroke-width="1"/>
    <path d="M56 49q5 0 5 3.5T56 56z" fill="${p.s}"/>
    ${limb('M20 47l-4-7', p.s)}
    <circle cx="16" cy="36" r="7" fill="${p.s}"/><circle cx="16" cy="27.6" r="2.8" fill="${p.s}"/>${calm(36.5, 3, 16)}
    <circle cx="16" cy="36" r="12" fill="#F6D985" opacity=".25" stroke="none"/></g>`,

  heli: () => `<ellipse class="m-shadow" cx="32" cy="61" rx="9" ry="2" fill="rgba(0,0,0,.22)"/><g ${W}>
    <path d="M27 37L17 58M32 37v21M37 37l10 21" stroke="#7CFC9A" stroke-width="1.4" stroke-dasharray="2 2" opacity=".85" class="m-beam"/>
    <path d="M18 26H7l-2-5" fill="none" stroke-width="2.4"/><circle cx="6" cy="20" r="3" fill="none"/>
    <path d="M17 26q0-10 15-10 13 0 15 10t-15 10q-15 0-15-10z" fill="#E8B93A"/>
    <path d="M34 18q8 0 10.5 8H34z" fill="#9FD6F0"/>
    <rect x="28" y="34" width="8" height="4" rx="1" fill="${S}"/><circle cx="32" cy="36" r="1.2" fill="#7CFC9A" stroke="none"/>
    <path d="M20 41h23M24 36v5M39 36v5" fill="none"/>
    <path d="M32 12v4" fill="none"/><path d="M12 12h40" stroke-width="2.6" class="m-rotor"/></g>`,

  mountain: () => `${shadow(22)}<g ${W}>
    <path d="M5 58L23 20l8 8 9-17 19 47z" fill="#4F7F45"/>
    <path d="M23 20l-6 14 6-3 4 5 4-8zM40 11l-5 11 5-2 3 4 3-6z" fill="#9AA08A"/>
    <path d="M30 30v24" stroke="#9FD6F0" stroke-width="3"/>
    <path d="M37.5 13h6l-1-4h-4zM39 9l1.5-4 1.5 4z" fill="${GOLD}" stroke-width="1.2"/>
    ${eyes(44, 6, 31)}${smile(49.5, 31)}</g>`,

  rat: () => `${shadow(15)}<g ${W}>
    <path d="M20 52q-12 2-14-7" fill="none" stroke="${S}" stroke-width="4.4"/><path d="M20 52q-12 2-14-7" fill="none" stroke="#D9A7A0" stroke-width="2.4"/>
    <ellipse cx="31" cy="46" rx="13" ry="10" fill="#8A6A4A"/><ellipse cx="33" cy="49" rx="7" ry="5" fill="#B8977A" stroke="none"/>
    <path d="M21 42q10 6 20 0M23 48q8 4 16 0" stroke="#E8B93A" stroke-width="2.4" fill="none"/>
    <circle cx="35" cy="45" r="2" fill="${GOLD}"/>
    <path d="M24 55h5M35 55h5" stroke="#E8B2A8" stroke-width="2.6"/>
    <circle cx="27" cy="19" r="5.2" fill="#8A6A4A"/><circle cx="27" cy="19" r="2.8" fill="#E8B2A8" stroke="none"/>
    <circle cx="41" cy="18" r="5.2" fill="#8A6A4A"/><circle cx="41" cy="18" r="2.8" fill="#E8B2A8" stroke="none"/>
    <circle cx="34" cy="28" r="10" fill="#8A6A4A"/><ellipse cx="42.5" cy="31" rx="5" ry="3.8" fill="#B8977A"/>
    <circle cx="46.5" cy="30.5" r="1.4" fill="#E8B2A8"/>${eyes(26.5, 3.2, 33)}
    <path d="M44 33l7 1M44 34.5l6 3M40 33l-7 1" fill="none" stroke-width=".9"/></g>`,

  stilt: () => `${shadow(18)}<g ${W}>
    <path d="M20 40v18M28 40v18M36 40v18M44 40v18" stroke="${S}" stroke-width="4.4"/><path d="M20 40v18M28 40v18M36 40v18M44 40v18" stroke="#6B4A2A" stroke-width="2.4"/>
    <path d="M10 56q4-3 8 0t8 0 8 0 8 0 8 0 8 0" fill="none" stroke="#7FB3D5" stroke-width="2.2"/>
    <rect x="17" y="26" width="30" height="15" fill="#B07A3A"/><path d="M17 30h30M17 34h30M17 38h30" fill="none" stroke-width=".9" opacity=".5"/>
    <path d="M13 27.5l19-15 19 15z" fill="#D9B46A"/><path d="M19 23l-2 4M25 18l-2 9M32 13v14M39 18l2 9M45 23l2 4" fill="none" stroke-width=".9"/>
    <rect x="21" y="29" width="7" height="6" rx="1" fill="${S}"/><rect x="36" y="29" width="7" height="6" rx="1" fill="${S}"/>
    <g stroke="none" fill="#fff"><circle cx="25.5" cy="30.8" r="1"/><circle cx="40.5" cy="30.8" r="1"/></g>
    <path d="M29 36q3 2.4 6 0" fill="none"/></g>`,

  // ------------------------------------------------ the guardian's side
  guard: () => `${shadow(15)}<g ${W}>
    <path d="M26 47v10h5V47zM33 47v10h5V47z" fill="#7C8079"/>
    <path d="M44 51l8-29" stroke="${S}" stroke-width="5.6"/><path d="M44 51l8-29" stroke="#6F6A5E" stroke-width="3.6"/>
    <ellipse cx="52.5" cy="19.5" rx="4.4" ry="6.2" fill="#8A8F88" transform="rotate(16 52.5 19.5)"/>
    <path d="M22 48q-1-15 10-16 11 1 10 16z" fill="#8A8F88"/><path d="M26 38l5 3-2 4M37 36l-3 5" fill="none" stroke-width="1" opacity=".6"/>
    ${limb('M23 37l-5 8', '#8A8F88')}${limb('M41 37l3 12', '#8A8F88')}
    <path d="M24 46h16" stroke="#5E625C" stroke-width="2.6"/>
    <circle cx="32" cy="22" r="9" fill="#9DA19A"/>
    <path d="M24 17l8-13 8 13z" fill="#7C8079"/><path d="M23.5 17.5h17" stroke="#7C8079" stroke-width="3"/>
    <path d="M27 19.5l3.5 1.4M37 19.5l-3.5 1.4" fill="none"/>${red(22.5, 3.4)}<path d="M29 27.5h6" fill="none"/>
    <g stroke="none" fill="#5E8C4A" opacity=".55"><ellipse cx="38" cy="45" rx="2.6" ry="1.3"/><ellipse cx="27" cy="16" rx="2" ry="1"/></g></g>`,

  lion: () => `${shadow(16)}<g ${W}>
    <path d="M19 57q-2-14 8-21h10q10 7 8 21z" fill="#9A8F7C"/>
    <path d="M24 57v-8M40 57v-8" fill="none"/><path d="M21 57h7M36 57h7" stroke-width="2.4"/>
    <circle cx="32" cy="26" r="12.5" fill="#7D7363"/>
    ${Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return `<circle cx="${(32 + Math.cos(a) * 12).toFixed(1)}" cy="${(26 + Math.sin(a) * 12).toFixed(1)}" r="3" fill="#7D7363"/>`; }).join('')}
    <circle cx="32" cy="27" r="8.4" fill="#A89C86"/>
    ${red(24.5, 3.4)}<path d="M28 30q4 4 8 0z" fill="#5A2A22"/><path d="M29 30l1 1.8 1-1.6M33 30.2l1 1.6 1-1.8" fill="#fff" stroke-width=".8"/>
    <path d="M30.5 27.5h3l-1.5 1.6z" fill="${S}"/></g>`,
};

// ---------------------------------------------------------------- card → model
const P = {
  erik: ['explorer'],
  devata: ['dancer', { a: '#A3302A', b: GOLD }],
  apsara: ['dancer', { a: '#2F9C7A', b: GOLD }],
  naga: ['naga', { a: '#3F9B5A', b: '#E8D28A' }],
  krama: ['villager', { a: '#6B4E8A', b: '#F3EBD9', prop: 'krama' }],
  amok: ['villager', { a: '#2F6F6A', b: '#E8D7B5', prop: 'bowl' }],
  market: ['villager', { a: '#A3302A', b: '#F3EBD9', prop: 'basket' }],
  suryavarman: ['king', { a: '#A3302A', b: GOLD, parasol: true }],
  jayavarman: ['king', { a: '#2F9C7A', b: GOLD, parasol: true, calm: true }],
  vishnu: ['deity'],
  morimoto: ['samurai'],
  spung: ['tree', { a: '#CFC6B5', b: '#4F8F3A' }],
  sugarpalm: ['palm'],
  bengmealea: ['ruin'],
  roundel: ['dino'],
  godsdemons: ['asura', { a: '#C0443A', heads: 1 }],
  ravana: ['asura', { a: '#3E6E8E', heads: 5 }],
  elephants: ['elephant'],
  zhou: ['scholar'],
  bayonface: ['face'],
  garuda: ['garuda'],
  balaha: ['horse'],
  gibbon: ['gibbon'],
  lingas: ['water', { a: '#5AA9D6', b: '#9FD6F0', lingas: true }],
  tonlesap: ['water', { a: '#3B83A8', b: '#9FD6F0', fish: true }],
  kulenbuddha: ['reclining', { a: '#E2A73A', s: '#E9C77A' }],
  buddhas: ['buddha', { a: '#E2A73A', s: '#E9C77A' }],
  lidar: ['heli'],
  mahendraparvata: ['mountain'],
  magawa: ['rat'],
  stilthouse: ['stilt'],
};

export function modelOf(cardId) { return P[cardId]?.[0] || 'explorer'; }

/** Inline SVG of a unit model. cls adds a class (e.g. 'foe'). */
export function modelSVG(id, { cls = '', label = '' } = {}) {
  const [kind, pal] = P[id] || (M[id] ? [id, {}] : ['explorer']);
  return `<svg class="unit-model m-${kind} ${cls}" viewBox="0 0 64 64" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${M[kind](pal || {})}</svg>`;
}

// ---------------------------------------------------------------- buildings
// Shared gradients go in one hidden <svg> per battle (ids must be unique per page).
export const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <linearGradient id="duShrine" x1="0" x2="1"><stop offset="0" stop-color="#7E2A22"/><stop offset=".45" stop-color="#B8483A"/><stop offset="1" stop-color="#6A221B"/></linearGradient>
  <linearGradient id="duShrineBase" x1="0" x2="1"><stop offset="0" stop-color="#5C3A28"/><stop offset=".5" stop-color="#86593D"/><stop offset="1" stop-color="#4E3022"/></linearGradient>
  <linearGradient id="duStone" x1="0" x2="1"><stop offset="0" stop-color="#A58C68"/><stop offset=".5" stop-color="#D4BE96"/><stop offset="1" stop-color="#9C8461"/></linearGradient>
  <linearGradient id="duJade" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#43B892"/><stop offset="1" stop-color="#1F6E55"/></linearGradient>
  <radialGradient id="duDoor" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#FF8A5C"/><stop offset=".35" stop-color="#7A1C10"/><stop offset="1" stop-color="#1A0A06"/></radialGradient>
</defs></svg>`;

const prasat = (x, w, top, bottom, main) => {
  const c = x + w / 2; const h = bottom - top;
  const tier = (k) => top + h * k;
  return `<path d="M${x} ${bottom}V${tier(.62)}q0-3 ${w * .08}-4.5l${w * .03}-${h * .1}q${w * .02}-3 ${w * .1}-4.5l${w * .03}-${h * .1}q${w * .04}-4 ${w * .12}-6
      l${w * .04}-${h * .09}Q${c - 1} ${top + 3} ${c} ${top}Q${c + 1} ${top + 3} ${c + w * .09} ${tier(.15)}l${w * .04} ${h * .09}q${w * .08} 2 ${w * .12} 6l${w * .03} ${h * .1}q${w * .08} 1.5 ${w * .1} 4.5l${w * .03} ${h * .1}q${w * .08} 1.5 ${w * .08} 4.5V${bottom}z" fill="url(#duShrine)"/>
    <path d="M${x + w * .1} ${tier(.6)}h${w * .8}M${x + w * .2} ${tier(.45)}h${w * .6}M${x + w * .3} ${tier(.3)}h${w * .4}" fill="none" stroke="#5E1612" stroke-width="1.4" opacity=".7"/>
    <path d="M${c - 2.2} ${top + 1}q2.2-6 4.4 0z" fill="${GOLD}"/>
    ${main ? `<path d="M${c - w * .2} ${tier(.66)}q${w * .1}-3 ${w * .17} 0M${c + w * .03} ${tier(.66)}q${w * .07}-3 ${w * .17} 0" fill="none" stroke="#3A0E0A" stroke-width="1.6"/>
      <circle class="b-eye" cx="${c - w * .11}" cy="${tier(.7)}" r="1.9" fill="#FF6B4A"/><circle class="b-eye" cx="${c + w * .11}" cy="${tier(.7)}" r="1.9" fill="#FF6B4A"/>` : ''}`;
};

export function shrineSVG(main) {
  return `<svg class="b-model" viewBox="0 0 80 92" aria-hidden="true"><g stroke="#3A0E0A" stroke-width="1.6" stroke-linejoin="round">
    <ellipse cx="40" cy="88" rx="34" ry="3.4" fill="rgba(0,0,0,.3)" stroke="none"/>
    ${main ? prasat(6, 20, 30, 70, false) + prasat(54, 20, 30, 70, false) : ''}
    ${prasat(main ? 22 : 24, main ? 36 : 32, main ? 4 : 14, 70, main)}
    <path d="M8 70h64l4 8H4z" fill="url(#duShrineBase)"/><path d="M2 78h76v8H2z" fill="url(#duShrineBase)"/>
    <path d="M14 74h52M8 82h64" fill="none" stroke-width=".9" opacity=".6"/>
    <path d="M34 78V66a6 6 0 0112 0v12z" fill="url(#duDoor)"/>
    ${main ? '<path d="M14 66l-6-10 10 3zM66 66l6-10-10 3z" fill="#E2B54A"/>' : ''}
    <g class="b-cracks" fill="none" stroke="#2A0806" stroke-width="1.5"><path d="M30 40l4 6-3 5 4 6M50 34l-3 7 4 4-2 6M22 72l5-4 4 3"/></g>
  </g></svg>`;
}

export function towerSVG(main) {
  return `<svg class="b-model" viewBox="0 0 80 92" aria-hidden="true"><g stroke="#3D2C1B" stroke-width="1.6" stroke-linejoin="round">
    <ellipse cx="40" cy="88" rx="34" ry="3.4" fill="rgba(0,0,0,.3)" stroke="none"/>
    ${main ? `<path d="M40 30V2" stroke-width="1.8"/><path d="M40 3q10 2 16 0-3 5 0 9-6 2-16 0z" fill="#2F9C7A" class="b-flag"/><circle cx="48" cy="7.5" r="2.4" fill="#F2A7B8" stroke="none"/>` : ''}
    <path d="M14 82V46h52v36z" fill="url(#duStone)"/>
    <path d="M20 50v32M60 50v32" fill="none" stroke-width="1.2"/>
    <path d="M8 48h64l-7-10H15z" fill="url(#duJade)"/><path d="M8 48l-4-5M72 48l4-5" fill="none" stroke-width="2"/>
    <path d="M16 38h48l-8-11H24z" fill="url(#duJade)"/><path d="M16 38l-4-5M64 38l4-5" fill="none" stroke-width="2"/>
    <path d="M26 27h28l-9-${main ? 13 : 9}H35z" fill="url(#duJade)"/>
    <path d="M37 ${main ? 14 : 18}h6l-3-${main ? 9 : 7}z" fill="${GOLD}"/>
    <path d="M33 82V65a7 7 0 0114 0v17z" fill="#3D2C1B"/>
    <path d="M24 56h7v7h-7zM49 56h7v7h-7z" fill="#3D2C1B"/>
    <path d="M10 82h60l3 6H7z" fill="#8F7C62"/>
    <g class="b-cracks" fill="none" stroke="#3D2C1B" stroke-width="1.4"><path d="M18 52l5 6-2 5 4 7M58 60l-4 5 3 6"/></g>
  </g></svg>`;
}

export function rubbleSVG() {
  return `<svg class="b-rubble" viewBox="0 0 80 40" aria-hidden="true"><g stroke="#2A1D12" stroke-width="1.4" stroke-linejoin="round">
    <ellipse cx="40" cy="36" rx="34" ry="3.4" fill="rgba(0,0,0,.3)" stroke="none"/>
    <path d="M8 36l6-10h10l4 10zM26 36l5-14h12l6 14zM46 36l4-8h10l8 8z" fill="#7C6A55"/>
    <path d="M18 26l3-6 6 2-2 5zM36 22l2-7 8 1-1 6zM54 28l3-5 5 2-2 4z" fill="#9A8770"/>
    <path d="M30 30h12M50 32h8" fill="none" opacity=".5"/></g></svg>`;
}

// Decor for the arena edges (trees and lotus pads).
export const TREE = `<svg viewBox="0 0 40 48" aria-hidden="true"><g stroke="#13281D" stroke-width="1.4"><path d="M18 46V30h4v16z" fill="#5B3F28"/><circle cx="12" cy="22" r="9" fill="#2E6B45"/><circle cx="28" cy="22" r="9" fill="#2E6B45"/><circle cx="20" cy="14" r="11" fill="#3A8155"/></g><circle cx="16" cy="10" r="3" fill="#fff" opacity=".15"/></svg>`;
export const LOTUS = `<svg viewBox="0 0 30 16" aria-hidden="true"><ellipse cx="15" cy="10" rx="13" ry="5" fill="#3E8A55"/><path d="M15 10L28 8" stroke="#2B6B40" stroke-width="1"/><path d="M15 3q3 3 0 7-3-4 0-7zM11 6q3 1 4 4-4 0-4-4zM19 6q-3 1-4 4 4 0 4-4z" fill="#F2A7B8"/></svg>`;
