/* Ilustraciones vectoriales (línea fina) usadas en portadas y adornos.
   Todas usan currentColor para heredar el color dorado del contexto. */
(function () {
  var s = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';

  window.ORNAMENTOS = {
  /* Ilustraciones del libro 1 (estilo «romance») */
  cuaderno: '<svg viewBox="0 0 140 96" class="ilus" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 24Q40 14 70 24V82Q40 72 14 82Z"/><path d="M70 24Q100 14 126 24V82Q100 72 70 82Z"/><path d="M22 36q22-6 40 0M22 46q22-6 40 0M22 56q22-6 40 0M22 66q14-4 26-1" opacity=".55"/><path d="M80 36q20-6 38 0M80 46q12-3 20-1" opacity=".55"/><path d="M99 66c-4-6-12-3-9 3 2 4 9 8 9 8s7-4 9-8c3-6-5-9-9-3z" fill="#f2b3c9" stroke="#d27a9c"/><path d="M112 6l14 14-34 34-9 2 2-9z" opacity=".8"/><path d="M108 10l14 14" opacity=".8"/></svg>',
  caminos: '<svg viewBox="0 0 140 100" class="ilus" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 94C28 72 46 66 58 52S66 34 70 30" stroke-dasharray="2 6"/><path d="M126 94C112 72 94 66 82 52S74 34 70 30" stroke-dasharray="2 6"/><path d="M70 26c-5-8-16-4-12 4 3 5 12 11 12 11s9-6 12-11c4-8-7-12-12-4z" fill="#f2b3c9" stroke="#d27a9c"/><circle cx="18.0" cy="86.3" r="3.0" fill="#f2b3c9" stroke="none"/><circle cx="21.5" cy="88.9" r="3.0" fill="#f2b3c9" stroke="none"/><circle cx="20.2" cy="93.0" r="3.0" fill="#f2b3c9" stroke="none"/><circle cx="15.8" cy="93.0" r="3.0" fill="#f2b3c9" stroke="none"/><circle cx="14.5" cy="88.9" r="3.0" fill="#f2b3c9" stroke="none"/><circle cx="18" cy="90" r="1.9" fill="#e9c77f" stroke="none"/><circle cx="122.0" cy="86.3" r="3.0" fill="#f2b3c9" stroke="none"/><circle cx="125.5" cy="88.9" r="3.0" fill="#f2b3c9" stroke="none"/><circle cx="124.2" cy="93.0" r="3.0" fill="#f2b3c9" stroke="none"/><circle cx="119.8" cy="93.0" r="3.0" fill="#f2b3c9" stroke="none"/><circle cx="118.5" cy="88.9" r="3.0" fill="#f2b3c9" stroke="none"/><circle cx="122" cy="90" r="1.9" fill="#e9c77f" stroke="none"/><path d="M0 0c3.6-4.0 9.0-3.6 9.9 0c-2.7 3.6-7.2 3.6-9.9 0z" transform="translate(24 84) rotate(-40)" fill="#a9cdb3" stroke="none"/><path d="M0 0c3.6-4.0 9.0-3.6 9.9 0c-2.7 3.6-7.2 3.6-9.9 0z" transform="translate(116 84) rotate(220)" fill="#a9cdb3" stroke="none"/></svg>',
  rosaAbierta: '<svg viewBox="0 0 120 120" class="ilus" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M60 112V58"/><path d="M60 92c-10-2-18-10-20-20 10 0 18 8 20 20zM60 80c10-2 18-10 20-20-10 0-18 8-20 20z" fill="#cfe5d5" stroke="#8dbb9c"/><path d="M60 58c-16 0-24-12-22-26 6 4 10 4 14 0 2 6 6 8 8 8s6-2 8-8c4 4 8 4 14 0 2 14-6 26-22 26z" fill="#f6c9d8" stroke="#d27a9c"/><path d="M60 40c-6 0-9-5-7-10 4 2 10 2 14 0 2 5-1 10-7 10z" fill="#ee9fbb" stroke="#d27a9c"/><path d="M26 22l3 6 6 3-6 3-3 6-3-6-6-3 6-3zM96 14l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#f0d59a" stroke="none"/></svg>',
  destello: '<svg viewBox="0 0 120 60" class="ilus" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M60 8l5 15 15 5-15 5-5 15-5-15-15-5 15-5z" fill="#f3dca6" stroke="#c9a46a"/><path d="M20 30h22M78 30h22" opacity=".6"/><circle cx="14" cy="30" r="2" fill="currentColor"/><circle cx="106" cy="30" r="2" fill="currentColor"/></svg>',
  ramoCorazon: '<svg viewBox="0 0 200 170" class="ilus" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M100 156C52 128 22 98 30 64 36 38 66 28 84 44c8 7 13 16 16 26 3-10 8-19 16-26 18-16 48-6 54 20 8 34-22 64-70 92" stroke-width="2" stroke="#d6799d"/><circle cx="40.0" cy="45.2" r="5.5" fill="#f2b3c9" stroke="none"/><circle cx="46.5" cy="49.9" r="5.5" fill="#f2b3c9" stroke="none"/><circle cx="44.0" cy="57.5" r="5.5" fill="#f2b3c9" stroke="none"/><circle cx="36.0" cy="57.5" r="5.5" fill="#f2b3c9" stroke="none"/><circle cx="33.5" cy="49.9" r="5.5" fill="#f2b3c9" stroke="none"/><circle cx="40" cy="52" r="3.5" fill="#e9c77f" stroke="none"/><circle cx="58.0" cy="29.0" r="4.0" fill="#f6cfdc" stroke="none"/><circle cx="62.7" cy="32.5" r="4.0" fill="#f6cfdc" stroke="none"/><circle cx="60.9" cy="38.0" r="4.0" fill="#f6cfdc" stroke="none"/><circle cx="55.1" cy="38.0" r="4.0" fill="#f6cfdc" stroke="none"/><circle cx="53.3" cy="32.5" r="4.0" fill="#f6cfdc" stroke="none"/><circle cx="58" cy="34" r="2.6" fill="#e9c77f" stroke="none"/><circle cx="150.0" cy="34.4" r="4.5" fill="#e9b8e0" stroke="none"/><circle cx="155.3" cy="38.3" r="4.5" fill="#e9b8e0" stroke="none"/><circle cx="153.3" cy="44.5" r="4.5" fill="#e9b8e0" stroke="none"/><circle cx="146.7" cy="44.5" r="4.5" fill="#e9b8e0" stroke="none"/><circle cx="144.7" cy="38.3" r="4.5" fill="#e9b8e0" stroke="none"/><circle cx="150" cy="40" r="2.9" fill="#e9c77f" stroke="none"/><circle cx="164.0" cy="59.7" r="3.5" fill="#f2b3c9" stroke="none"/><circle cx="168.1" cy="62.7" r="3.5" fill="#f2b3c9" stroke="none"/><circle cx="166.6" cy="67.5" r="3.5" fill="#f2b3c9" stroke="none"/><circle cx="161.4" cy="67.5" r="3.5" fill="#f2b3c9" stroke="none"/><circle cx="159.9" cy="62.7" r="3.5" fill="#f2b3c9" stroke="none"/><circle cx="164" cy="64" r="2.2" fill="#e9c77f" stroke="none"/><circle cx="100.0" cy="149.8" r="5.0" fill="#f6cfdc" stroke="none"/><circle cx="105.9" cy="154.1" r="5.0" fill="#f6cfdc" stroke="none"/><circle cx="103.6" cy="161.0" r="5.0" fill="#f6cfdc" stroke="none"/><circle cx="96.4" cy="161.0" r="5.0" fill="#f6cfdc" stroke="none"/><circle cx="94.1" cy="154.1" r="5.0" fill="#f6cfdc" stroke="none"/><circle cx="100" cy="156" r="3.2" fill="#e9c77f" stroke="none"/><path d="M0 0c4.4-5.0 11.0-4.4 12.1 0c-3.3 4.4-8.8 4.4-12.1 0z" transform="translate(48 66) rotate(40)" fill="#a9cdb3" stroke="none"/><path d="M0 0c4.0-4.5 10.0-4.0 11.0 0c-3.0 4.0-8.0 4.0-11.0 0z" transform="translate(66 30) rotate(-30)" fill="#a9cdb3" stroke="none"/><path d="M0 0c4.0-4.5 10.0-4.0 11.0 0c-3.0 4.0-8.0 4.0-11.0 0z" transform="translate(140 34) rotate(200)" fill="#a9cdb3" stroke="none"/><path d="M0 0c4.0-4.5 10.0-4.0 11.0 0c-3.0 4.0-8.0 4.0-11.0 0z" transform="translate(156 76) rotate(130)" fill="#a9cdb3" stroke="none"/><path d="M0 0c4.4-5.0 11.0-4.4 12.1 0c-3.3 4.4-8.8 4.4-12.1 0z" transform="translate(86 156) rotate(190)" fill="#a9cdb3" stroke="none"/><path d="M0 0c4.4-5.0 11.0-4.4 12.1 0c-3.3 4.4-8.8 4.4-12.1 0z" transform="translate(112 156) rotate(-10)" fill="#a9cdb3" stroke="none"/><path d="M20 20l3 6 6 3-6 3-3 6-3-6-6-3 6-3zM180 110l2 4 4 2-4 2-2 4-2-4-4-2 4-2zM176 18l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#f0d59a" stroke="none"/></svg>',
  corona: '<svg viewBox="0 0 160 160" class="corona" fill="none" stroke="none"><circle cx="80" cy="80" r="58" stroke="#f3dfb4" stroke-width="1" opacity=".8"/><circle cx="138.0" cy="75.0" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="142.7" cy="78.5" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="140.9" cy="84.0" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="135.1" cy="84.0" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="133.3" cy="78.5" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="138.0" cy="80.0" r="2.6" fill="#f0cf8e" stroke="none"/><path d="M0 0c4-5 11-5 13 0-3 5-10 5-13 0z" transform="translate(133.6 102.2) rotate(82)" fill="#cfe7d6"/><path d="M0 0c4-5 11-5 13 0-3 5-10 5-13 0z" transform="translate(121.0 121.0) rotate(165)" fill="#cfe7d6"/><path d="M0 0c4-5 11-5 13 0-3 5-10 5-13 0z" transform="translate(102.2 133.6) rotate(128)" fill="#cfe7d6"/><circle cx="80.0" cy="133.0" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="84.7" cy="136.5" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="82.9" cy="142.0" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="77.1" cy="142.0" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="75.3" cy="136.5" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="80.0" cy="138.0" r="2.6" fill="#f0cf8e" stroke="none"/><path d="M0 0c4-5 11-5 13 0-3 5-10 5-13 0z" transform="translate(57.8 133.6) rotate(172)" fill="#cfe7d6"/><path d="M0 0c4-5 11-5 13 0-3 5-10 5-13 0z" transform="translate(39.0 121.0) rotate(255)" fill="#cfe7d6"/><path d="M0 0c4-5 11-5 13 0-3 5-10 5-13 0z" transform="translate(26.4 102.2) rotate(218)" fill="#cfe7d6"/><circle cx="22.0" cy="75.0" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="26.7" cy="78.5" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="24.9" cy="84.0" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="19.1" cy="84.0" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="17.3" cy="78.5" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="22.0" cy="80.0" r="2.6" fill="#f0cf8e" stroke="none"/><path d="M0 0c4-5 11-5 13 0-3 5-10 5-13 0z" transform="translate(26.4 57.8) rotate(262)" fill="#cfe7d6"/><path d="M0 0c4-5 11-5 13 0-3 5-10 5-13 0z" transform="translate(39.0 39.0) rotate(345)" fill="#cfe7d6"/><path d="M0 0c4-5 11-5 13 0-3 5-10 5-13 0z" transform="translate(57.8 26.4) rotate(308)" fill="#cfe7d6"/><circle cx="80.0" cy="17.0" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="84.7" cy="20.5" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="82.9" cy="26.0" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="77.1" cy="26.0" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="75.3" cy="20.5" r="4.0" fill="#f8d7e3" stroke="none"/><circle cx="80.0" cy="22.0" r="2.6" fill="#f0cf8e" stroke="none"/><path d="M0 0c4-5 11-5 13 0-3 5-10 5-13 0z" transform="translate(102.2 26.4) rotate(352)" fill="#cfe7d6"/><path d="M0 0c4-5 11-5 13 0-3 5-10 5-13 0z" transform="translate(121.0 39.0) rotate(435)" fill="#cfe7d6"/><path d="M0 0c4-5 11-5 13 0-3 5-10 5-13 0z" transform="translate(133.6 57.8) rotate(398)" fill="#cfe7d6"/></svg>',

  /* Corazón de línea rosa: separador original de «Una pequeña pregunta» (libro 3).
     Se conserva exactamente igual y se reutiliza como detalle en los demás libros. */
  corazon: '<svg viewBox="0 0 200 64" class="corazon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M0 50C40 38 80 58 100 48C58 30 70 4 88 10C98 14 100 28 100 38C100 28 102 14 112 10C130 4 142 30 100 48C120 58 160 38 200 50"/></svg>',

    mariposa:
      '<svg viewBox="0 0 64 64" ' + s + ' stroke-width="1.3" aria-hidden="true">' +
      '<path class="ala ala-i" d="M31 31C27 19 15 9 9 13c-6 4 0 15 22 20"/>' +
      '<path class="ala ala-i" d="M31 35c-11 1-19 8-17 14 2 6 12 1 17-11"/>' +
      '<path class="ala ala-d" d="M33 31c4-12 16-22 22-18 6 4 0 15-22 20"/>' +
      '<path class="ala ala-d" d="M33 35c11 1 19 8 17 14-2 6-12 1-17-11"/>' +
      '<path d="M32 26v20"/><path d="M32 27c-1-5-3-8-6-10M32 27c1-5 3-8 6-10"/>' +
      '<circle cx="26" cy="17" r=".8" fill="currentColor"/><circle cx="38" cy="17" r=".8" fill="currentColor"/>' +
      '<path d="M15 16c4 2 9 7 13 13M49 16c-4 2-9 7-13 13" stroke-width=".7" opacity=".6"/>' +
      '</svg>',

    anillo:
      '<svg viewBox="0 0 64 64" ' + s + ' stroke-width="1.3" aria-hidden="true">' +
      '<ellipse cx="32" cy="40" rx="15" ry="15"/><ellipse cx="32" cy="40" rx="12" ry="12" stroke-width=".7" opacity=".6"/>' +
      '<path d="M26 22h12l4 4-10 8-10-8z"/><path d="M22 26h20M29 22l-3 4 6 8 6-8-3-4"/>' +
      '<path d="M32 10v4M24 13l2 3M40 13l-2 3" stroke-width=".9"/>' +
      '</svg>',

    flor:
      '<svg viewBox="0 0 64 64" ' + s + ' stroke-width="1.2" aria-hidden="true">' +
      '<g transform="translate(32 24)">' +
      '<ellipse rx="5" ry="9" transform="translate(0 -8)"/>' +
      '<ellipse rx="5" ry="9" transform="rotate(72) translate(0 -8)"/>' +
      '<ellipse rx="5" ry="9" transform="rotate(144) translate(0 -8)"/>' +
      '<ellipse rx="5" ry="9" transform="rotate(216) translate(0 -8)"/>' +
      '<ellipse rx="5" ry="9" transform="rotate(288) translate(0 -8)"/>' +
      '<circle r="3.2"/></g>' +
      '<path d="M32 34c0 8-1 16 0 24"/><path d="M32 46c-6-1-10-5-11-9 5 0 9 3 11 9zM32 50c5-2 9-6 10-10-5 1-8 4-10 10z"/>' +
      '</svg>',

    constelacion:
      '<svg viewBox="0 0 64 64" ' + s + ' stroke-width="1" aria-hidden="true">' +
      '<path d="M32 50 14 32c-6-6-2-16 6-16 5 0 9 3 12 8 3-5 7-8 12-8 8 0 12 10 6 16z" stroke-dasharray="1.5 3" opacity=".75"/>' +
      '<g fill="currentColor" stroke="none">' +
      '<circle cx="32" cy="50" r="1.8"/><circle cx="14" cy="32" r="1.5"/><circle cx="20" cy="16" r="1.8"/>' +
      '<circle cx="32" cy="24" r="1.5"/><circle cx="44" cy="16" r="1.8"/><circle cx="50" cy="32" r="1.5"/>' +
      '<circle cx="10" cy="10" r=".8"/><circle cx="54" cy="8" r=".9"/><circle cx="56" cy="50" r=".7"/><circle cx="8" cy="52" r=".8"/>' +
      '</g></svg>',

    horizonte:
      '<svg viewBox="0 0 64 64" ' + s + ' stroke-width="1.2" aria-hidden="true">' +
      '<path d="M18 40a14 14 0 0 1 28 0"/><path d="M8 40h48M14 46h36M22 52h20" />' +
      '<path d="M32 18v-6M19 24l-4-4M45 24l4-4M12 34H7M57 34h-5" stroke-width=".9"/>' +
      '<path d="M44 12c1 0 2-1 2-2 0 1 1 2 2 2-1 0-2 1-2 2 0-1-1-2-2-2z" stroke-width=".8"/>' +
      '</svg>',

    luna:
      '<svg viewBox="0 0 64 64" ' + s + ' stroke-width="1.2" aria-hidden="true">' +
      '<path d="M38 12a20 20 0 1 0 14 32A16 16 0 1 1 38 12z"/>' +
      '<path d="M48 14c1 0 2-1 2-2 0 1 1 2 2 2-1 0-2 1-2 2 0-1-1-2-2-2zM50 26l1-1 1 1-1 1z" stroke-width=".8"/>' +
      '</svg>',

    llave:
      '<svg viewBox="0 0 64 64" ' + s + ' stroke-width="1.2" aria-hidden="true">' +
      '<circle cx="32" cy="16" r="8"/><circle cx="32" cy="16" r="3"/>' +
      '<path d="M32 24v32M32 46h6M32 52h4"/>' +
      '</svg>',

    candado:
      '<svg viewBox="0 0 24 24" ' + s + ' stroke-width="1.4" aria-hidden="true">' +
      '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><path d="M12 14.5v2.5"/>' +
      '</svg>',

    reloj:
      '<svg viewBox="0 0 24 24" ' + s + ' stroke-width="1.4" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/></svg>',

    sobre:
      '<svg viewBox="0 0 24 24" ' + s + ' stroke-width="1.4" aria-hidden="true">' +
      '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="m4.5 7.5 7.5 6 7.5-6"/></svg>',

    flecha:
      '<svg viewBox="0 0 24 24" ' + s + ' stroke-width="1.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',

    cerrar:
      '<svg viewBox="0 0 24 24" ' + s + ' stroke-width="1.5" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',

    divisor:
      '<svg viewBox="0 0 220 20" ' + s + ' stroke-width="1" aria-hidden="true">' +
      '<path d="M4 10h80M136 10h80" opacity=".55"/>' +
      '<path d="M88 10c6-6 14-6 22 0 8 6 16 6 22 0-6-6-14-6-22 0-8 6-16 6-22 0z"/>' +
      '<circle cx="110" cy="10" r="2" fill="currentColor"/>' +
      '<circle cx="84" cy="10" r="1.2" fill="currentColor"/><circle cx="136" cy="10" r="1.2" fill="currentColor"/>' +
      '</svg>',

    guirnalda:
      '<svg viewBox="0 0 260 90" aria-hidden="true">' +
      '<path d="M4 6c40 6 70 30 110 34s90-8 142-30" fill="none" stroke="#b8955c" stroke-width="1" stroke-opacity=".7"/>' +
      '<g fill="#a9c4a0" fill-opacity=".55"><path d="M40 15c4-6 11-7 15-4-4 5-10 7-15 4z"/><path d="M92 36c3-7 10-9 15-6-3 6-10 8-15 6z"/><path d="M160 34c5-5 12-5 15-1-5 4-11 5-15 1z"/><path d="M214 20c5-4 12-3 14 1-5 4-11 4-14-1z"/><path d="M66 27c-6-2-9-8-7-12 6 2 9 7 7 12z"/><path d="M128 41c-5-3-7-9-4-12 5 3 7 8 4 12z"/></g>' +
      '<g stroke="#b8955c" stroke-opacity=".45" stroke-width=".8"><path d="M28 12v14M78 30v16M118 40v20M150 38v14M196 26v18M236 14v12"/></g>' +
      '<g><circle cx="28" cy="29" r="4.5" fill="#f4c6d6"/><circle cx="28" cy="29" r="1.6" fill="#e9d4a6"/>' +
      '<circle cx="78" cy="49" r="5.5" fill="#e6d4f6"/><circle cx="78" cy="49" r="1.8" fill="#e9d4a6"/>' +
      '<circle cx="118" cy="63" r="6" fill="#f7d3df"/><circle cx="118" cy="63" r="2" fill="#e9d4a6"/>' +
      '<circle cx="150" cy="55" r="4" fill="#dccdf2"/><circle cx="150" cy="55" r="1.4" fill="#e9d4a6"/>' +
      '<circle cx="196" cy="47" r="5" fill="#f4c6d6"/><circle cx="196" cy="47" r="1.7" fill="#e9d4a6"/>' +
      '<circle cx="236" cy="29" r="4" fill="#e6d4f6"/><circle cx="236" cy="29" r="1.4" fill="#e9d4a6"/></g>' +
      '<g fill="#fff" fill-opacity=".7"><circle cx="54" cy="22" r="1.2"/><circle cx="104" cy="44" r="1"/><circle cx="176" cy="40" r="1.2"/><circle cx="222" cy="26" r="1"/></g>' +
      '</svg>',

    ramita:
      '<svg viewBox="0 0 120 40" ' + s + ' stroke-width="1" aria-hidden="true">' +
      '<path d="M6 34c30-4 66-14 108-28"/>' +
      '<path d="M30 30c-2-7 2-12 8-14-1 7-4 11-8 14zM52 24c0-7 5-11 11-12-2 7-6 10-11 12zM74 17c1-6 6-10 12-10-2 6-7 9-12 10z"/>' +
      '<path d="M40 28c6 1 11 5 12 10-6-1-10-4-12-10zM64 21c6 0 11 3 13 8-6 0-10-3-13-8zM88 13c6 0 10 2 13 7-6 0-10-2-13-7z"/>' +
      '<circle cx="112" cy="7" r="2.4"/></svg>'
  };
})();
