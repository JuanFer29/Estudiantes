class StudentItem extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    // leemos el id UNA VEZ desde el atributo
    const id = this.getAttribute("data-id");

    this.shadowRoot.innerHTML = `
      <style>
        button {
          padding: 0.2rem 0.4rem;
          font-size: 0.8rem;
          border-radius: 4px;
          border: none;
          cursor: pointer;
          background: #b91c1c;
          color: white;
        }
      </style>
      <button>Eliminar</button>
    `;

    const btn = this.shadowRoot.querySelector("button");

    // usamos ARROW FUNCTION para que "this" siga siendo el custom element
    btn.addEventListener("click", () => {
      console.log("EVENTO student-removed ENVIADO DESDE <student-item>, id =", id);

      this.dispatchEvent(new CustomEvent("student-removed", {
        detail: { id: Number(id) },
        bubbles: true,
        composed: true
      }));
    });
  }
}

customElements.define("student-item", StudentItem);


