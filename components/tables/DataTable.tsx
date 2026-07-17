type Props = {
  headers: string[];
  data: Record<
    string,
    unknown
  >[];
};

export default function DataTable({
  headers,
  data,
}: Props) {
  return (
    <div className="overflow-x-auto">

      <table className="w-full">

        <thead>

          <tr>

            {headers.map(
              (header) => (
                <th
                  key={header}
                  className="
                  border
                  p-3
                  text-left
                "
                >
                  {header}
                </th>
              )
            )}

          </tr>

        </thead>

        <tbody>

          {data.map(
            (row, index) => (
              <tr
                key={index}
              >
                {Object.values(
                  row
                ).map(
                  (
                    value,
                    i
                  ) => (
                    <td
                      key={i}
                      className="
                      border
                      p-3
                    "
                    >
                      {
                        String(
                          value
                        )
                      }
                    </td>
                  )
                )}
              </tr>
            )
          )}

        </tbody>

      </table>

    </div>
  );
}