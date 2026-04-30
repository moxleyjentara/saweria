"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Item, ItemGroup, ItemContent, ItemTitle, ItemDescription, ItemMedia, ItemActions } from "@/components/ui/item"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { Link2, ExternalLink, Plus, Trash2, Pencil, X, ArrowUp, ArrowDown, Copy, ClipboardPaste } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { useState, useEffect } from "react"

// DND Kit Imports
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

interface LinkItem {
  title: string
  description?: string
  url: string
  icon?: React.ReactNode
}

interface LinksWidgetProps {
  title?: string
  description?: string
  links: LinkItem[]
  onUpdate?: (data: { title?: string; description?: string; data?: LinkItem[] }) => void
  onRemove?: () => void
  onEditingChange?: (isEditing: boolean) => void
  onAddAbove?: () => void
  onAddBelow?: () => void
  onCopy?: () => void
  onPasteAbove?: () => void
  onPasteBelow?: () => void
}

// Invisible Sortable Link Item with ContextMenu
function SortableLinkItem({ 
  id, 
  link, 
  onUpdate, 
  onRemove 
}: { 
  id: string, 
  link: LinkItem, 
  onUpdate: (field: keyof LinkItem, value: string) => void,
  onRemove: () => void
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 20 : 1,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <ContextMenu>
        <ContextMenuTrigger>
          <Item variant="outline" className="p-4 flex-col items-stretch bg-muted/30">
            <ItemContent className="space-y-4 w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Label</Label>
                  <Input 
                    value={link.title} 
                    onChange={(e) => onUpdate("title", e.target.value)} 
                    placeholder="Link Title"
                  />
                </div>
                <div className="space-y-2">
                  <Label>URL</Label>
                  <Input 
                    value={link.url} 
                    onChange={(e) => onUpdate("url", e.target.value)} 
                    placeholder="https://"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Item Description</Label>
                <Input 
                  value={link.description || ""} 
                  onChange={(e) => onUpdate("description", e.target.value)} 
                  placeholder="Short description..."
                />
              </div>
            </ItemContent>
          </Item>
        </ContextMenuTrigger>
        <ContextMenuContent className="w-48">
          <ContextMenuItem 
            onClick={onRemove}
            className="text-destructive focus:text-destructive"
          >
            <Trash2 className="h-4 w-4" /> Remove Link
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  )
}

