import { TextField } from "../fields";
import { MediaField } from "../media-field";

export function HeroTab() {
  return (
    <>
      <TextField name="hero.highlight" label="Title line 1 (colored)" />
      <TextField name="hero.title" label="Title line 2 (white)" />
      <TextField name="hero.subtitle" label="Subtitle" multiline />
      <MediaField name="hero.video" label="Background video" kind="video" />
    </>
  );
}
