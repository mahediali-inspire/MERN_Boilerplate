// Create/edit dialog. The parent passes `key` state through `thing`; the form resets whenever it reopens.
import { useState } from "react";
import { useTranslation } from "react-i18next";

import Button from "../../../components/ui/Button.jsx";
import Input from "../../../components/ui/Input.jsx";

function ThingFormBody({ thing, onClose, onSubmit }) {
  const { t } = useTranslation();
  const [name, setName] = useState(thing?.name ?? "");
  const [isPublished, setIsPublished] = useState(thing?.isPublished ?? false);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({ name, isPublished });
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 rounded-lg bg-white p-6 shadow-xl">
      <Input id="name" label={t("thing.name")} value={name} onChange={(e) => setName(e.target.value)} />
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} />
        {t("thing.published")}
      </label>
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>{t("common.cancel")}</Button>
        <Button type="submit">{t("common.save")}</Button>
      </div>
    </form>
  );
}

function ThingForm({ open, ...props }) {
  if (!open) return null;

  // Mounting a fresh body each time it opens resets the fields without an effect.
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <ThingFormBody {...props} />
    </div>
  );
}

export default ThingForm;
