const tables = [
  {
    title: "Usuarios Registrados",
    columns: ["Id", "Nombre", "Documento", "Correo", "Actuali."],
  },
  {
    title: "Empleados",
    columns: ["Rol", "Nombre", "Cargo", "Salario", "EPS", "Ingreso", "Actuali."],
  },
  {
    title: "Vendedores",
    columns: ["Cod", "Nombre", "Dirección", "Teléfono", "Actuali."],
  },
]

function AdminTable({ title, columns }: (typeof tables)[number]) {
  return (
    <section className="space-y-[1rem]">
      <h2 className="rounded-full bg-[#e40d6e] px-[1.5rem] py-[1rem] text-[1.6rem] font-semibold text-white">
        {title}
      </h2>
      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[60rem] border-separate border-spacing-0 text-left text-[1.5rem]">
            <thead className="bg-[#4d1658] text-white">
              <tr>
                {columns.map((column) => (
                  <th
                    key={column}
                    className="px-[1.5rem] py-[1rem] font-semibold first:rounded-l-full last:rounded-r-full"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-[1.5rem] py-[2rem] text-center text-[1.4rem] text-muted-foreground"
                >
                  La vista React aún no está conectada a datos de {title.toLowerCase()}.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export function AdminPage() {
  return (
    <main className="min-h-0 flex-1 space-y-[2rem] overflow-y-auto p-[2rem] md:p-[3rem]">
      <header className="space-y-[1rem]">
        <h1 className="text-[3.6rem] font-semibold tracking-tight text-[#4d1658]">
          Gestión de usuarios
        </h1>
        <p className="max-w-3xl text-[1.5rem] leading-6 text-muted-foreground">
          En esta sección puedes ver los usuarios, administrar productos, consultar ventas y realizar gestión de la empresa.
        </p>
      </header>
      <div className="space-y-[5rem]">
        {tables.map((table) => (
          <AdminTable key={table.title} {...table} />
        ))}
      </div>
    </main>
  )
}
