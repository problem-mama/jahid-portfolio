import { TextField } from "../fields";
import { HeadingFields } from "../heading-fields";

export function ContactTab() {
  return (
    <>
      <HeadingFields section="contact" />
      <TextField name="contact.intro" label="Intro text" multiline />
      <TextField
        name="contact.email"
        label="Email shown on the site"
        type="email"
        hint="Contact form messages still go to the SMTP_TO address on the server."
      />
      <TextField
        name="contact.phone"
        label="Phone / WhatsApp"
        type="tel"
        hint="Include the country code. The WhatsApp link uses this number."
      />
      <TextField name="contact.instagram" label="Instagram link" type="url" />
      <TextField name="contact.x" label="X link" type="url" />
      <TextField name="contact.linkedin" label="LinkedIn link" type="url" />
    </>
  );
}
