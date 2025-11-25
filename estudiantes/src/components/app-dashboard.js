class AppDashboard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });

        this.students = [];

        this.shadowRoot.innerHTML = `
            <h2>Dashboard de Estudiantes</h2>

            <student-form></student-form>
            <students-list></students-list>
            <stats-cards></stats-cards>
        `;
    }

    connectedCallback() {
        const form = this.shadowRoot.querySelector("student-form");
        const list = this.shadowRoot.querySelector("students-list");

        //  Se agrega un estudiante
        form.addEventListener("student-added", (e) => {
            const student = e.detail;

            // Poder eliminarlo
            student.id = Date.now();

            console.log("EVENTO student-added RECIBIDO EN app-dashboard:", student);

            this.students.push(student);
            this.updateChildren();
        });

        //  Eliminar un estudiante
        list.addEventListener("student-removed", (e) => {
            const id = e.detail.id;

            console.log("EVENTO student-removed RECIBIDO EN app-dashboard, id:", id);

            this.students = this.students.filter(s => s.id !== id);
            this.updateChildren();
        });
    }

    //  Actualizar lista y tarjeta
    updateChildren() {
        const list = this.shadowRoot.querySelector("students-list");
        const stats = this.shadowRoot.querySelector("stats-cards");

        if (list) list.students = this.students;
        if (stats) stats.students = this.students;
    }
}

customElements.define("app-dashboard", AppDashboard);


