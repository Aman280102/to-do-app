const storedTasks = JSON.parse(localStorage.getItem('tasks'));

$('.list-con.total h3').text(storedTasks ? storedTasks.length : 0);

$('.list-con').each(function () {
  let listId = $(this).attr('id');
  if (!listId) {
    return;
  }
  let count = storedTasks ? storedTasks.filter(task => task.list === listId).length : 0;
  $('h3', this).text(count);
});