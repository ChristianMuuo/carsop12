
import { Car } from './types';

export const CARS: Car[] = [
  {
    id: 'bmw-3-series',
    name: 'BMW 3 Series',
    price: 'ksh.6,100,000',
    priceValue: 6100000,
    brand: 'BMW',
    images: [
      'https://picsum.photos/seed/bmw1/1200/800',
      'https://picsum.photos/seed/bmw2/1200/800',
      'https://picsum.photos/seed/bmw3/1200/800',
      'https://picsum.photos/seed/bmw4/1200/800',
    ],
    tagline: 'Pure Driving Pleasure',
    overview: 'The new BMW 3 Series brings mind-blowing driving dynamics and modern style together in a striking sports sedan. Innovative technology and intelligent driver assistance systems transform every journey into an unforgettable experience. Bold exterior design, classy interiors, and intuitive touches throughout are sure to thrill drivers and passengers alike.',
    performance: 'The 3-series offers two smooth and potent gas-powered engines. The 330i features a turbocharged 2.0-liter four-cylinder that makes 255 horsepower and 295 pound-feet of torque. The M340i comes with an overachieving, turbocharged, 3.0-liter inline-six and a 48-volt hybrid system; the total output is 382 ponies and 369 pound-feet. Each powertrain pairs with a telepathic and exceptionally smooth eight-speed automatic transmission and standard rear-wheel drive.',
  },
  {
    id: 'mercedes-c63',
    name: 'Mercedes C63',
    price: 'ksh.13,500,000',
    priceValue: 13500000,
    brand: 'Mercedes',
    images: [
      'https://picsum.photos/seed/merc1/1200/800',
      'https://picsum.photos/seed/merc2/1200/800',
      'https://picsum.photos/seed/merc3/1200/800',
      'https://picsum.photos/seed/merc4/1200/800',
    ],
    tagline: 'Performance, Redefined',
    overview: 'The Mercedes-AMG C63 S is a bit like meeting a friend you haven’t seen for years and discovering they’ve had plastic surgery. They’re familiar, but somehow different. Instead of a bellowing V8, the new E-Performance has a four-cylinder engine and hybrid power. To some this is sacrilege, to some it’s inevitable, to others, both.',
    performance: 'Combining internal combustion with the torque of electrification, the latest C 63 is the most powerful and fuel-efficient version to date, slamming down 500kW of power and a monstrous 1020Nm of torque from its four-cylinder plug-in hybrid powertrain. In performance terms, the C 63 S E Performance is claimed to hit 100km/h in 3.4 seconds, and top out at 280km/h.',
  },
  {
    id: 'mercedes-cla',
    name: 'Mercedes CLA',
    price: 'ksh.5,000,000',
    priceValue: 5000000,
    brand: 'Mercedes',
    images: [
      'https://picsum.photos/seed/cla1/1200/800',
      'https://picsum.photos/seed/cla2/1200/800',
      'https://picsum.photos/seed/cla3/1200/800',
      'https://picsum.photos/seed/cla4/1200/800',
    ],
    tagline: 'Style and Substance',
    overview: 'One of the aspects you’ll see us mention a lot in our 2024 CLA overview is the CLA Coupe model’s technology. The technology of the CLA Coupe carefully learns your driving patterns and acts as a virtual assistant and guide as you traverse the roads of Cicero.',
    performance: 'One of the highlights of our 2024 CLA overview is the performance output of this vehicle. Whether you\'re behind the wheel or the passenger seat, you\'ll be able to feel the power emitting from this vehicle at every turn. Standard 2.0L I-4 turbo engine with mild hybrid drive, 221 hp, 258 lb-ft of torque, and 0-60 mph in 6.3 seconds.',
    features: [
      'Voice control with natural language understanding',
      'Mercedes-Benz User Experience (MBUX)',
      '“Hey, Mercedes” keyword activation',
      'MBUX Interior Assistant',
      'Wireless Apple CarPlay',
      'Wireless Android Auto',
      'Hands-free Bluetooth interface'
    ]
  },
  {
    id: 'audi-r8',
    name: 'Audi R8',
    price: 'ksh.23,000,000',
    priceValue: 23000000,
    brand: 'Audi',
    images: [
        'https://picsum.photos/seed/audir8-1/1200/800',
        'https://picsum.photos/seed/audir8-2/1200/800',
        'https://picsum.photos/seed/audir8-3/1200/800',
        'https://picsum.photos/seed/audir8-4/1200/800',
    ],
    tagline: 'Born on the Track, Built for the Road',
    overview: 'The Audi R8 is a masterpiece of performance engineering. Its naturally aspirated V10 engine delivers an unparalleled auditory and driving experience. With its striking design and track-proven technology, the R8 is the epitome of a modern supercar that you can drive every day.',
    performance: 'At the heart of the R8 is a 5.2-liter V10 FSI engine, producing up to 602 horsepower. This powerhouse propels the R8 from 0 to 60 mph in as little as 3.1 seconds. The quattro all-wheel-drive system ensures maximum traction, while the Audi magnetic ride suspension adapts to road conditions in milliseconds.',
    features: [
        'Audi virtual cockpit with 12.3-inch display',
        'Bang & Olufsen sound system',
        'Carbon fiber engine compartment trim',
        'LED headlights with Audi laser light technology',
        'Diamond-stitched leather sport seats'
    ]
  },
  {
    id: 'porsche-911',
    name: 'Porsche 911 Carrera',
    price: 'ksh.18,500,000',
    priceValue: 18500000,
    brand: 'Porsche',
    images: [
        'https://picsum.photos/seed/porsche1/1200/800',
        'https://picsum.photos/seed/porsche2/1200/800',
        'https://picsum.photos/seed/porsche3/1200/800',
        'https://picsum.photos/seed/porsche4/1200/800',
    ],
    tagline: 'There Is No Substitute',
    overview: 'The Porsche 911 is an icon of sports car design and performance. For decades, it has been the benchmark for what a sports car should be. With its timeless silhouette and rear-engine layout, the 911 offers a driving experience that is both unique and exhilarating.',
    performance: 'The Carrera models feature a twin-turbocharged 3.0-liter flat-six engine, delivering 379 horsepower in the base model. The 8-speed Porsche Doppelkupplung (PDK) transmission provides lightning-fast gear changes. The 911 is renowned for its sublime handling, braking, and steering feedback.',
    features: [
        'Porsche Communication Management (PCM) with online navigation',
        'Wet Mode for increased driving stability on wet roads',
        'Sport Chrono Package for enhanced performance',
        'Adaptive cruise control',
        'Optional Burmester High-End Surround Sound System'
    ]
  },
  {
    id: 'range-rover-sport',
    name: 'Range Rover Sport',
    price: 'ksh.15,200,000',
    priceValue: 15200000,
    brand: 'Range Rover',
    images: [
        'https://picsum.photos/seed/rr1/1200/800',
        'https://picsum.photos/seed/rr2/1200/800',
        'https://picsum.photos/seed/rr3/1200/800',
        'https://picsum.photos/seed/rr4/1200/800',
    ],
    tagline: 'The Most Dynamic Range Rover',
    overview: 'The Range Rover Sport combines luxury with a powerful, muscular stance. It is designed for impact. Its driver-focused cockpit, and exceptional on-road performance and all-terrain capabilities make it an SUV that can do it all.',
    performance: 'Available with a range of powertrains, from a mild-hybrid inline-six to a powerful supercharged V8. The advanced air suspension system provides a comfortable ride on any surface, while the Terrain Response 2 system automatically optimizes the vehicle for various off-road conditions.',
    features: [
        'Pivi Pro infotainment system with dual touchscreens',
        'Interactive Driver Display',
        'Meridian Surround Sound System',
        'Pixel-laser LED headlights',
        'Optional third-row seating'
    ]
  }
];