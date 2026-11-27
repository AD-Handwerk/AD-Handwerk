// Daten der Stücke im Werke-Regal. Schlüssel = data-produkt in werke.html
// (und Dateiname media/produkte/ad_produkt_<schlüssel>.avif/.png für die Illustration).
//
// !!! BEISPIELDATEN: Jahre, Glasuren, Techniken und Maße sind ausgedacht, damit man sieht,
// !!! wie das Overlay fertig aussieht. Bitte durch die echten Angaben ersetzen.
// Angaben in [eckigen Klammern] werden im Overlay nicht angezeigt (Platzhalter).
//
//   jahr         Herstellungsjahr, steht unter dem Titel
//   liste        drei Angaben, in einer Zeile mit Trennstrichen (Material | Technik | Glasur)
//   masse        Maße, eigene Zeile darunter
//   freisteller  optional: freigestelltes Foto statt der Illustration im ersten Schritt,
//                Pfad OHNE Endung (erwartet .avif und .png)
//   fotos        echte Fotos im zweiten Schritt (im Blob beschnitten); leer = "Fotos folgen"
//                foto(Nummer, 'Beschreibung', 'Bildausschnitt')  →  media/fotos/IMG_<Nummer>.jpg
//                Bildausschnitt wie CSS object-position, z. B. '50% 40%' (Standard '50% 55%')

const foto = (nr, alt, pos = '50% 55%') => ({ src: `media/fotos/IMG_${nr}.jpg`, alt, pos });

