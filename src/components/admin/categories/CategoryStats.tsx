import { AdminStat } from "@/components/admin";

type Props = {
  total: number;
  active: number;
  products: number;
};

export default function CategoryStats({
  total,
  active,
  products,
}: Props) {
  const format = (value: number) =>
    value.toLocaleString("id-ID").padStart(2, "0");

  return (
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      <AdminStat label="Total Categories" value={format(total)} />
      <AdminStat label="Active Categories" value={format(active)} />

      <div className="col-span-2 sm:col-span-1">
        <AdminStat label="Total Products" value={format(products)} />
      </div>
    </section>
  );
}