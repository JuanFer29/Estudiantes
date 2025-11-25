class StudentsList extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._students = [];
  }

  set students(val) {
    console.log("LISTA RECIBE:", val);
    this._students = Array.isArray(val) ? val : [];
    this.render();
  }

  get students() {
    return this._students;
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const rows = this._students.map(s => `
      <tr>
        <td>${s.nombre}</td>
        <td>${s.materia}</td>
        <td>${s.nota}</td>
        <td>${s.asistencia}</td>
        <td><student-item data-id="${s.id}"></student-item></td>
      </tr>
    `).join("");

    this.shadowRoot.innerHTML = `
      <style>
        table {
          width: 100%;
          background: white;
          padding: 10px;
          border-radius: 8px;
          border-collapse: collapse;
        }
        th, td {
          padding: 6px;
          border-bottom: 1px solid #ddd;
        }
      </style>

      <h3>Lista de Estudiantes</h3>

      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Materia</th>
            <th>Nota</th>
            <th>Asistencia</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${rows || `<tr><td colspan="5">Sin estudiantes aún</td></tr>`}
        </tbody>
      </table>
    `;
  }
}

customElements.define("students-list", StudentsList);
