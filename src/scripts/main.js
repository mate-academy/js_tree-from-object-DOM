'use strict';

const food = {
  Drink: {
    Wine: {},
    Schnaps: {},
  },

  Fruit: {
    Red: {
      Cherry: {},
      Strawberry: {},
    },
    Yellow: {
      Banana: {},
      Pineapple: {},
    },
  },
};

const tree = document.querySelector('#tree');

function createTree(element, data) {
  // WRITE YOUR CODE HERE
  const ul = document.createElement('ul');

  for (const item of Object.keys(data)) {
    const li = document.createElement('li');

    li.textContent = item;
    ul.append(li);

    const innerItem = data[item];

    if (Object.keys(innerItem).length > 0) {
      createTree(li, innerItem);
    }
  }
  element.append(ul);
}

createTree(tree, food);
