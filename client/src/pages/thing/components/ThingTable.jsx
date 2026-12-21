import { useTranslation } from "react-i18next";

import Button from "../../../components/ui/Button.jsx";
import Can from "../../../components/guards/Can.jsx";

function ThingTable({ items, onEdit, onDelete }) {
  const { t } = useTranslation();

  if (items.length === 0) {
    return <p className="text-sm text-slate-500">{t("thing.empty")}</p>;
  }

  return (
    <table className="w-full overflow-hidden rounded-lg bg-white text-left text-sm shadow">
      <thead className="bg-slate-100">
        <tr>
          <th className="px-4 py-2">{t("thing.name")}</th>
          <th className="px-4 py-2">{t("thing.published")}</th>
          <th className="px-4 py-2" />
        </tr>
      </thead>
      <tbody>
        {items.map((thing) => (
          <tr key={thing._id} className="border-t border-slate-100">
            <td className="px-4 py-2">{thing.name}</td>
            <td className="px-4 py-2">{thing.isPublished ? "✓" : "–"}</td>
            <td className="flex justify-end gap-2 px-4 py-2">
              <Can permission="thing.update">
                <Button variant="secondary" onClick={() => onEdit(thing)}>{t("common.edit")}</Button>
              </Can>
              <Can permission="thing.delete">
                <Button variant="danger" onClick={() => onDelete(thing)}>{t("common.delete")}</Button>
              </Can>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ThingTable;
