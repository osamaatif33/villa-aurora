import type { SurfaceKind } from '../lib/assets'

export const WALL_HEIGHT = 2.9
export const EXT_THICK = 0.2
export const INT_THICK = 0.14

export interface OpeningDef {
  /** distance in metres from the wall's start point to the opening's centre */
  at: number
  width: number
  bottom: number
  top: number
  kind: 'door' | 'window'
}

export interface WallDef {
  from: [number, number]
  to: [number, number]
  thick: number
  openings?: OpeningDef[]
}

export interface PropDef {
  slug: string
  position: [number, number, number]
  /** rotation around Y in degrees */
  rotate?: number
  scale?: number
}

export interface RoomDef {
  id: string
  name: string
  nameAr: string
  x: [number, number]
  z: [number, number]
  floor: SurfaceKind
  progressStart: number
  progressEnd: number
  area: string
  ceilingHeight: string
  materials: string
  lighting: string
  note: string
}

export const walls: WallDef[] = [
  // ---- exterior shell ----
  {
    from: [-9, 6],
    to: [9, 6],
    thick: EXT_THICK,
    openings: [
      { at: 3.6, width: 2.6, bottom: 0.9, top: 2.4, kind: 'window' }, // living, south
      { at: 9.0, width: 1.8, bottom: 0, top: 2.4, kind: 'door' }, // entrance
      { at: 15.2, width: 2.2, bottom: 1.1, top: 2.4, kind: 'window' }, // kitchen, south
    ],
  },
  {
    from: [9, 6],
    to: [9, -6],
    thick: EXT_THICK,
    openings: [
      { at: 1.6, width: 1.6, bottom: 1.1, top: 2.4, kind: 'window' }, // kitchen, east
      { at: 4.7, width: 1.6, bottom: 0.9, top: 2.4, kind: 'window' }, // dining, east
      { at: 9.2, width: 2.4, bottom: 0.9, top: 2.4, kind: 'window' }, // office, east
    ],
  },
  {
    from: [9, -6],
    to: [-9, -6],
    thick: EXT_THICK,
    openings: [
      { at: 3.4, width: 2.8, bottom: 0.9, top: 2.4, kind: 'window' }, // office, north
      { at: 9.0, width: 1.0, bottom: 1.6, top: 2.4, kind: 'window' }, // bath, north
      { at: 12.6, width: 2.6, bottom: 0.9, top: 2.4, kind: 'window' }, // bedroom, north
    ],
  },
  {
    from: [-9, -6],
    to: [-9, 6],
    thick: EXT_THICK,
    openings: [
      { at: 2.8, width: 2.2, bottom: 0.9, top: 2.4, kind: 'window' }, // bedroom, west
      { at: 9.0, width: 2.2, bottom: 0.9, top: 2.4, kind: 'window' }, // living, west
    ],
  },

  // ---- interior partitions ----
  {
    from: [-1.8, 0],
    to: [-1.8, 6],
    thick: INT_THICK,
    openings: [{ at: 3.6, width: 2.4, bottom: 0, top: 2.4, kind: 'door' }], // living ↔ hall
  },
  {
    from: [-1.8, -6],
    to: [-1.8, 0],
    thick: INT_THICK,
    openings: [{ at: 5.0, width: 1.0, bottom: 0, top: 2.2, kind: 'door' }], // bedroom door
  },
  { from: [-9, 0], to: [-1.8, 0], thick: INT_THICK }, // living | bedroom
  {
    from: [1.8, -6],
    to: [1.8, 6],
    thick: INT_THICK,
    openings: [
      { at: 3.0, width: 1.1, bottom: 0, top: 2.2, kind: 'door' }, // office door
      { at: 7.3, width: 2.0, bottom: 0, top: 2.4, kind: 'door' }, // dining opening
      { at: 10.4, width: 1.2, bottom: 0, top: 2.2, kind: 'door' }, // kitchen door
    ],
  },
  {
    from: [1.8, 2.6],
    to: [9, 2.6],
    thick: INT_THICK,
    openings: [{ at: 1.6, width: 3.2, bottom: 0, top: 2.4, kind: 'door' }], // kitchen ↔ dining
  },
  { from: [1.8, 0], to: [9, 0], thick: INT_THICK }, // dining | office
  {
    from: [-1.8, -2],
    to: [1.8, -2],
    thick: INT_THICK,
    openings: [{ at: 1.8, width: 1.0, bottom: 0, top: 2.2, kind: 'door' }], // bath door
  },
]

