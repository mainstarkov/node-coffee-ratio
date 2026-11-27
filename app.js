const form = document.querySelector("form");
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = new FormData(form);
    const output = form.querySelector("output");
    const water = Number(values.get("coffee")) * Number(values.get("ratio"));
    output.textContent = `${new Intl.NumberFormat("ru", { maximumFractionDigits: 1 }).format(water)} г воды`;
});
