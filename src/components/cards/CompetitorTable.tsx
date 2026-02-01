export default function CompetitorTable({ data }: any) {
  return (
    <table className="w-full text-sm border">
      <thead className="bg-gray-900 text-white">
        <tr>
          <th>URL</th>
          <th>Words</th>
          <th>H2</th>
          <th>H3</th>
        </tr>
      </thead>
      <tbody>
        {data.map((c: any) => (
          <tr key={c.url} className="border text-center">
            <td className="text-left p-2">{c.url}</td>
            <td>{c.wordCount}</td>
            <td>{c.h2.length}</td>
            <td>{c.h3.length}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
