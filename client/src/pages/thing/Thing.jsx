// Example CRUD page. Copy this folder (page + components/) to start a new feature.
import { useState } from "react";
import { useTranslation } from "react-i18next";

import PageHeader from "../../components/shared/PageHeader.jsx";
import ConfirmModal from "../../components/shared/ConfirmModal.jsx";
import PageSkeleton from "../../components/feedback/PageSkeleton.jsx";
import Button from "../../components/ui/Button.jsx";
import Can from "../../components/guards/Can.jsx";

import ThingForm from "./components/ThingForm.jsx";
import ThingTable from "./components/ThingTable.jsx";

import { getAllThings, createThing, updateThing, deleteThing } from "../../api/thing.api.js";
import { useLoadQuery } from "../../hooks/useLoadQuery.js";
import { getApiErrorMessage } from "../../utils/apiError.js";
import { toast } from "../../lib/toast.js";

// Stable empty list while nothing is loaded.
const NO_ITEMS = [];

function Thing() {
  const { t } = useTranslation();

  const [formOpen, setFormOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [toDelete, setToDelete] = useState(null);

  const { data, reload, firstLoading } = useLoadQuery({
    queryKey: ["things"],
    load: async () => (await getAllThings()).data,
    initialData: NO_ITEMS,
    errorMessage: (error) => getApiErrorMessage(error, t("thing.loadFailed")),
  });

  const openForm = (thing = null) => {
    setSelected(thing);
    setFormOpen(true);
  };

  const handleSubmit = async (values) => {
    try {
      if (selected) {
        await updateThing(selected._id, values);
        toast.success(t("thing.updated"));
      } else {
        await createThing(values);
        toast.success(t("thing.created"));
      }

      setFormOpen(false);
      reload();
    } catch (error) {
      toast.error(getApiErrorMessage(error, t("thing.saveFailed")));
    }
  };

  const handleDelete = async () => {
    try {
      await deleteThing(toDelete._id);
      toast.success(t("thing.deleted"));
      setToDelete(null);
      reload();
    } catch (error) {
      toast.error(getApiErrorMessage(error, t("thing.deleteFailed")));
    }
  };

  if (firstLoading) return <PageSkeleton />;

  return (
    <>
      <PageHeader title={t("thing.title")}>
        <Can permission="thing.create">
          <Button onClick={() => openForm()}>{t("common.add")}</Button>
        </Can>
      </PageHeader>

      <ThingTable items={data} onEdit={openForm} onDelete={setToDelete} />

      <ThingForm open={formOpen} thing={selected} onClose={() => setFormOpen(false)} onSubmit={handleSubmit} />

      <ConfirmModal
        open={Boolean(toDelete)}
        title={t("common.delete")}
        message={toDelete?.name}
        confirmLabel={t("common.delete")}
        cancelLabel={t("common.cancel")}
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  );
}

export default Thing;
