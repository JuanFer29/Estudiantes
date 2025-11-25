class StudentForm extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
      <style>
        form {
          background: white;
          padding: 1rem;
          border-radius: 8px;
          box-shadow: 0 1px 4px rgba(0,0,0,0.1);
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0.5rem;
          align-items: end;
          font-size: 0.9rem;
        }
        label {
          font-size: 0.8rem;
          display: block;
          margin-bottom: 0.2rem;
        }
        input, select {
          width: 100%;
          padding: 0.3rem;
        }
        button {
          padding: 0.4rem 0.6rem;
          cursor: pointer;
          border-radius: 4px;
          border: none;
          background: #1f2937;
          color: white;
        }
        @media (max-width: 800px) {
          form {
            grid-template-columns: 1fr 1fr;
          }
        }
      </style>

      <form id="form-estudiante">
        <div>
          <label>Nombre</label>
          <input name="nombre" required />
        </div>
        <div>
          <label>Materia</label>
          <input name="materia" required />
        </div>
        <div>
          <label>Nota (0-20)</label>
          <input name="nota" type="number" min="0" max="20" required />
        </div>
        <div>
          <label>Asistencia</label>
          <select name="asistencia">
            <option value="presente">Presente</option>
            <option value="ausente">Ausente</option>
          </select>
        </div>
        <button type="submit">Agregar</button>
      </form>
    `;

    const form = this.shadowRoot.querySelector("#form-estudiante");
    form.addEventListener("submit", (e) => this.handleSubmit(e));
  }

  handleSubmit(event) {
    event.preventDefault();
    const form = event.target;

    const nombre = form.nombre.value.trim();
    const materia = form.materia.value.trim();
    const nota = Number(form.nota.value);
    const asistencia = form.asistencia.value;

    if (!nombre || !materia || isNaN(nota)) {
      alert("Por favor llena bien los datos.");
      return;
    }

    const student = { nombre, materia, nota, asistencia };

    console.log("EVENTO student-added ENVIADO DESDE <student-form>:", student);

    this.dispatchEvent(new CustomEvent("student-added", {
      detail: student,
      bubbles: true,
      composed: true
    }));

    form.reset();
  }
}

customElements.define("student-form", StudentForm);


