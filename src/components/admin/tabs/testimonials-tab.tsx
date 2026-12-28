import { TextField } from "../fields";
import { HeadingFields } from "../heading-fields";
import { ListEditor } from "../list-editor";

export function TestimonialsTab() {
  return (
    <>
      <HeadingFields section="testimonials" />
      <TextField name="testimonials.intro" label="Intro text" multiline />
      <ListEditor
        name="testimonials.items"
        label="Testimonials"
        itemName="testimonial"
        titleField="name"
        newItem={{ name: "", role: "", company: "", content: "", rating: 5 }}
      >
        {(i) => (
          <>
            <TextField name={`testimonials.items.${i}.name`} label="Name" />
            <TextField name={`testimonials.items.${i}.role`} label="Role" />
            <TextField
              name={`testimonials.items.${i}.company`}
              label="Company"
            />
            <TextField
              name={`testimonials.items.${i}.content`}
              label="Text"
              multiline
            />
            <TextField
              name={`testimonials.items.${i}.rating`}
              label="Rating (1 to 5)"
              type="number"
            />
          </>
        )}
      </ListEditor>
    </>
  );
}
