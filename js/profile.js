const editPanel = document.getElementById('edit-panel');
const viewPanel = document.getElementById('view-panel');
const editBtn   = document.querySelector('[onclick="toggleEdit()"]');

function toggleEdit() {
  const editing = !editPanel.classList.contains('hidden');
  editPanel.classList.toggle('hidden', editing);
  viewPanel.classList.toggle('hidden', !editing);
  editBtn.textContent = editing ? 'Edit Profile' : 'Cancel Editing';
}

function saveEdit() {
  toggleEdit();
}