export const rooms: RoomDef[] = [
  {
    id: 'exterior',
    name: 'Facade & Terrace',
    nameAr: 'الواجهة والتراس',
    x: [-9, 9],
    z: [6, 9],
    floor: 'concrete',
    progressStart: 0,
    progressEnd: 0.14,
    area: '216 م² إجمالي المبني',
    ceilingHeight: '2.9 م',
    materials: 'جدران جبس أبيض، أرضية تراس خرسانة مصقولة',
    lighting: 'شمس منخفضة من الجنوب + إضاءة داخلية دافئة',
    note: 'مدخل رئيسي بعرض 1.8 م وواجهة زجاجية لكل غرفة',
  },
  {
    id: 'entrance',
    name: 'Entrance Hall',
    nameAr: 'المدخل الرئيسي',
    x: [-1.8, 1.8],
    z: [3.4, 6],
    floor: 'oak',
    progressStart: 0.14,
    progressEnd: 0.22,
    area: '28.8 م² (الممر الرئيسي)',
    ceilingHeight: '2.9 م',
    materials: 'أرضية بلوط طبيعي، جدران جبس أبيض',
    lighting: 'إضاءة مدخل + ضوء طبيعي من الباب',
    note: 'يوزّع الحركة على المعيشة والمطبخ وغرفة النوم والمكتب',
  },
  {
    id: 'living',
    name: 'Living Room',
    nameAr: 'غرفة المعيشة',
    x: [-9, -1.8],
    z: [0, 6],
    floor: 'oak',
    progressStart: 0.24,
    progressEnd: 0.42,
    area: '43 م²',
    ceilingHeight: '2.9 م',
    materials: 'أرضية بلوط طبيعي، جدران جبس أبيض',
    lighting: 'شبابيك جنوبية وغربية + أباجورة أرضية',
    note: 'كنبة ثلاثية وكرسي مفرد حول طاولة بلوط، ركنة تلفزيون ومكتبة',
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    nameAr: 'المطبخ',
    x: [1.8, 9],
    z: [2.6, 6],
    floor: 'tile',
    progressStart: 0.42,
    progressEnd: 0.57,
    area: '24.5 م²',
    ceilingHeight: '2.9 م',
    materials: 'سيراميك أرضيات وحوائط، وحدات مطبخ خشب',
    lighting: 'شباك جنوبي وشرقي + إضاءة تحت الوحدات العلوية',
    note: 'وحدات سفلية وعلوية، حوض مزدوج، فرن وموقد وميكروويف',
  },
  {
    id: 'dining',
    name: 'Dining Area',
    nameAr: 'منطقة الطعام',
    x: [1.8, 9],
    z: [0, 2.6],
    floor: 'oak',
    progressStart: 0.57,
    progressEnd: 0.66,
    area: '18.7 م²',
    ceilingHeight: '2.9 م',
    materials: 'أرضية بلوط، جدران جبس أبيض',
    lighting: 'ضوء طبيعي من الشرق + إضاءة معلقة',
    note: 'طاولة طعام لستة أفراد متصلة بالمطبخ مباشرة',
  },
  {
    id: 'bedroom',
    name: 'Master Bedroom',
    nameAr: 'غرفة النوم الرئيسية',
    x: [-9, -1.8],
    z: [-6, 0],
    floor: 'oak',
    progressStart: 0.66,
    progressEnd: 0.78,
    area: '43 م²',
    ceilingHeight: '2.9 م',
    materials: 'أرضية بلوط، جدران جبس أبيض',
    lighting: 'شبابيك شمالية وغربية + أباجورتين',
    note: 'سرير كينج 180×210، دولاب، كومودينو وسجادة',
  },
  {
    id: 'bath',
    name: 'Bathroom',
    nameAr: 'الحمام الرئيسي',
    x: [-1.8, 1.8],
    z: [-6, -2],
    floor: 'tile',
    progressStart: 0.8,
    progressEnd: 0.89,
    area: '14.4 م²',
    ceilingHeight: '2.9 م',
    materials: 'سيراميك أرضيات وحوائط',
    lighting: 'شباك صغير عالي + إضاءة مرايا',
    note: 'بانيو 170 سم، دش مستقل، حوض وكابينة تعليق',
  },
  {
    id: 'office',
    name: 'Home Office',
    nameAr: 'المكتب',
    x: [1.8, 9],
    z: [-6, 0],
    floor: 'oak',
    progressStart: 0.89,
    progressEnd: 0.96,
    area: '43 م²',
    ceilingHeight: '2.9 م',
    materials: 'أرضية بلوط، جدران جبس أبيض',
    lighting: 'شباك شمالي وشرقي + إضاءة مكتب',
    note: 'مكتب عمل، كرسي مكتبي، شاشة ومكتبة',
  },
  {
    id: 'overview',
    name: 'Full Plan',
    nameAr: 'الرؤية الهندسية الشاملة',
    x: [-9, 9],
    z: [-6, 9],
    floor: 'oak',
    progressStart: 0.96,
    progressEnd: 1.01,
    area: '216 م² — 7 فراغات',
    ceilingHeight: '2.9 م',
    materials: 'بلوط، سيراميك، جبس أبيض',
    lighting: 'إضاءة نهارية',
    note: 'معيشة، مدخل، مطبخ، طعام، نوم رئيسية، حمام، مكتب، وتراس',
  },
]

