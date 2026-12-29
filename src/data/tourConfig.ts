export interface CameraKeyframe {
  progress: number
  position: [number, number, number]
  lookAt: [number, number, number]
  fov: number
}

export interface RoomData {
  id: string
  name: string
  nameAr: string
  progressStart: number
  progressEnd: number
  area: string
  materials: string
  ceilingHeight: string
  lighting: string
  note: string
}

export const cameraPath: CameraKeyframe[] = [
  // 0% – 12% Exterior approach
  { progress: 0.0, position: [18, 6, 22], lookAt: [0, 2, 0], fov: 50 },
  { progress: 0.06, position: [12, 4.5, 16], lookAt: [0, 2.2, 0], fov: 48 },
  { progress: 0.12, position: [6, 2.8, 10], lookAt: [0, 2, 0], fov: 45 },

  // 12% – 24% Door entry
  { progress: 0.16, position: [2.5, 2.2, 6.5], lookAt: [0, 1.8, 0], fov: 42 },
  { progress: 0.2, position: [0.5, 1.9, 3.8], lookAt: [0, 1.7, -1], fov: 40 },
  { progress: 0.24, position: [0, 1.8, 1.2], lookAt: [0, 1.6, -3], fov: 48 },

  // 24% – 38% Living / Reception
  { progress: 0.28, position: [-1.5, 1.7, -1.5], lookAt: [2, 1.4, -4], fov: 50 },
  { progress: 0.33, position: [1.2, 1.75, -3.5], lookAt: [-1, 1.5, -6], fov: 48 },
  { progress: 0.38, position: [0, 1.7, -5.5], lookAt: [0, 1.5, -9], fov: 46 },

  // 38% – 50% Kitchen / Dining
  { progress: 0.42, position: [3.5, 1.7, -6], lookAt: [6, 1.4, -8], fov: 48 },
  { progress: 0.46, position: [5.5, 1.75, -8], lookAt: [7, 1.5, -10], fov: 45 },
  { progress: 0.5, position: [4, 1.7, -10], lookAt: [2, 1.5, -12], fov: 47 },

  // 50% – 62% Master Bedroom
  { progress: 0.54, position: [-2, 1.7, -11], lookAt: [-5, 1.4, -13], fov: 48 },
  { progress: 0.58, position: [-4.5, 1.75, -13], lookAt: [-6, 1.5, -15], fov: 45 },
  { progress: 0.62, position: [-3, 1.7, -14.5], lookAt: [-1, 1.5, -16], fov: 46 },

  // 62% – 72% Office
  { progress: 0.66, position: [1.5, 1.7, -15], lookAt: [4, 1.4, -17], fov: 48 },
  { progress: 0.7, position: [3.5, 1.75, -17], lookAt: [5, 1.5, -18.5], fov: 45 },
  { progress: 0.72, position: [2, 1.7, -18], lookAt: [0, 1.6, -19], fov: 47 },

  // 72% – 85% Balcony
  { progress: 0.76, position: [0, 1.8, -19.5], lookAt: [0, 1.6, -24], fov: 50 },
  { progress: 0.8, position: [0, 2.0, -22], lookAt: [0, 1.8, -28], fov: 52 },
  { progress: 0.85, position: [0, 2.5, -24], lookAt: [0, 2, -30], fov: 48 },

  // 85% – 100% Aerial reveal
  { progress: 0.9, position: [8, 8, -18], lookAt: [0, 1, -8], fov: 45 },
  { progress: 0.95, position: [14, 14, -8], lookAt: [0, 0, -6], fov: 42 },
  { progress: 1.0, position: [18, 18, 5], lookAt: [0, 0, -6], fov: 40 },
]

export const rooms: RoomData[] = [
  {
    id: 'exterior',
    name: 'Exterior Facade',
    nameAr: 'الواجهة الخارجية',
    progressStart: 0.0,
    progressEnd: 0.12,
    area: 'واجهة كاملة',
    materials: 'خرسانة ملساء · خشب تيك · زجاج بانورامي',
    ceilingHeight: '—',
    lighting: 'Golden Hour / Dusk',
    note: 'كتلة معمارية حديثة مع تباين خامات دافئة وباردة',
  },
  {
    id: 'entry',
    name: 'Main Entrance',
    nameAr: 'المدخل الرئيسي',
    progressStart: 0.12,
    progressEnd: 0.24,
    area: '3.2 م × 2.8 م',
    materials: 'خشب صلب · زجاج مزدوج',
    ceilingHeight: '3.2 م',
    lighting: 'إضاءة مخفية دافئة',
    note: 'باب pivot يفتح تلقائياً مع تقدم السكروّل',
  },
  {
    id: 'living',
    name: 'Living & Reception',
    nameAr: 'غرفة المعيشة والريسبشن',
    progressStart: 0.24,
    progressEnd: 0.38,
    area: '48 م²',
    materials: 'خرسانة مصقولة · خشب تيك · زجاج كامل الارتفاع',
    ceilingHeight: '3.4 م',
    lighting: 'إضاءة محيطية + بقعة دافئة',
    note: 'مساحة مفتوحة تطل على الحديقة',
  },
  {
    id: 'kitchen',
    name: 'Kitchen & Dining',
    nameAr: 'المطبخ ومنطقة الطعام',
    progressStart: 0.38,
    progressEnd: 0.5,
    area: '32 م²',
    materials: 'رخام كوارتز · خشب مطفأ · ستانلس',
    ceilingHeight: '3.0 م',
    lighting: 'إضاءة خطية تحت الخزائن + ثريا طعام',
    note: 'مطبخ مفتوح متصل بمنطقة الطعام',
  },
  {
    id: 'bedroom',
    name: 'Master Bedroom',
    nameAr: 'غرفة النوم الرئيسية',
    progressStart: 0.5,
    progressEnd: 0.62,
    area: '28 م²',
    materials: 'خشب دافئ · نسيج ناعم · زجاج',
    ceilingHeight: '3.1 م',
    lighting: 'إضاءة خافتة قابلة للتعتيم',
    note: 'إطلالة مباشرة على البلكونة',
  },
  {
    id: 'office',
    name: 'Home Office',
    nameAr: 'المكتب / مساحة العمل',
    progressStart: 0.62,
    progressEnd: 0.72,
    area: '18 م²',
    materials: 'خشب جوز · معدن أسود · زجاج',
    ceilingHeight: '3.0 م',
    lighting: 'إضاءة مكتبية مركزة + محيطية',
    note: 'مساحة عمل هادئة مع ضوء طبيعي',
  },
  {
    id: 'balcony',
    name: 'Balcony',
    nameAr: 'البلكونة',
    progressStart: 0.72,
    progressEnd: 0.85,
    area: '22 م²',
    materials: 'أرضية خشب خارجي · درابزين زجاجي',
    ceilingHeight: '—',
    lighting: 'إضاءة خارجية خافتة',
    note: 'إطلالة مفتوحة مع درابزين زجاجي شفاف',
  },
  {
    id: 'aerial',
    name: 'Aerial View',
    nameAr: 'الرؤية الهندسية الشاملة',
    progressStart: 0.85,
    progressEnd: 1.0,
    area: 'المبنى بالكامل',
    materials: 'كشف الكتلة والنسب',
    ceilingHeight: '—',
    lighting: 'إضاءة غروب شاملة',
    note: 'منظور جوي يكشف التصميم المعماري',
  },
]

export const stages = rooms.map((r) => ({
  id: r.id,
  label: r.nameAr,
  progress: (r.progressStart + r.progressEnd) / 2,
}))
