
import { ServicePackage } from './types';

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'standard',
    name: 'Obra Residencial Standard',
    description: 'Perfecto para apartamentos y renovaciones de viviendas.',
    pricePerSqm: 4.5,
    features: [
      'Aspirado industrial de polvo de yeso',
      'Limpieza de restos de pintura y cemento',
      'Desinfección de superficies con vapor',
      'Limpieza profunda de marcos y ventanas'
    ]
  },
  {
    id: 'premium',
    name: 'Promoción Inmobiliaria Premium',
    description: 'Acabados de lujo para entregas de obra nueva.',
    pricePerSqm: 6.5,
    features: [
      'Todo lo incluido en Standard',
      'Tratamiento específico para suelos de mármol/madera',
      'Pulido de grifería y sanitarios',
      'Limpieza de cristales en altura (exterior)',
      'Certificado de Higienización Industrial'
    ]
  },
  {
    id: 'industrial',
    name: 'Locales y Naves',
    description: 'Limpieza de grandes superficies tras construcción.',
    pricePerSqm: 3.2,
    features: [
      'Limpieza de suelos con maquinaria rotativa',
      'Eliminación de residuos industriales',
      'Limpieza de conductos de ventilación',
      'Gestión de logística con furgoneta ECO'
    ]
  }
];

export const SYSTEM_PROMPT = `Actúa como un experto asesor de logística para "Pulizia Madrid", una empresa especializada en limpieza fin de obra en Madrid.
Tu objetivo es ayudar a promotores inmobiliarios, arquitectos y dueños de constructoras a planificar la limpieza de sus proyectos.
Debes basar tus respuestas en estos datos de negocio:
- Precio base: 3€ - 7€ por m2 dependiendo de la complejidad.
- Equipo utilizado: Aspiradoras industriales de polvo seco/húmedo, Vaporeta Karcher SG 4/4.
- Logística: Utilizamos furgonetas compartidas (Ubeeqo/Respiro) para mantener costes bajos y acceso a zonas ZBE.
- Diferenciador: No somos limpiadores domésticos. Somos especialistas en cemento, restos de yeso y bruma de fraguado.
Habla siempre de forma profesional, directa y en español de España.`;
