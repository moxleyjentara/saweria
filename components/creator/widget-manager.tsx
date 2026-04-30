"use client"

import * as React from "react"
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core"
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"

import { LinksWidget } from "@/components/creator/links-widget"

export interface WidgetData {
  id: string
  type: "links"
  title?: string
  description?: string
  data: any
}

function SortableItem({ id, children, disabled }: { id: string; children: React.ReactNode; disabled?: boolean }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id, disabled })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="touch-none">
      {children}
    </div>
  )
}

export interface WidgetManagerRef {
  addNewWidget: () => void
}

export const WidgetManager = React.forwardRef<
  WidgetManagerRef,
  { initialWidgets: WidgetData[] }
>(({ initialWidgets }, ref) => {
  const [widgets, setWidgets] = React.useState<WidgetData[]>(initialWidgets)
  const [editingWidgetId, setEditingWidgetId] = React.useState<string | null>(null)
  const [copiedWidget, setCopiedWidget] = React.useState<Partial<WidgetData> | null>(null)

  React.useImperativeHandle(ref, () => ({
    addNewWidget: () => {
      addWidgetAt(widgets.length)
    }
  }), [widgets.length])

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event

    if (over && active.id !== over.id) {
      setWidgets((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id)
        const newIndex = items.findIndex((i) => i.id === over.id)
        return arrayMove(items, oldIndex, newIndex)
      })
    }
  }

  const addWidgetAt = (index: number) => {
    const newWidget: WidgetData = {
      id: `w-${Date.now()}`,
      type: "links",
      title: "New Featured Links",
      description: "Customize this widget",
      data: [
        { title: "Example Link", url: "https://example.com" },
      ],
    }
    const newWidgets = [...widgets]
    newWidgets.splice(index, 0, newWidget)
    setWidgets(newWidgets)
    setEditingWidgetId(newWidget.id)
  }

  const copyWidget = (widget: WidgetData) => {
    const { id, ...dataToCopy } = widget
    setCopiedWidget(dataToCopy)
  }

  const pasteWidgetAt = (index: number) => {
    if (!copiedWidget) return
    const newWidget: WidgetData = {
      ...copiedWidget,
      id: `w-${Date.now()}`,
    } as WidgetData
    const newWidgets = [...widgets]
    newWidgets.splice(index, 0, newWidget)
    setWidgets(newWidgets)
  }

  const updateWidget = (id: string, newData: Partial<WidgetData>) => {
    setWidgets(widgets.map(w => w.id === id ? { ...w, ...newData } : w))
  }

  const removeWidget = (id: string) => {
    setWidgets(widgets.filter(w => w.id !== id))
  }

  const renderWidget = (widget: WidgetData) => {
    const widgetIndex = widgets.findIndex(w => w.id === widget.id)
    switch (widget.type) {
      case "links":
        return (
          <LinksWidget 
            title={widget.title} 
            description={widget.description} 
            links={widget.data}
            onUpdate={(data) => updateWidget(widget.id, data)}
            onRemove={() => removeWidget(widget.id)}
            onEditingChange={(isEditing) => setEditingWidgetId(isEditing ? widget.id : null)}
            onAddAbove={() => addWidgetAt(widgetIndex)}
            onAddBelow={() => addWidgetAt(widgetIndex + 1)}
            onCopy={() => copyWidget(widget)}
            onPasteAbove={copiedWidget ? () => pasteWidgetAt(widgetIndex) : undefined}
            onPasteBelow={copiedWidget ? () => pasteWidgetAt(widgetIndex + 1) : undefined}
          />
        )
      default:
        return null
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={widgets.map(w => w.id)}
        strategy={verticalListSortingStrategy}
      >
        {widgets.map((widget) => (
          <SortableItem key={widget.id} id={widget.id} disabled={editingWidgetId === widget.id}>
            {renderWidget(widget)}
          </SortableItem>
        ))}
      </SortableContext>
    </DndContext>
  )
})
