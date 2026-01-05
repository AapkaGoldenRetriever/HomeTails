
class Pet {
  constructor(name, age, city, image, desc) {
    this.name = name;
    this.age = age;
    this.city = city;
    this.image = image;
    this.desc = desc;
  }
  renderCard() {
    return `
      <div class="pet-card bg-white rounded-2xl shadow hover:shadow-lg transition">
        <img src="${this.image}" alt="${this.name}" class="w-full h-64 object-cover rounded-t-2xl" />
        <div class="p-4">
          <h3 class="text-xl font-semibold text-brandBrownDark">${this.name}</h3>
          <p class="text-sm text-brandBrown">Age: ${this.age} • City: ${this.city}</p>
          <p class="text-brandBrown text-sm mt-2">${this.desc}</p>
        </div>
      </div>
    `;
  }
}
const pets = [
  new Pet("Milo", "4 years", "Mumbai", "dog1.png", "Friendly Indie dog."),
  new Pet("Bella", "2 years", "Kolkata", "cat4.jpg", "Loves naps and calm spaces.")
];
document.getElementById('petsGrid').innerHTML = pets.map(p => p.renderCard()).join('');