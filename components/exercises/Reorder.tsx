"use client";

import { useEffect, useState } from "react";
import {
  DndContext,
  type DragEndEvent,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { ReorderExercise } from "@/lib/curriculum/types";

interface Props {
  exercise: ReorderExercise;
  disabled: boolean;
  onChange: (items: string[]) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

function Item({ id, disabled }: { id: string; disabled: boolean }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled,
  });
  return (
    <li
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      {...attributes}
      {...listeners}
      className={`p-3 rounded-lg border border-slate-700 bg-slate-900 font-mono text-sm touch-none select-none ${
        isDragging ? "opacity-50" : ""
      }`}
    >
      {id}
    </li>
  );
}

export function Reorder({ exercise, disabled, onChange }: Props) {
  const [order, setOrder] = useState<string[]>(() => shuffle(exercise.items));
  useEffect(() => {
    onChange(order);
  }, [order, onChange]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
  );

  const onDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    setOrder((old) => {
      const oldIndex = old.indexOf(active.id as string);
      const newIndex = old.indexOf(over.id as string);
      return arrayMove(old, oldIndex, newIndex);
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-lg">{exercise.prompt}</p>
      <DndContext sensors={sensors} onDragEnd={onDragEnd}>
        <SortableContext items={order} strategy={verticalListSortingStrategy}>
          <ul className="space-y-2">
            {order.map((item) => (
              <Item key={item} id={item} disabled={disabled} />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
    </div>
  );
}
