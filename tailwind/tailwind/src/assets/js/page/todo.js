// Add new Todo item
$('.btn-todo-add').on('click', function() {
  
    let item = $('#TodoInput').val(); 
    if (item) {
        $('.todo-list').append(
            '<li class="flex justify-between items-center todo-item">' +
                '<span class="text-gray-800 dark:text-white todo-text">' + item + '</span>' +
                '<div class="todo-action space-x-3">' +
                    '<input  type="checkbox" class=" w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600 cursor-pointer">' +
                    '<i class="fa-solid fa-trash-can cursor-pointer text-red-600"></i>' +
                '</div>' +
            '</li>'
        );
        $('#TodoInput').val(''); 
        $('.todo-error').hide(); 
    } else {

        $('.todo-error').show();
    }
});

// enter button event
let key = document.querySelector("#TodoInput")
key.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        let item = $('#TodoInput').val(); 
        if (item) {
            $('.todo-list').append(
                '<li class="flex justify-between items-center todo-item">' +
                    '<span class="text-gray-800 dark:text-white todo-text">' + item + '</span>' +
                    '<div class="todo-action space-x-3">' +
                        '<input  type="checkbox" class=" w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600 cursor-pointer">' +
                        '<i class="fa-solid fa-trash-can cursor-pointer text-red-600"></i>' +
                    '</div>' +
                '</li>'
            );
            $('#TodoInput').val(''); 
            $('.todo-error').hide(); 
        } else {
    
            $('.todo-error').show();
        }
    }
});

$('.todo-list').on('click', 'input[type="checkbox"]', function(e) {
    const todoItem = e.target.closest('li.todo-item');  
    const todoText = todoItem.querySelector('.todo-text'); 
    todoText.classList.toggle("line-through");  
});
$('.todo-list').on('click', '.fa-trash-can', function(e) {
    const todoItem = e.target.closest('li.todo-item');  
    todoItem.remove();  
});