const PRODUKTE = {
  'kuerbis-punkte': {
    titel: 'Kürbis mit Punkten',
    jahr: '2025',
    liste: ['Tonware gebrannt', 'Rakutechnik', 'Glasur gelb'],
    masse: 'H 24 cm · Ø 18 cm',
    freisteller: 'media/produkte/foto_kuerbis-punkte',
    fotos: [
      foto(8519, 'Gelber Kürbis mit schwarzen Löchern, Frontansicht'),
      foto(8520, 'Gelber Kürbis, Nahansicht'),
      foto(8521, 'Gelber Kürbis von oben'),
      foto(8523, 'Gelber Kürbis auf Holz')
    ]
  },
  'kuerbis-rund': {
    titel: 'Runder Kürbis',
    jahr: '2025',
    liste: ['Tonware gebrannt', 'Rakutechnik', 'Glasur orange'],
    masse: 'H 18 cm · Ø 16 cm',
    freisteller: 'media/produkte/foto_kuerbis-rund',
    fotos: [
      foto(8520, 'Runder Kürbis, Nahansicht'),
      foto(8522, 'Zwei Kürbisse in unterschiedlicher Größe')
    ]
  },
  'wichtel': {
    titel: 'Wichtel mit Stern',
    jahr: '2025',
    liste: ['Tonware gebrannt', 'Rakutechnik', 'Glasur rot'],
    masse: 'H 22 cm',
    fotos: []
  },
  'pusteblume-gross': {
    titel: 'Pusteblumen-Kugel groß',
    jahr: '2024',
    liste: ['Tonware gebrannt', 'Handaufbau', 'Glasur weiß'],
    masse: 'Ø 30 cm',
    freisteller: 'media/produkte/foto_pusteblume-gross',
    fotos: [
      foto(8539, 'Weiße Kugel mit Lochmuster'),
      foto(8540, 'Große Kugel mit Pusteblumen-Motiv'),
      foto(8541, 'Pusteblume im Detail'),
      foto(8543, 'Große und kleine Kugel zusammen')
    ]
  },
  'pusteblume-klein': {
    titel: 'Pusteblumen-Kugel klein',
    jahr: '2024',
    liste: ['Tonware gebrannt', 'Handaufbau', 'Glasur weiß'],
    masse: 'Ø 18 cm',
    fotos: [
      foto(8542, 'Kleine und große Kugel nebeneinander'),
      foto(8543, 'Kleine Kugel neben der großen')
    ]
  },
  'schale-blumen': {
    titel: 'Blumenschale',
    jahr: '2025',
    liste: ['Tonware gebrannt', 'Rakutechnik', 'Glasur grün'],
    masse: 'H 14 cm · Ø 20 cm',
    freisteller: 'media/produkte/foto_schale-blumen',
    fotos: [
      foto(8515, 'Schale mit grüner Innenglasur, von der Seite'),
      foto(8516, 'Schale mit Lochmuster, Frontansicht'),
      foto(8517, 'Schale, Nahansicht der Innenseite'),
      foto(8518, 'Schale von oben')
    ]
  },
  'vase-graeser': {
    titel: 'Vase mit Gräsern',
    jahr: '2025',
    liste: ['Tonware gebrannt', 'Rakutechnik', 'Glasur weiß'],
    masse: 'H 16 cm · Ø 13 cm',
    fotos: []
  },
  'laterne-hoch': {
    titel: 'Hohe Laterne',
    jahr: '2024',
    liste: ['Tonware gebrannt', 'Handaufbau', 'Glasur weiß'],
    masse: 'H 38 cm',
    fotos: []
  },
  'laterne-zwiebel': {
    titel: 'Zwiebel-Laterne',
    jahr: '2024',
    liste: ['Tonware gebrannt', 'Rakutechnik', 'Glasur grün'],
    masse: 'H 30 cm · Ø 22 cm',
    freisteller: 'media/produkte/foto_laterne-zwiebel',
    fotos: [
      { src: 'media/fotos/DSC07324.jpg', alt: 'Zwiebel-Laterne mit Kranz und Henkel', pos: '50% 50%' },
      { src: 'media/fotos/DSC07326.jpg', alt: 'Zwiebel-Laterne leuchtend in Abendstimmung', pos: '50% 50%' }
    ]
  },
  'schneemann': {
    titel: 'Schneemann',
    jahr: '2025',
    liste: ['Tonware gebrannt', 'Rakutechnik', 'Glasur weiß'],
    masse: 'H 20 cm',
    freisteller: 'media/produkte/foto_schneemann-seite',   // Seitenansicht mit Nase (aus IMG_8485 freigestellt)
    fotos: [
      foto(8483, 'Schneemann mit blauem Schal'),
      foto(8484, 'Schneemann, Seitenansicht'),
      foto(8485, 'Schneemann mit schwarzem Hut'),
      foto(4303, 'Schneemann zwischen Tannenzweigen und Zapfen')
    ]
  },
  'laterne-gruen': {
    titel: 'Grüne Laterne',
    jahr: '[Jahr]',
    liste: ['Tonware gebrannt', 'Rakutechnik', 'Glasur grün'],
    masse: '[Maße]',
    freisteller: 'media/produkte/foto_laterne-gruen',
    fotos: [
      { src: 'media/fotos/DSC07316.jpg', alt: 'Grüne Laterne mit Henkel auf weißer Platte', pos: '50% 50%' },
      { src: 'media/fotos/DSC07520.jpg', alt: 'Grüne Laterne im Detail mit Zweig', pos: '50% 45%' }
    ]
  },
  'pilz': {
    titel: 'Pilzmännchen',
    jahr: '[Jahr]',
    liste: ['Tonware gebrannt', 'Rakutechnik', 'Glasur weiß'],
    masse: '[Maße]',
    freisteller: 'media/produkte/foto_pilz',
    fotos: [
      { src: 'media/fotos/DSC07452.jpg', alt: 'Pilzmännchen mit oranger Nase', pos: '50% 60%' },
      { src: 'media/fotos/DSC07460.jpg', alt: 'Pilzmännchen im Korb mit Moos', pos: '50% 50%' }
    ]
  },
  'pinguin': {
    titel: 'Rabe',
    jahr: '[Jahr]',
    liste: ['Tonware gebrannt', 'Rakutechnik', 'Glasur schwarz-weiß'],
    masse: '[Maße]',
    freisteller: 'media/produkte/foto_pinguin',
    fotos: [
      { src: 'media/fotos/DSC07477.jpg', alt: 'Rabe mit hellblauem Schal', pos: '50% 50%' },
      { src: 'media/fotos/DSC07474.jpg', alt: 'Mehrere Raben mit Federn', pos: '50% 40%' }
    ]
  },
  'elch': {
    titel: 'Elch',
    jahr: '[Jahr]',
    liste: ['Tonware gebrannt', 'Handaufbau', 'Glasur weiß'],
    masse: '[Maße]',
    freisteller: 'media/produkte/foto_elch',
    fotos: [
      { src: 'media/fotos/DSC07335.jpg', alt: 'Elch mit bunter Mütze und Schal', pos: '50% 50%' },
      { src: 'media/fotos/DSC07263.jpg', alt: 'Elch mit roter Mütze und Brille vor einer Tanne', pos: '50% 40%' },
      { src: 'media/fotos/DSC07259.jpg', alt: 'Zwei Elche auf einer Kiste mit Tanne', pos: '50% 45%' },
      { src: 'media/fotos/DSC07260.jpg', alt: 'Elche zwischen Moos und Tanne', pos: '50% 45%' },
      { src: 'media/fotos/DSC07258.jpg', alt: 'Elche mit Mützen vor grauer Wand', pos: '50% 45%' },
      { src: 'media/fotos/DSC07272.jpg', alt: 'Elch in einem Topf mit kleiner Tanne', pos: '50% 45%' }
    ]
  },
  'vogel': {
    titel: 'Engel',
    jahr: '[Jahr]',
    liste: ['Tonware gebrannt', 'Rakutechnik', 'Glasur schwarz'],
    masse: '[Maße]',
    freisteller: 'media/produkte/foto_vogel',
    fotos: [
      { src: 'media/fotos/DSC07408.jpg', alt: 'Engel mit gelbem Schnabel und Federflügeln, zum Aufhängen', pos: '50% 45%' },
      { src: 'media/fotos/DSC07583.jpg', alt: 'Engel mit Draht-Spiralen im Detail', pos: '50% 40%' }
    ]
  },
  'vase-tuerkis': {
    titel: 'Vase Türkis',
    jahr: '[Jahr]',
    liste: ['Tonware gebrannt', 'Rakutechnik', 'Glasur türkis'],
    masse: '[Maße]',
    freisteller: 'media/produkte/foto_vase-tuerkis',
    fotos: [
      { src: 'media/fotos/DSC07342.jpg', alt: 'Vase mit schwarzem Rand und türkiser Craquelé-Glasur, mit Zweig', pos: '50% 50%' },
      { src: 'media/fotos/DSC07240.jpg', alt: 'Vase mit Zweig auf weißem Stoff', pos: '50% 50%' }
    ]
  },
  'schale-punkte': {
    titel: 'Schale mit Perlenrand',
    jahr: '[Jahr]',
    liste: ['Tonware gebrannt', 'Rakutechnik', 'Glasur weiß-schwarz'],
    masse: '[Maße]',
    freisteller: 'media/produkte/foto_schale-punkte',
    fotos: [
      foto(8475, 'Schale mit Perlenrand'),
      foto(8476, 'Schale mit Perlenrand, weitere Ansicht'),
      foto(8477, 'Schale mit Perlenrand, Seitenansicht'),
      foto(8478, 'Schale mit Perlenrand im Detail')
    ]
  },
  'duftlampe': {
    titel: 'Duftlampe',
    jahr: '[Jahr]',
    liste: ['Tonware gebrannt', 'Rakutechnik', 'Glasur weiß'],
    masse: '[Maße]',
    freisteller: 'media/produkte/foto_duftlampe',
    fotos: [
      { src: 'media/fotos/DSC07329.jpg', alt: 'Duftlampe mit Füßen und Öffnung für das Teelicht', pos: '50% 50%' }
    ]
  }
};