export function LinksWidget({ 
  title = "Featured Links", 
  description, 
  links, 
  onUpdate, 
  onRemove, 
  onEditingChange,
  onAddAbove,
  onAddBelow,
  onCopy,
  onPasteAbove,
  onPasteBelow
}: LinksWidgetProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(title)
  const [editDescription, setEditDescription] = useState(description || "")
  const [editLinks, setEditLinks] = useState<LinkItem[]>(links)

  // Sync isEditing state with parent
  useEffect(() => {
    onEditingChange?.(isEditing)
  }, [isEditing, onEditingChange])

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

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (over && active.id !== over.id) {
      setEditLinks((items) => {
        const oldIndex = items.findIndex((_, index) => `link-${index}` === active.id)
        const newIndex = items.findIndex((_, index) => `link-${index}` === over.id)
        return arrayMove(items, oldIndex, newIndex)
      })
    }
  }

  const handleSave = () => {
    onUpdate?.({
      title: editTitle,
      description: editDescription,
      data: editLinks,
    })
    setIsEditing(false)
  }

  const addLink = () => {
    setEditLinks([...editLinks, { title: "New Link", url: "https://", description: "" }])
  }

  const removeLink = (index: number) => {
    setEditLinks(editLinks.filter((_, i) => i !== index))
  }

  const updateLink = (index: number, field: keyof LinkItem, value: string) => {
    const newLinks = [...editLinks]
    newLinks[index] = { ...newLinks[index], [field]: value }
    setEditLinks(newLinks)
  }

  const cancelEdit = () => {
    setEditTitle(title)
    setEditDescription(description || "")
    setEditLinks(links)
    setIsEditing(false)
  }

  return (
    <ContextMenu>
      <ContextMenuTrigger asChild disabled={isEditing}>
        <Card className="group relative overflow-hidden">
          {isEditing ? (
            <>
              <CardHeader>
                <CardTitle className="text-base font-bold">{editTitle || "Featured Links"}</CardTitle>
                {editDescription && <CardDescription>{editDescription}</CardDescription>}
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4 p-4 border rounded-lg bg-muted/10">
                  <div className="space-y-2">
                    <Label htmlFor="edit-title">Widget Title</Label>
                    <Input 
                      id="edit-title"
                      value={editTitle} 
                      onChange={(e) => setEditTitle(e.target.value)} 
                      placeholder="Widget Title"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-desc">Widget Description</Label>
                    <Input 
                      id="edit-desc"
                      value={editDescription} 
                      onChange={(e) => setEditDescription(e.target.value)} 
                      placeholder="Widget Description"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-sm font-semibold">Links Configuration</Label>
                  <DndContext 
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                  >
                    <SortableContext 
                      items={editLinks.map((_, i) => `link-${i}`)}
                      strategy={verticalListSortingStrategy}
                    >
                      <div className="space-y-4">
                        {editLinks.map((link, index) => (
                          <SortableLinkItem 
                            key={`link-${index}`}
                            id={`link-${index}`}
                            link={link}
                            onUpdate={(field, value) => updateLink(index, field, value)}
                            onRemove={() => removeLink(index)}
                          />
                        ))}
                      </div>
                    </SortableContext>
                  </DndContext>
                </div>
                <Button variant="outline" className="w-full" onClick={addLink}>
                  <Plus className="h-4 w-4" /> Add Link
                </Button>
              </CardContent>
              <CardFooter className="pt-4 border-t">
                <Button className="w-full font-bold" onClick={handleSave}>
                  Save Changes
                </Button>
              </CardFooter>
            </>
          ) : (
            <>
              <CardHeader>
                <CardTitle className="text-base font-bold">{title}</CardTitle>
                {description && <CardDescription>{description}</CardDescription>}
              </CardHeader>
              <CardContent>
                <ItemGroup>
                  {links.map((link, index) => (
                    <Item key={index} variant="outline" asChild>
                      <a href={link.url} target="_blank" rel="noreferrer">
                        <ItemMedia variant="icon">
                          {link.icon || <Link2 className="h-4 w-4" />}
                        </ItemMedia>
                        <ItemContent>
                          <ItemTitle>{link.title}</ItemTitle>
                          {link.description && <ItemDescription>{link.description}</ItemDescription>}
                        </ItemContent>
                        <ItemActions>
                          <ExternalLink className="h-4 w-4 text-muted-foreground" />
                        </ItemActions>
                      </a>
                    </Item>
                  ))}
                </ItemGroup>
              </CardContent>
            </>
          )}
        </Card>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-56">
        {!isEditing ? (
          <>
            <ContextMenuItem onClick={() => setIsEditing(true)}>
              <Pencil className="h-4 w-4" /> Edit Widget
            </ContextMenuItem>
            <ContextMenuItem onClick={onCopy}>
              <Copy className="h-4 w-4" /> Copy Widget
            </ContextMenuItem>
          </>
        ) : (
          <ContextMenuItem onClick={cancelEdit}>
            <X className="h-4 w-4" /> Cancel Editing
          </ContextMenuItem>
        )}
        
        <ContextMenuSeparator />

        <ContextMenuItem onClick={onAddAbove}>
          <ArrowUp className="h-4 w-4" /> Add Widget Above
        </ContextMenuItem>
        <ContextMenuItem onClick={onAddBelow}>
          <ArrowDown className="h-4 w-4" /> Add Widget Below
        </ContextMenuItem>

        {onPasteAbove && (
          <>
            <ContextMenuSeparator />
            <ContextMenuItem onClick={onPasteAbove}>
              <ClipboardPaste className="h-4 w-4" /> Paste Widget Above
            </ContextMenuItem>
            <ContextMenuItem onClick={onPasteBelow}>
              <ClipboardPaste className="h-4 w-4" /> Paste Widget Below
            </ContextMenuItem>
          </>
        )}

        <ContextMenuSeparator />

        <ContextMenuItem 
          onClick={onRemove}
          className="text-destructive focus:text-destructive"
        >
          <Trash2 className="h-4 w-4" /> Delete Widget
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
