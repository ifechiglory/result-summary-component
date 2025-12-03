async function loadData() {
    try {
        const response = await fetch('data.json');
        const results = await response.json();
        displayData(results);
    } catch (error) {
        console.log('Error loading data: ', error);
    }
}

loadData();
function displayData(results) {
    const dataContainer = document.getElementById("data");   
    results.forEach(item => {
      const section = document.createElement("section");
      section.classList.add(
        "flex",
        "justify-between",
        "py-3",
        "px-2",
        item.bgcolor,
        "rounded-lg"
      );
      section.innerHTML = `
    <section class='flex gap-3'>
    <img src="${item.icon}" alt="${item.category} icon" class="${item.color}">
    <span class='${item.color}'>${item.category}</span>
    </section>
    <span class='text-right font-semibold'>${item.score}<span class='text-[#c8c7ff] font-semibold'> / 100</span></span>
    `;
      dataContainer.appendChild(section);
    });
}