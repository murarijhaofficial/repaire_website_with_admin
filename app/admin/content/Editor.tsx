"use client";

import { useActionState, useState } from "react";
import { fieldsFor, type ContentSection } from "../../../lib/content-fields";
import { publishContent } from "../actions";

export function Editor({ section, revision, initial }: { section: ContentSection; revision: number; initial: Record<string, string> }) {
  const [values, setValues] = useState(initial);
  const [message, action, pending] = useActionState(publishContent.bind(null, section, revision), "");

  return (
    <form className="admin-form" action={action}>
      {fieldsFor(section).map(([key, field]) => {
        const props = {
          id: `content-${key}`,
          name: key,
          value: values[key],
          onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            const value = event.target.value;
            setValues(previous => ({ ...previous, [key]: value }));
          },
          maxLength: field.maxLength,
          required: true,
        };
        return (
          <div className="admin-field" key={key}>
            <label htmlFor={props.id}>{field.label}</label>
            {field.multiline ? <textarea rows={4} {...props} /> : <input {...props} />}
          </div>
        );
      })}
      {message && <p className="admin-alert" role="alert">{message}</p>}
      <button className="btn primary" disabled={pending} type="submit">{pending ? "Publishing…" : "Publish changes"}</button>
    </form>
  );
}
