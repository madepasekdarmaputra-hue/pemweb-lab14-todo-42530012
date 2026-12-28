
const API_BASE = '/api/tasks';

// Seleksi elemen HTML
const taskListEl = document.querySelector('#taskList');
const totalTasksEl = document.querySelector('#totalTasks');
const activeTasksEl = document.querySelector('#activeTasks');
const doneTasksEl = document.querySelector('#doneTasks');

const searchInputEl = document.querySelector('#searchInput');
const statusFilterEl = document.querySelector('#statusFilter');

const taskFormEl = document.querySelector('#taskForm');
const taskTitleEl = document.querySelector('#taskTitle');
const taskCategoryEl = document.querySelector('#taskCategory');
const taskPriorityEl = document.querySelector('#taskPriority');
const taskDueDateEl = document.querySelector('#taskDueDate');

// Tombol hapus semua tugas selesai
const deleteCompletedBtn = document.querySelector('#deleteCompletedBtn');

const submitButton = taskFormEl.querySelector('button[type="submit"]');

// State aplikasi
let currentTasks = [];
let currentEditingId = null;

// Tombol batal edit
const cancelButton = document.createElement('button');
cancelButton.type = 'button';
cancelButton.textContent = 'Batal Edit';
cancelButton.style.background = '#64748b';
cancelButton.style.marginLeft = '8px';
cancelButton.hidden = true;
taskFormEl.appendChild(cancelButton);

// Mengambil data tugas
const loadTasks = async () => {
    taskListEl.innerHTML = '<p>Memuat daftar tugas...</p>';

    try {
        const response = await fetch(API_BASE);

        if (!response.ok) {
            throw new Error('Gagal mengambil data tugas.');
        }

        const result = await response.json();

        currentTasks = result.data;

        totalTasksEl.textContent = result.summary.total;
        activeTasksEl.textContent = result.summary.active;
        doneTasksEl.textContent = result.summary.done;

        filterTasks();

    } catch (error) {
        taskListEl.innerHTML =
            '<p>Gagal terhubung ke server. Silakan coba lagi.</p>';

        console.error(error);
    }
};

// Menampilkan daftar tugas
const renderTasks = (tasks) => {
    taskListEl.innerHTML = '';

    if (tasks.length === 0) {
        taskListEl.innerHTML = '<p>Belum ada tugas.</p>';
        return;
    }

    tasks.forEach(task => {
        const item = document.createElement('div');

        item.style.padding = '15px';
        item.style.marginBottom = '10px';
        item.style.border = '1px solid #ddd';
        item.style.borderRadius = '8px';

        const title = document.createElement('h3');
        title.textContent = task.title;

        const category = document.createElement('p');
        category.textContent = `Kategori: ${task.category}`;

        const priority = document.createElement('p');
        priority.textContent = `Prioritas: ${task.priority}`;

        const dueDate = document.createElement('p');
        dueDate.textContent = `Tenggat: ${task.due_date || '-'}`;

        const status = document.createElement('p');
        status.textContent = task.is_done
            ? 'Status: Selesai'
            : 'Status: Belum selesai';

        // Tombol ubah status
        const statusButton = document.createElement('button');
        statusButton.textContent = task.is_done
            ? 'Tandai Belum Selesai'
            : 'Tandai Selesai';

        statusButton.style.background = '#16a34a';
        statusButton.style.marginTop = '10px';

        statusButton.addEventListener('click', () => {
            toggleTaskStatus(task);
        });

        // Tombol edit
        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.style.marginTop = '10px';
        editButton.style.marginLeft = '8px';

        editButton.addEventListener('click', () => {
            editTask(task.id);
        });

        // Tombol hapus
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Hapus';
        deleteButton.style.background = '#dc2626';
        deleteButton.style.marginTop = '10px';
        deleteButton.style.marginLeft = '8px';

        deleteButton.addEventListener('click', () => {
            deleteTask(task.id);
        });

        item.append(
            title,
            category,
            priority,
            dueDate,
            status,
            statusButton,
            editButton,
            deleteButton
        );

        taskListEl.appendChild(item);
    });
};

