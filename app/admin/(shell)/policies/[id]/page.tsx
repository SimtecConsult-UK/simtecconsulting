import { notFound } from "next/navigation";
import { getPolicyForEdit } from "../data";
import { PolicyEditor } from "../PolicyEditor";

export default async function PolicyEditorPage(
  props: PageProps<"/admin/policies/[id]">
) {
  const { id } = await props.params;

  // "new" is the one id that is not a row, as in the newsletter.
  if (id === "new") return <PolicyEditor policy={null} />;

  const policy = await getPolicyForEdit(id);
  if (!policy) notFound();

  return <PolicyEditor policy={policy} />;
}
