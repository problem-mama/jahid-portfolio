"use client";

import { useState } from "react";
import {
  get,
  useFieldArray,
  useFormContext,
  type FieldArray,
  type FieldArrayPath,
} from "react-hook-form";
import { ArrowDown, ArrowUp, ChevronDown, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SiteContent } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

const newId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

type ListEditorProps<TName extends FieldArrayPath<SiteContent>> = {
  name: TName;
  label: string;
  /** Singular name used on buttons, such as "video". */
  itemName: string;
  /** Field shown as the title of a collapsed item. */
  titleField: string;
  newItem: Omit<FieldArray<SiteContent, TName>, "id">;
  children: (index: number) => React.ReactNode;
};

export function ListEditor<TName extends FieldArrayPath<SiteContent>>({
  name,
  label,
  itemName,
  titleField,
  newItem,
  children,
}: ListEditorProps<TName>) {
  const { control, watch, formState } = useFormContext<SiteContent>();
  // Our items have their own `id`, so the hook's key needs another name.
  const { fields, append, remove, move } = useFieldArray({
    control,
    name,
    keyName: "_key",
  });
  const [openKeys, setOpenKeys] = useState<string[]>([]);
  const items = watch(name) as unknown as Record<string, unknown>[];
  const errors = get(formState.errors, name) as unknown[] | undefined;

  const add = () => {
    const id = newId();
    append({ ...newItem, id } as FieldArray<SiteContent, TName>);
    setOpenKeys((prev) => [...prev, id]);
  };

  return (
    <div className="space-y-3">
      <h3 className="font-semibold">
        {label} <span className="text-white/50">({fields.length})</span>
      </h3>

      {fields.map((field, index) => {
        const id = String(items?.[index]?.id ?? field._key);
        const title =
          String(items?.[index]?.[titleField] ?? "") || `New ${itemName}`;
        const isOpen = openKeys.includes(id) || !!errors?.[index];

        return (
          <div
            key={field._key}
            className="rounded-lg border border-brand-secondary/20"
          >
            <div className="flex items-center gap-1 p-2">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() =>
                  setOpenKeys((prev) =>
                    prev.includes(id)
                      ? prev.filter((key) => key !== id)
                      : [...prev, id]
                  )
                }
                className="flex min-w-0 flex-1 items-center gap-2 rounded px-2 py-1.5 text-left hover:bg-brand-secondary/10"
              >
                <ChevronDown
                  className={cn(
                    "size-4 shrink-0 transition-transform",
                    !isOpen && "-rotate-90"
                  )}
                />
                <span className="truncate">{title}</span>
              </button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={index === 0}
                onClick={() => move(index, index - 1)}
                aria-label={`Move ${title} up`}
              >
                <ArrowUp />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={index === fields.length - 1}
                onClick={() => move(index, index + 1)}
                aria-label={`Move ${title} down`}
              >
                <ArrowDown />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => remove(index)}
                aria-label={`Delete ${title}`}
                className="text-red-400"
              >
                <Trash2 />
              </Button>
            </div>
            {/* Hidden, not unmounted, so a running upload is not lost. */}
            <div
              className={cn(
                "space-y-4 border-t border-brand-secondary/20 p-4",
                !isOpen && "hidden"
              )}
            >
              {children(index)}
            </div>
          </div>
        );
      })}

      <Button
        type="button"
        variant="outline"
        onClick={add}
        className="border-brand-secondary bg-transparent text-brand-secondary"
      >
        <Plus /> Add {itemName}
      </Button>
    </div>
  );
}