// Mengisi form untuk diedit
const editTask = (id) => {
    const task = currentTasks.find(item => item.id === id);

    if (!task) {
        alert('Data tugas tidak ditemukan.');
        return;
    }

    currentEditingId = id;

    taskTitleEl.value = task.title;
    taskCategoryEl.value = task.category;
    taskPriorityEl.value = task.priority;
    taskDueDateEl.value = task.due_date || '';

    submitButton.textContent = 'Simpan Perubahan';
    cancelButton.hidden = false;

    taskFormEl.scrollIntoView({ behavior: 'smooth' });
};

// Membatalkan edit
const resetEditForm = () => {
    currentEditingId = null;
    taskFormEl.reset();

    submitButton.textContent = 'Simpan Tugas';
    cancelButton.hidden = true;
};

// Menghapus satu tugas
const deleteTask = async (id) => {
    const konfirmasi = confirm(
        'Apakah kamu yakin ingin menghapus tugas ini?'
    );

    if (!konfirmasi) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.pesan || 'Gagal menghapus tugas.');
        }

        alert('Tugas berhasil dihapus!');

        if (currentEditingId === id) {
            resetEditForm();
        }

        await loadTasks();

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
};

// MENGHAPUS SEMUA TUGAS SELESAI
const deleteCompletedTasks = async () => {
    const completedCount = currentTasks.filter(
        task => Number(task.is_done) === 1
    ).length;

    if (completedCount === 0) {
        alert('Tidak ada tugas selesai yang bisa dihapus.');
        return;
    }

    const konfirmasi = confirm(
        `Apakah kamu yakin ingin menghapus ${completedCount} tugas yang sudah selesai?`
    );

    if (!konfirmasi) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/completed`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.pesan || 'Gagal menghapus semua tugas selesai.'
            );
        }

        if (currentEditingId !== null) {
            const deletedTask = currentTasks.find(
                task => task.id === currentEditingId
            );

            if (deletedTask && Number(deletedTask.is_done) === 1) {
                resetEditForm();
            }
        }

        alert(result.pesan);

        await loadTasks();

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
};

// Mengubah status tugas
const toggleTaskStatus = async (task) => {
    const newStatus = task.is_done ? 0 : 1;

    try {
        const response = await fetch(`${API_BASE}/${task.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                is_done: newStatus
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.pesan || 'Gagal mengubah status tugas.');
        }

        alert('Status tugas berhasil diperbarui!');

        await loadTasks();

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
};

// Pencarian dan filter tugas
const filterTasks = () => {
    const keyword = searchInputEl.value.toLowerCase();
    const status = statusFilterEl.value;

    const filtered = currentTasks.filter(task => {
        const matchKeyword =
            task.title.toLowerCase().includes(keyword) ||
            task.category.toLowerCase().includes(keyword);

        const matchStatus =
            status === 'all' ||
            (status === 'active' && !task.is_done) ||
            (status === 'done' && task.is_done);

        return matchKeyword && matchStatus;
    });

    renderTasks(filtered);
};

// Tambah dan edit tugas
taskFormEl.addEventListener('submit', async (event) => {
    event.preventDefault();

    const taskData = {
        title: taskTitleEl.value.trim(),
        category: taskCategoryEl.value,
        priority: taskPriorityEl.value,
        due_date: taskDueDateEl.value || null
    };

    const isEditing = currentEditingId !== null;

    const url = isEditing
        ? `${API_BASE}/${currentEditingId}`
        : API_BASE;

    try {
        const response = await fetch(url, {
            method: isEditing ? 'PUT' : 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(taskData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.pesan || 'Gagal menyimpan tugas.');
        }

        alert(isEditing
            ? 'Tugas berhasil diperbarui!'
            : 'Tugas berhasil ditambahkan!'
        );

        resetEditForm();
        await loadTasks();

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
});

// Event tombol batal edit
cancelButton.addEventListener('click', resetEditForm);

// Event tombol hapus semua tugas selesai
deleteCompletedBtn.addEventListener('click', deleteCompletedTasks);

// Event pencarian dan filter
searchInputEl.addEventListener('input', filterTasks);
statusFilterEl.addEventListener('change', filterTasks);

// Memuat data saat halaman dibuka
loadTasks();
