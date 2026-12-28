import { TextField } from "../fields";
import { HeadingFields } from "../heading-fields";
import { ListEditor } from "../list-editor";
import { MediaField } from "../media-field";

export function PortfolioTab() {
  return (
    <>
      <HeadingFields section="portfolio" />
      <ListEditor
        name="portfolio.categories"
        label="Categories"
        itemName="category"
        titleField="name"
        newItem={{ name: "", videos: [] }}
      >
        {(c) => (
          <>
            <TextField
              name={`portfolio.categories.${c}.name`}
              label="Category name"
            />
            <ListEditor
              name={`portfolio.categories.${c}.videos`}
              label="Videos"
              itemName="video"
              titleField="title"
              newItem={{ title: "", src: "" }}
            >
              {(v) => (
                <>
                  <TextField
                    name={`portfolio.categories.${c}.videos.${v}.title`}
                    label="Title"
                    hint="Only for finding it here. Visitors do not see it."
                  />
                  <MediaField
                    name={`portfolio.categories.${c}.videos.${v}.src`}
                    label="Video"
                    kind="video"
                  />
                </>
              )}
            </ListEditor>
          </>
        )}
      </ListEditor>
    </>
  );
}
