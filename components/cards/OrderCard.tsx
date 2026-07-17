type Props = {
  tailorName: string;
  status: string;
};

export default function OrderCard({
  tailorName,
  status,
}: Props) {
  return (
    <div
      className="
      p-5
      rounded-xl
      border
      dark:border-zinc-800
    "
    >
      <h3
        className="
        text-xl
        font-semibold
      "
      >
        {tailorName}
      </h3>

      <p>
        Status:
        {status}
      </p>
    </div>
  );
}