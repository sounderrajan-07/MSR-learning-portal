const activeItem = document.querySelector('.nav-item.active');
if (activeItem) {
  console.log('Parent:', activeItem.parentElement?.tagName);
  console.log('Next:', activeItem.nextElementSibling?.textContent);
}
