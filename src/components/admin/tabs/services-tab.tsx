import { useFormContext } from "react-hook-form";
import { serviceIcons } from "@/components/home/service-section/service-icons";
import { Label } from "@/components/ui/label";
import { SERVICE_ICONS, type SiteContent } from "@/lib/content/schema";
import { cn } from "@/lib/utils";
import { TextField } from "../fields";
import { HeadingFields } from "../heading-fields";
import { ListEditor } from "../list-editor";

function IconPicker({ index }: { index: number }) {
  const { setValue, watch } = useFormContext<SiteContent>();
  const name = `services.items.${index}.icon` as const;
  const selected = watch(name);

  return (
    <div className="space-y-2">
      <Label>Icon</Label>
      <div className="flex flex-wrap gap-2">
        {SERVICE_ICONS.map((icon) => {
          const Icon = serviceIcons[icon];
          return (
            <button
              key={icon}
              type="button"
              aria-label={icon}
              aria-pressed={icon === selected}
              onClick={() => setValue(name, icon, { shouldDirty: true })}
              className={cn(
                "rounded-lg border border-brand-secondary/20 p-2 text-brand-secondary",
                icon === selected && "bg-brand-secondary text-white"
              )}
            >
              <Icon className="size-5" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ServicesTab() {
  return (
    <>
      <HeadingFields section="services" />
      <ListEditor
        name="services.items"
        label="Services"
        itemName="service"
        titleField="title"
        newItem={{ icon: "sparkles", title: "", description: "" }}
      >
        {(i) => (
          <>
            <IconPicker index={i} />
            <TextField name={`services.items.${i}.title`} label="Title" />
            <TextField
              name={`services.items.${i}.description`}
              label="Description"
              multiline
            />
          </>
        )}
      </ListEditor>
    </>
  );
}
