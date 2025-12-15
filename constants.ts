import { TargetGroup, Workshop } from './types';

export const WORKSHOPS: Workshop[] = [
  {
    id: '1',
    title: 'LEGO® Education SPIKE™ Essential',
    description: 'Maakt leerlingen enthousiast voor STEAM. Een speelse, op verhalen gebaseerde leerervaring die leerlingen aanmoedigt om concepten te onderzoeken terwijl ze werken aan lees-, rekenvaardigheid en sociaal-emotionele ontwikkeling.',
    image: 'https://picsum.photos/id/1060/800/600',
    targetGroups: [TargetGroup.GRAAD_1, TargetGroup.GRAAD_2],
    duration: '2.5 uur',
    tags: ['STEAM', 'Verhalen', 'Sociaal-Emotioneel'],
    program: 'We starten met een kort verhaal waarin een probleem wordt geschetst. Daarna gaan de leerlingen in duo\'s aan de slag om een oplossing te bouwen. Ze programmeren hun model zodat het tot leven komt. We sluiten af met een presentatie van de oplossingen.',
    objectives: [
      'Probleemoplossend denken stimuleren',
      'Samenwerken in duo\'s',
      'Basisprincipes van programmeren',
      'Verhalend ontwerpen'
    ]
  },
  {
    id: '2',
    title: 'LEGO® Education Science 8+',
    description: 'Ontworpen voor resultaatgericht wetenschap- en techniekonderwijs. Leerlingen vanaf 8 jaar doen zelf wetenschappelijk onderzoek, ontwerpen oplossingen en werken intensief samen.',
    image: 'https://picsum.photos/id/201/800/600',
    targetGroups: [TargetGroup.GRAAD_2, TargetGroup.GRAAD_3],
    duration: '2.5 uur',
    tags: ['Wetenschap', 'Onderzoek', 'Techniek'],
    program: 'De leerlingen krijgen een wetenschappelijke uitdaging. Ze moeten een hypothese opstellen, een experiment bouwen met LEGO en data verzamelen. Aan de hand van de data trekken ze conclusies en verbeteren ze hun ontwerp.',
    objectives: [
      'Wetenschappelijke methode toepassen',
      'Data verzamelen en analyseren',
      'Mechanische principes begrijpen',
      'Kritisch denken'
    ]
  },
  {
    id: '3',
    title: 'Opleiding: SPIKE™ Essential (Leerkrachten)',
    description: 'VOORWAARDE: Volg eerst deze opleiding voor je met je klas komt. Ontdek de didactiek achter SPIKE Essential, leer werken met de software en de 12 modules.',
    image: 'https://picsum.photos/id/3/800/600',
    targetGroups: [TargetGroup.LEERKRACHTEN],
    duration: 'Halve dag',
    tags: ['Didactiek', 'Training', 'Voorbereiding'],
    program: 'Introductie tot het LEGO Learning System. Hands-on verkenning van de SPIKE Essential set. We doorlopen zelf een volledige les zoals de leerlingen die zouden ervaren. Tips & tricks voor klasmanagement.',
    objectives: [
      'Vertrouwd raken met de hardware en software',
      'De pedagogische visie van LEGO Education begrijpen',
      'Zelfstandig een les kunnen begeleiden',
      'Hardware beheer in de klas'
    ]
  },
  {
    id: '4',
    title: 'Opleiding: Science 8+ (Leerkrachten)',
    description: 'VOORWAARDE: Volg eerst deze opleiding voor je met je klas komt. We verdiepen ons in resultaatgericht techniekonderwijs en hoe je dit implementeert in je lessen.',
    image: 'https://picsum.photos/id/250/800/600',
    targetGroups: [TargetGroup.LEERKRACHTEN],
    duration: 'Halve dag',
    tags: ['Didactiek', 'Training', 'Voorbereiding'],
    program: 'Verdieping in STEM-didactiek. We bouwen complexere modellen en focussen op het evalueren van technische competenties bij leerlingen.',
    objectives: [
      'STEM-doelen koppelen aan leerplannen',
      'Evalueren van het ontwerpproces',
      'Troubleshooting bij technische problemen',
      'Differentiëren tijdens de les'
    ]
  }
];