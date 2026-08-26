export type Service = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  formValue: string;
  icon: string;
  image: string;
};

export const servicesIntro =
  'At Prime Auto Repair, we take pride in being a full-service automotive shop. Our skilled technicians specialize in all major vehicle systems. With years of hands-on experience and dedication, we deliver high-quality repairs and reliable service you can trust.';

export const services: Service[] = [
  {
    slug: 'engine-diagnostics',
    name: 'Engine Diagnostics & Repair',
    shortDescription: 'Check engine light? We decode it and fix the root cause.',
    description:
      'Your engine is the heart of your vehicle. Our ASE-certified technicians use modern diagnostic tools to accurately identify engine issues — from misfires and sensor failures to major mechanical problems — and perform repairs that restore performance and reliability.',
    benefits: ['OBD-II code reading & diagnostics', 'Sensor replacement & calibration', 'Timing belt & chain service', 'Gasket & seal repairs', 'Performance issue resolution'],
    formValue: 'Engine Diagnostics & Repair',
    icon: 'Gauge',
    image: '/services/service-engine-diagnostics.jpg',
  },
  {
    slug: 'brakes',
    name: 'Brake Services',
    shortDescription: 'Your safety starts with reliable brakes.',
    description:
      'Your safety on the road begins with reliable brakes. Whether you\'re driving your kids to school, commuting to work, or heading out on a weekend trip, reliable brakes give you peace of mind. Our brake services are thorough, professional, and tailored to your vehicle\'s specific needs.',
    benefits: ['Brake pad & rotor replacement', 'Brake fluid flush', 'Caliper service & repair', 'ABS diagnostics', 'Complete brake system inspection'],
    formValue: 'Brake Services',
    icon: 'CircleStop',
    image: '/services/service-brakes.jpg',
  },
  {
    slug: 'ac',
    name: 'Air Conditioning Services',
    shortDescription: 'Stay cool — full A/C system service for all makes.',
    description:
      'We keep your vehicle cool and comfortable all year-round in Houston\'s heat. Our skilled technicians provide a full range of A/C system services for all makes and models, ensuring your air conditioning performs at its best when you need it most.',
    benefits: ['A/C performance check', 'Refrigerant recharge', 'Compressor repair & replacement', 'Leak detection & repair', 'Evaporator & condenser service'],
    formValue: 'Air Conditioning Services',
    icon: 'Snowflake',
    image: '/services/service-ac.jpg',
  },
  {
    slug: 'suspension-steering',
    name: 'Suspension & Steering',
    shortDescription: 'Smooth, safe, controlled ride — expert inspections & repair.',
    description:
      'Your vehicle\'s suspension system is the backbone of a smooth, safe, and controlled ride. It\'s responsible for absorbing bumps, keeping tires in contact with the road, and maintaining stability. We provide expert suspension and steering inspections and repairs.',
    benefits: ['Shock & strut replacement', 'Control arm & ball joint service', 'Power steering repair', 'Wheel alignment', 'Suspension inspection ($45 value)'],
    formValue: 'Suspension & Steering',
    icon: 'Settings2',
    image: '/services/service-suspension-steering.jpg',
  },
  {
    slug: 'electrical',
    name: 'Electrical System Diagnostics',
    shortDescription: 'Battery, alternator, wiring — we trace and fix electrical issues.',
    description:
      'Electrical problems can be frustrating and dangerous. From dead batteries and failing alternators to complex wiring issues and malfunctioning sensors, our technicians have the tools and expertise to diagnose and repair electrical systems efficiently.',
    benefits: ['Battery testing & replacement', 'Alternator & starter service', 'Wiring diagnostics', 'Sensor replacement', 'Lighting & accessory repair'],
    formValue: 'Electrical System Diagnostics',
    icon: 'Zap',
    image: '/services/service-electrical.jpg',
  },
  {
    slug: 'transmission',
    name: 'Transmission Repair',
    shortDescription: 'Automatic and manual transmission service & repair.',
    description:
      'Transmission problems don\'t fix themselves — and ignoring them gets expensive fast. We diagnose and repair automatic and manual transmissions, perform fluid services, and address shifting issues before they become catastrophic failures.',
    benefits: ['Transmission fluid service', 'Clutch repair & replacement', 'Shift solenoid replacement', 'Torque converter service', 'Complete transmission diagnostics'],
    formValue: 'Transmission Repair',
    icon: 'Cog',
    image: '/services/service-transmission.jpg',
  },
  {
    slug: 'cooling-emissions',
    name: 'Cooling & Emissions',
    shortDescription: 'Radiators, hoses, emissions testing & repair.',
    description:
      'Overheating destroys engines. We service complete cooling systems — radiators, water pumps, thermostats, and hoses — and handle emissions testing and repair to keep your vehicle compliant and running cool.',
    benefits: ['Radiator service & replacement', 'Water pump replacement', 'Thermostat replacement', 'Emissions testing & repair', 'Coolant flush & fill'],
    formValue: 'Cooling & Emissions',
    icon: 'Thermometer',
    image: '/services/service-cooling-emissions.jpg',
  },
  {
    slug: 'fleet',
    name: 'Fleet Vehicle Services',
    shortDescription: 'Keep your fleet on the road — vans, trucks, buses & more.',
    description:
      'At Prime Auto Repair we understand the importance of keeping your fleet on the road. We provide complete maintenance and repair services for fleet vehicles, including vans, trucks, buses, and specialty service vehicles like ambulances and daycare buses.',
    benefits: ['Scheduled fleet maintenance', 'Multi-vehicle inspections', 'Priority scheduling', 'Ambulance & specialty vehicle service', 'Detailed service records'],
    formValue: 'Fleet Vehicle Services',
    icon: 'Truck',
    image: '/services/service-fleet.jpg',
  },
  {
    slug: 'lift-kits',
    name: 'Leveling & Lift Kits',
    shortDescription: 'Professional lift kit installation for trucks & SUVs.',
    description:
      'Now offering professional leveling and lift kit installation. Whether you want a leveled stance or full lift for off-road capability, our technicians install kits correctly — maintaining proper alignment, driveline angles, and ride quality.',
    benefits: ['Leveling kit installation', 'Full lift kit installation', 'Post-install alignment', 'Driveline angle correction', 'All major kit brands'],
    formValue: 'Leveling & Lift Kits',
    icon: 'ArrowUpFromLine',
    image: '/services/service-lift-kits.jpg',
  },
];

export const servicePackages = [
  { name: 'Multi-Point Vehicle Inspection', price: '$35', note: 'Comprehensive check of all major systems' },
  { name: 'Suspension Inspection', price: 'FREE', note: 'With any service — $45 value', highlight: true },
  { name: 'Air Conditioning Check', price: 'FREE', note: 'With repair — $65 value', highlight: true },
  { name: 'Wheel Alignment', price: '$95', note: 'Reg. $135 — save $40', highlight: true },
];
