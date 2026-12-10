export interface Person {
  id: number;
  name: string;
  email: string;
}

interface DataTableProps {
  people: Person[];
  onEdit: (person: Person) => void;
}

function DataTable({ people, onEdit }: DataTableProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {people.map((person) => (
          <tr key={person.id}>
            <td>{person.name}</td>
            <td>{person.email}</td>
            <td>
              <button onClick={() => onEdit(person)}>Edit</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DataTable;