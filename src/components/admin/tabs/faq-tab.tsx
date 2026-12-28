import { TextField } from "../fields";
import { HeadingFields } from "../heading-fields";
import { ListEditor } from "../list-editor";

export function FaqTab() {
  return (
    <>
      <HeadingFields section="faq" />
      <TextField name="faq.intro" label="Intro text" multiline />
      <ListEditor
        name="faq.items"
        label="Questions"
        itemName="question"
        titleField="question"
        newItem={{ question: "", answer: "" }}
      >
        {(i) => (
          <>
            <TextField name={`faq.items.${i}.question`} label="Question" />
            <TextField
              name={`faq.items.${i}.answer`}
              label="Answer"
              multiline
            />
          </>
        )}
      </ListEditor>
    </>
  );
}
