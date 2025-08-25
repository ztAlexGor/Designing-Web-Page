document.addEventListener("DOMContentLoaded", () => {
  const resultsBody = document.getElementById("resultsBody");
  const groupAverageElem = document.getElementById("groupAverage");
  const reportDate = document.getElementById("reportDate");
  const searchBox = document.getElementById("searchBox");
  const sortSelect = document.getElementById("sortSelect");
  const resultsSection = document.getElementById("results");

  // Insert current date
  reportDate.textContent = new Date().toLocaleDateString();

  function calculateAverages() {
    let total = 0;
    let count = 0;
    resultsBody.querySelectorAll("tr").forEach(row => {
      const cells = row.querySelectorAll("td");
      const grades = Array.from(cells).slice(2, 5).map(td => parseInt(td.textContent));
      const avg = grades.reduce((a,b) => a+b, 0) / grades.length;
      cells[5].textContent = avg.toFixed(1);

      // Mark fails
      grades.forEach((g, i) => {
        if (g < 60) cells[i+2].classList.add("fail");
      });

      total += avg;
      count++;
    });
    groupAverageElem.textContent = `Group Average: ${(total / count).toFixed(1)}`;
  }

  calculateAverages();

  // Search filter
  searchBox.addEventListener("input", () => {
    const term = searchBox.value.toLowerCase();
    resultsBody.querySelectorAll("tr").forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(term) ? "" : "none";
    });
  });

  // Sorting
  sortSelect.addEventListener("change", () => {
    const rows = Array.from(resultsBody.querySelectorAll("tr"));
    const criterion = sortSelect.value;
    rows.sort((a, b) => {
      const aCells = a.querySelectorAll("td");
      const bCells = b.querySelectorAll("td");
      if (criterion === "id") return aCells[0].textContent.localeCompare(bCells[0].textContent);
      if (criterion === "name") return aCells[1].textContent.localeCompare(bCells[1].textContent);
      if (criterion === "average") return parseFloat(aCells[5].textContent) - parseFloat(bCells[5].textContent);
    });
    rows.forEach(r => resultsBody.appendChild(r));
  });
});
