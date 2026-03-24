// Завдання 5: Сортування за спаданням
function reverseSort(arr) {
    arr.sort((a, b) => b - a);
}

// Завдання 7: Випадкове сортування
function randomSort(arr) {
    arr.sort(() => Math.random() - 0.5);
}
