import { TextField } from "../fields";
import { HeadingFields } from "../heading-fields";
import { ListEditor } from "../list-editor";
import { MediaField } from "../media-field";

export function AboutTab() {
  return (
    <>
      <HeadingFields section="about" />
      <TextField name="about.bio" label="Bio" multiline />
      <MediaField name="about.photo" label="Photo" kind="image" />
      <ListEditor
        name="about.stats"
        label="Stats"
        itemName="stat"
        titleField="title"
        newItem={{ title: "", count: "" }}
      >
        {(i) => (
          <>
            <TextField name={`about.stats.${i}.count`} label="Number" />
            <TextField name={`about.stats.${i}.title`} label="Label" />
          </>
        )}
      </ListEditor>
    </>
  );
}
