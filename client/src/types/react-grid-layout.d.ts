declare module 'react-grid-layout' {
  import * as React from 'react'

  export interface Layout {
    i: string
    x: number
    y: number
    w: number
    h: number
    minW?: number
    maxW?: number
    minH?: number
    maxH?: number
    moved?: boolean
    static?: boolean
    isDraggable?: boolean
    isResizable?: boolean
    isBounded?: boolean
  }

  export interface ResponsiveLayout {
    [P: string]: Layout[]
  }

  export interface Breakpoint {
    [P: string]: number
  }

  export interface WidthProviderProps {
    measureBeforeMount?: boolean
  }

  export interface GridLayoutProps {
    className?: string
    style?: React.CSSProperties
    width?: number
    autoSize?: boolean
    cols?: number
    draggableCancel?: string
    draggableHandle?: string
    verticalCompact?: boolean
    compactType?: 'vertical' | 'horizontal' | null
    layout?: Layout[]
    margin?: [number, number]
    containerPadding?: [number, number]
    rowHeight?: number
    maxRows?: number
    isDraggable?: boolean
    isResizable?: boolean
    isBounded?: boolean
    useCSSTransforms?: boolean
    transformScale?: number
    preventCollision?: boolean
    isDroppable?: boolean
    resizeHandles?: Array<'s' | 'w' | 'e' | 'n' | 'sw' | 'nw' | 'se' | 'ne'>
    onLayoutChange?: (layout: Layout[]) => void
    onDragStart?: (layout: Layout[], oldItem: Layout, newItem: Layout, placeholder: Layout, e: MouseEvent, element: HTMLElement) => void
    onDrag?: (layout: Layout[], oldItem: Layout, newItem: Layout, placeholder: Layout, e: MouseEvent, element: HTMLElement) => void
    onDragStop?: (layout: Layout[], oldItem: Layout, newItem: Layout, placeholder: Layout, e: MouseEvent, element: HTMLElement) => void
    onResizeStart?: (layout: Layout[], oldItem: Layout, newItem: Layout, placeholder: Layout, e: MouseEvent, element: HTMLElement) => void
    onResize?: (layout: Layout[], oldItem: Layout, newItem: Layout, placeholder: Layout, e: MouseEvent, element: HTMLElement) => void
    onResizeStop?: (layout: Layout[], oldItem: Layout, newItem: Layout, placeholder: Layout, e: MouseEvent, element: HTMLElement) => void
    onDrop?: (layout: Layout[], layoutItem: Layout, _event: Event) => void
    children?: React.ReactNode
  }

  export interface ResponsiveProps extends Omit<GridLayoutProps, 'cols' | 'width'> {
    breakpoints?: Breakpoint
    cols?: Breakpoint
    layouts?: ResponsiveLayout
    onBreakpointChange?: (newBreakpoint: string, newCols: number) => void
    onLayoutChange?: (currentLayout: Layout[], allLayouts: ResponsiveLayout) => void
    onWidthChange?: (containerWidth: number, margin: [number, number], cols: number, containerPadding: [number, number]) => void
  }

  declare class GridLayout extends React.Component<GridLayoutProps> {}
  declare class Responsive extends React.Component<ResponsiveProps> {}

  export function WidthProvider<T extends {}>(component: React.ComponentType<T>): React.ComponentType<T & WidthProviderProps>

  export { GridLayout as default, Responsive }
}