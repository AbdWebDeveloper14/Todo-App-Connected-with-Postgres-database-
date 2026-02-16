// import { createClient } from '@supabase/supabase-js'
const { createClient } = supabase;


  const supabaseClient = createClient(
    'https://kvqpswlbouayqrftvpfl.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt2cXBzd2xib3VheXFyZnR2cGZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAxMDUxMTUsImV4cCI6MjA4NTY4MTExNX0.UODuEh3zh9pEIfbtNmV3ARZPoFpRyEiDBrpv_MlcfI4'
  );

  const input = document.getElementById("taskInput");
  const list = document.getElementById("taskList");

  let tasks = [];

  // Load tasks from Supabase on page load
  async function loadTasks() {
    const { data, error } = await supabaseClient.from('todos').select('*');
    if (error) return console.error(error);
    tasks = data;
    renderTasks();
  }

  function renderTasks() {
    list.innerHTML = "";
    tasks.forEach((task, index) => {
      const li = document.createElement("li");

      // Checkbox
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.completed;
      checkbox.onclick = () => toggleTask(index);
      li.appendChild(checkbox);

      // Task text
      const span = document.createElement("span");
      span.textContent = task.text;
      span.style.marginLeft = "10px";
      if (task.completed) span.style.textDecoration = "line-through";
      li.appendChild(span);

      // Edit button
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.style.marginLeft = "10px";
      editBtn.onclick = () => editTask(index);
      li.appendChild(editBtn);

      // Delete button
      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete";
      delBtn.style.marginLeft = "10px";
      delBtn.onclick = () => deleteTask(index);
      li.appendChild(delBtn);

      list.appendChild(li);
    });
  }

  // Add task
  async function addTask() {
    const taskText = input.value.trim();
    if (!taskText) return;

    const { data, error } = await supabaseClient
      .from('todos')
      .insert({ text: taskText, completed: false })
      .select();

    if (error) return console.error(error);

    tasks.push(data[0]);
    input.value = "";
    renderTasks();
  }

  // Toggle completed via checkbox
  async function toggleTask(index) {
    const task = tasks[index];
    const { error } = await supabaseClient
      .from('todos')
      .update({ completed: !task.completed })
      .eq('id', task.id);

    if (error) return console.error(error);

    tasks[index].completed = !task.completed;
    renderTasks();
  }

  // Delete task
  async function deleteTask(index) {
    const task = tasks[index];
    const { error } = await supabaseClient
      .from('todos')
      .delete()
      .eq('id', task.id);

    if (error) return console.error(error);

    tasks.splice(index, 1);
    renderTasks();
  }

  // Edit task
  function editTask(index) {
    const newText = prompt("Edit your task:", tasks[index].text);
    if (!newText) return;

    updateTask(index, newText);
  }

  async function updateTask(index, newText) {
    const task = tasks[index];
    const { error } = await supabaseClient
      .from('todos')
      .update({ text: newText })
      .eq('id', task.id);

    if (error) return console.error(error);

    tasks[index].text = newText;
    renderTasks();
  }

  document.getElementById("addBtn").onclick = addTask;

  loadTasks();