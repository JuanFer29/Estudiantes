class StatsCards extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._students = [];
  }

  set students(value) {
    this._students = Array.isArray(value) ? value : [];
    this.render();
  }

  get students() {
    return this._students;
  }

  connectedCallback() {
    this.render();
  }

  calcularEstadisticas() {
    const total = this._students.length;
    if (total === 0) {
      return { total: 0, promedio: 0, aprobados: 0 };
    }

    let suma = 0;
    this._students.forEach(s => {
      suma += (s.nota || 0);
    });

    const promedio = suma / total;
    const aprobados = this._students.filter(s => s.nota >= 14).length;

    return { total, promedio, aprobados };
  }

  render() {
    const { total, promedio, aprobados } = this.calcularEstadisticas();

    this.shadowRoot.innerHTML = `
      <style>
        .cards {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.5rem;
        }
        .card {
          background: #fff;
          padding: 0.8rem;
          border-radius: 8px;
          box-shadow: 0 1px 4px rgba(0,0,0,0.1);
        }
        .label {
          font-size: 0.8rem;
          color: #6b7280;
        }
        .value {
          font-size: 1.2rem;
          font-weight: bold;
        }
      </style>

      <div class="cards">
        <div class="card">
          <div class="label">Total estudiantes</div>
          <div class="value">${total}</div>
        </div>
        <div class="card">
          <div class="label">Promedio notas</div>
          <div class="value">${promedio.toFixed(1)}</div>
        </div>
        <div class="card">
          <div class="label">Aprobados (≥14)</div>
          <div class="value">${aprobados}</div>
        </div>
      </div>
    `;
  }
}

customElements.define("stats-cards", StatsCards);