export const stages = [
  { id: 'exterior', label: 'الواجهة الخارجية', progress: 0.02 },
  { id: 'entrance', label: 'المدخل الرئيسي', progress: 0.17 },
  { id: 'living', label: 'غرفة المعيشة', progress: 0.31 },
  { id: 'kitchen', label: 'المطبخ', progress: 0.49 },
  { id: 'dining', label: 'منطقة الطعام', progress: 0.61 },
  { id: 'bedroom', label: 'غرفة النوم الرئيسية', progress: 0.73 },
  { id: 'bath', label: 'الحمام', progress: 0.84 },
  { id: 'office', label: 'المكتب', progress: 0.92 },
  { id: 'overview', label: 'الرؤية الشاملة', progress: 1 },
]

export const props: PropDef[] = [
  // ---------- living room ----------
  { slug: 'rag-rug', position: [-5.6, 0.01, 3.3], scale: 1.15 },
  { slug: 'sofa', position: [-5.6, 0, 5.0], rotate: 180 },
  { slug: 'armchair', position: [-7.7, 0, 2.3], rotate: 90 },
  { slug: 'coffee-table', position: [-5.6, 0, 3.3] },
  { slug: 'tv-stand', position: [-5.6, 0, 0.35] },
  { slug: 'bookshelf', position: [-8.55, 0, 0.9], rotate: 90 },
  { slug: 'floor-lamp', position: [-8.2, 0, 4.6] },
  { slug: 'cream-boucle-cushion', position: [-6.2, 0.45, 4.75] },
  { slug: 'sage-linen-cushion', position: [-5.0, 0.45, 4.75] },
  { slug: 'potted-houseplant', position: [-2.5, 0, 5.4] },
  { slug: 'potted-aspidistra', position: [-8.4, 0, 5.5] },

  // ---------- hall ----------
  { slug: 'potted-red-geranium', position: [1.35, 0, 5.5] },
  { slug: 'chest-of-drawers', position: [1.4, 0, 1.6], rotate: -90 },
  { slug: 'wall-clock', position: [-1.62, 1.95, 2.6], rotate: 90 },

  // ---------- kitchen ----------
  { slug: 'kitchen-base-units', position: [3.2, 0, 5.62], rotate: 180 },
  { slug: 'kitchen-base-unit-sink', position: [5.6, 0, 5.62], rotate: 180 },
  { slug: 'kitchen-base-units', position: [7.4, 0, 5.62], rotate: 180 },
  { slug: 'kitchen-wall-units', position: [3.2, 1.45, 5.7], rotate: 180 },
  { slug: 'kitchen-wall-units', position: [8.3, 1.45, 5.7], rotate: 180 },
  { slug: 'cooker', position: [8.45, 0, 5.6], rotate: 180 },
  { slug: 'black-microwave-oven', position: [7.0, 0.93, 5.58], rotate: 180 },
  { slug: 'kitchen-table', position: [3.4, 0, 3.5] },
  { slug: 'dining-chair', position: [3.4, 0, 4.35], rotate: 180 },
  { slug: 'bar-stool', position: [6.6, 0, 4.6] },

  // ---------- dining ----------
  { slug: 'dining-table', position: [5.4, 0, 1.3] },
  { slug: 'dining-chair', position: [5.4, 0, 0.35], rotate: 0 },
  { slug: 'dining-chair', position: [5.4, 0, 2.25], rotate: 180 },
  { slug: 'dining-chair', position: [4.35, 0, 1.3], rotate: 90 },
  { slug: 'dining-chair', position: [6.45, 0, 1.3], rotate: -90 },
  { slug: 'potted-pruned-pine-small', position: [8.4, 0, 0.5] },

  // ---------- bedroom ----------
  { slug: 'double-bed', position: [-5.4, 0, -4.7] },
  { slug: 'wardrobe', position: [-2.35, 0, -4.6], rotate: -90 },
  { slug: 'chest-of-drawers', position: [-8.5, 0, -1.2], rotate: 90 },
  { slug: 'crimson-runner-rug', position: [-5.4, 0.01, -3.1], rotate: 90 },
  { slug: 'floor-lamp', position: [-7.9, 0, -5.0] },
  { slug: 'table-lamp', position: [-7.0, 0.85, -5.6] },
  { slug: 'potted-aspidistra', position: [-8.4, 0, -5.4] },

  // ---------- bathroom ----------
  { slug: 'bathtub', position: [-0.9, 0, -5.4] },
  { slug: 'shower-enclosure', position: [1.2, 0, -5.3] },
  { slug: 'bathroom-vanity', position: [-1.45, 0, -3.1], rotate: 90 },
  { slug: 'toilet', position: [1.55, 0, -3.4], rotate: -90 },
  { slug: 'round-bath-rug', position: [0.2, 0.01, -3.2] },
  { slug: 'bathroom-accessories', position: [-1.25, 0.92, -3.1] },

  // ---------- office ----------
  { slug: 'office-desk', position: [5.4, 0, -5.5], rotate: 180 },
  { slug: 'office-chair', position: [5.4, 0, -4.55] },
  { slug: 'desktop-monitor', position: [5.4, 0.75, -5.65] },
  { slug: 'table-lamp', position: [6.3, 0.75, -5.55] },
  { slug: 'bookshelf', position: [8.55, 0, -3.4], rotate: -90 },
  { slug: 'potted-houseplant', position: [2.4, 0, -5.4] },

  // ---------- terrace ----------
  { slug: 'potted-pruned-pine-small', position: [-4.2, 0, 8.2] },
  { slug: 'potted-red-geranium', position: [4.2, 0, 8.2] },
]
