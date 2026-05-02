export interface SlotSpec {
  x: number;
  y: number;
  w: number;
  h: number;
  borderRadius: number;
}

export interface LayoutSpec {
  id: string;
  name: string;
  width: number;
  height: number;
  slots: SlotSpec[];
  borderRadius: number;
  gap?: number;
  isCircle?: boolean;
}

export const LAYOUTS: LayoutSpec[] = [
  {
    id: 'single',
    name: 'Classic Single',
    width: 420,
    height: 340,
    borderRadius: 24,
    slots: [ { x: 0, y: 0, w: 420, h: 340, borderRadius: 24 } ]
  },
  {
    id: 'single-strip',
    name: 'Single + Strip',
    width: 398,
    height: 340,
    borderRadius: 12,
    slots: [
      { x: 0, y: 0, w: 300, h: 340, borderRadius: 24 },
      { x: 308, y: 27, w: 90, h: 90, borderRadius: 12 },
      { x: 308, y: 125, w: 90, h: 90, borderRadius: 12 },
      { x: 308, y: 223, w: 90, h: 90, borderRadius: 12 }
    ]
  },
  {
    id: 'double-row',
    name: 'Double Row',
    width: 420,
    height: 322,
    borderRadius: 18,
    slots: [
      { x: 0, y: 0, w: 420, h: 155, borderRadius: 18 },
      { x: 0, y: 167, w: 420, h: 155, borderRadius: 18 }
    ]
  },
  {
    id: 'triple-strip',
    name: 'Triple Strip',
    width: 360,
    height: 380,
    borderRadius: 14,
    slots: [
      { x: 0, y: 0, w: 360, h: 120, borderRadius: 14 },
      { x: 0, y: 130, w: 360, h: 120, borderRadius: 14 },
      { x: 0, y: 260, w: 360, h: 120, borderRadius: 14 }
    ]
  },
  {
    id: 'square-grid',
    name: '2x2 Square',
    width: 400,
    height: 380,
    borderRadius: 18,
    slots: [
      { x: 0, y: 0, w: 195, h: 185, borderRadius: 18 },
      { x: 205, y: 0, w: 195, h: 185, borderRadius: 18 },
      { x: 0, y: 195, w: 195, h: 185, borderRadius: 18 },
      { x: 205, y: 195, w: 195, h: 185, borderRadius: 18 }
    ]
  },
  {
    id: 'circle-grid',
    name: '2x2 Circle',
    width: 372,
    height: 372,
    borderRadius: 90,
    isCircle: true,
    slots: [
      { x: 0, y: 0, w: 180, h: 180, borderRadius: 90 },
      { x: 192, y: 0, w: 180, h: 180, borderRadius: 90 },
      { x: 0, y: 192, w: 180, h: 180, borderRadius: 90 },
      { x: 192, y: 192, w: 180, h: 180, borderRadius: 90 }
    ]
  }
];

export const getLayoutSpec = (id: string) => LAYOUTS.find(l => l.id === id) || LAYOUTS[0];
