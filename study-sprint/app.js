const routine = [
  { day: "SEG", focus: "Java e Spring", detail: "Aula curta e exercício de API REST.", time: "35 min aula · 20 min prática · 5 min registro" },
  { day: "TER", focus: "Angular e TypeScript", detail: "Componentes, formulários e conexão com API.", time: "35 min aula · 20 min prática · 5 min registro" },
  { day: "QUA", focus: "Banco de dados", detail: "Modelagem, SQL e consultas para o projeto.", time: "35 min aula · 20 min prática · 5 min registro" },
  { day: "QUI", focus: "Testes e qualidade", detail: "Testes unitários, validação e revisão de código.", time: "35 min aula · 20 min prática · 5 min registro" },
  { day: "SEX", focus: "Integração do projeto", detail: "Conecte o frontend, a API e o banco.", time: "35 min aula · 20 min prática · 5 min registro" },
  { day: "SÁB", focus: "Games e portfólio", detail: "Implemente uma mecânica pequena em Unity ou Godot.", time: "35 min aula · 20 min prática · 5 min registro" },
  { day: "DOM", focus: "Revisão e bachata", detail: "Revise a semana e pratique uma sequência de dança.", time: "30 min revisão · 25 min bachata · 5 min registro" },
];

const storageKey = "study-sprint-weekly-progress-v1";
const progress = JSON.parse(localStorage.getItem(storageKey) || "{}");
const grid = document.querySelector("#routine-grid");

function renderRoutine() {
  grid.innerHTML = routine.map((item, index) => `
    <article class="day-card ${progress[index] ? "is-done" : ""}">
      <div class="day-top"><span class="day-name">${item.day}</span>
        <input class="day-check" type="checkbox" data-index="${index}" aria-label="Marcar ${item.day} como concluído" ${progress[index] ? "checked" : ""} />
      </div>
      <h3>${item.focus}</h3><p>${item.detail}</p><span class="day-time">${item.time}</span>
    </article>`).join("");

  grid.querySelectorAll(".day-check").forEach((checkbox) => {
    checkbox.addEventListener("change", (event) => {
      progress[event.target.dataset.index] = event.target.checked;
      localStorage.setItem(storageKey, JSON.stringify(progress));
      renderRoutine();
      document.querySelector("#saved-note").textContent = "Progresso atualizado neste navegador.";
    });
  });
}

renderRoutine();
