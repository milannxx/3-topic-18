//1 Порахує і виведе в консоль кількість категорій в ul#categories, тобто елементів li.item. Вийде 'У списку 3 категорії.'.
const categories = document.querySelectorAll("#categories li.item");

console.log(`У списку ${categories.length} категорії.`);

//Для кожного елемента li.item в списку ul#categories, знайде і виведе в консоль текст заголовка елемента (тега h2) і кількість елементів в категорії (всіх вкладених в нього елементів li).    
categories.forEach(category => {
    const title = category.querySelector("h2").textContent;
    const items = category.querySelectorAll("li").length;

    console.log(`Категорія: ${title}`);
    console.log(`Кількість елементів: ${items}`);
});

//2

const ingredients = [
    'Картопля',
    'Гриби',
    'Часник',
    'Помідори',
    'Зелень',
    'Приправи',
];

const list = document.getElementById("ingredients");

const items = ingredients.map(ingredient => {
    const li = document.createElement("li");
    li.textContent = ingredient;

    return li;
});

list.append(...items);

//3

const images = [
    {
        url:
            'https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        alt: 'White and Black Long Fur Cat',
    },
    {
        url:
            'https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        alt: 'Orange and White Koi Fish Near Yellow Koi Fish',
    },
    {
        url:
            'https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        alt: 'Group of Horses Running',
    },
];

const gallery = document.getElementById("gallery");

const markup = images.map(image => {
    return `
        <li class="gallery_item">
            <img src="${image.url}" alt="${image.alt}">
        </li>
    `;
}).join("");

gallery.insertAdjacentHTML("beforeend", markup);

//4

let counterValue = 0;

const value = document.getElementById("value");
const decrementBtn = document.querySelector('[data-action="decrement"]');
const incrementBtn = document.querySelector('[data-action="increment"]');

function increment() {
    counterValue += 1;
    value.textContent = counterValue;
}

function decrement() {
    counterValue -= 1;
    value.textContent = counterValue;
}

incrementBtn.addEventListener("click", increment);
decrementBtn.addEventListener("click", decrement);