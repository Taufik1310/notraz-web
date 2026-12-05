import { AdminStat } from "@/components/admin";

type Props = {
  total: number;
  active: number;
  inactive: number;
};

function formatCount(value: number) {
  return value.toString().padStart(2, "0");
}

export default function PromotionStats({
  total,
  active,
  inactive,
}: Props) {
  return (
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      <AdminStat
        label="Total Campaigns"
        value={formatCount(total)}
      />

      <AdminStat
        label="Active Campaigns"
        value={formatCount(active)}
      />

      <div className="col-span-2 sm:col-span-1">
        <AdminStat
          label="Inactive Campaigns"
          value={formatCount(inactive)}
        />
      </div>
    </section>
  );
}