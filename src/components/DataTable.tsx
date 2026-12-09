interface Person {
  id: number;
  name: string;
  email: string;
}

interface DataTableProps {
  people: Person[];
}

function DataTable({ people }: DataTableProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody>
        {people.map((person) => (
          <tr key={person.id}>
            <td>{person.name}</td>
            <td>{person.email}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DataTable;