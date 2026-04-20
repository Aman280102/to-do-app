loadTasks();

function loadTasks() {
  const storedTask = JSON.parse(localStorage.getItem('tasks'));
  $.each(storedTask, function (index, task) {
    let listId = task.list;
    let taskElement = makeTask(task.text);
    $('#' + listId + ' .list').append(taskElement);
  });
}


$(document).on('click', '.delete-task', function () {
  $(this).closest('.task').remove();
  saveAll()
});

$('.add-task').on('click', function () {
  let self = $(this).closest('.list-con');
  let input = $('input', self);
  let description = input.val().trim();
  if (description == '') {
    return;
  }
  let task = makeTask(description);
  $('.list', self).append(task);
  input.val('');
  saveAll()
});

function makeTask(description) {
  return `<div class="d-inline-flex gap-1 mt-2 bg-white mx-1 p-2 rounded w-100 justify-content-between task">
              <div class="text">
              ${description}
              </div>
              <div class="actions">
                <button type="button" class="btn btn-danger delete-task"><i class="bi bi-trash3-fill"></i></button>
              </div>
            </div>`;
}


$('.list-con .list').each(function () {
  Sortable.create(this, {
    group: 'tasks',
    animation: 150,
    onEnd: saveAll
  });
});

let tasks = [];

function saveAll() {
  tasks = [];
  $('.list-con').each(function () {
    let listId = $(this).attr('id');
    $('.list .task', this).each(function () {
      let task = {
        text: $('.text', this).text(),
        list: listId
      };
      tasks.push(task);
    });
  });

  localStorage.setItem('tasks', JSON.stringify(tasks));
}
