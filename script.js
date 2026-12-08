//kafehörnet skript

//Knappar som filtrerar menyn

console.log("JavaScript fungerar!");

const buttons = document.querySelectorAll(".buttonmenu button");

const menuSections = document.querySelectorAll(".meny");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;
    console.log(category);

    menuSections.forEach((section) => {
      const sectionCategory = section.dataset.category;
      console.log(sectionCategory);
      console.log(category, sectionCategory, category === sectionCategory);

      if (category === "alla" || category === sectionCategory) {
        section.classList.remove("hidden");
      } else {
        section.classList.add("hidden");
        //section.hidden = true;
        console.log(section.hidden);
      }
    });
  });
});

console.log(buttons.length);
console.log(menuSections.length);
