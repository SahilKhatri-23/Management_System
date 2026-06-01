/**
 * Teamora - Frontend Application Core
 * Powered by MEN Stack & Vanilla JS
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- APPLICATION STATE ---
  let employeesState = [];
  let selectedEmployeeId = null;

  // --- API ROUTE CONFIG ---
  const API_URL = '/api/employees';

  // --- DOM ELEMENTS ---
  const searchInput = document.getElementById('search-input');
  const filterDepartment = document.getElementById('filter-department');
  const filterStatus = document.getElementById('filter-status');
  const sortBy = document.getElementById('sort-by');
  const btnResetFilters = document.getElementById('btn-reset-filters');
  const btnAddEmployee = document.getElementById('btn-add-employee');
  const employeeListBody = document.getElementById('employee-list-body');
  const listCountText = document.getElementById('list-count');
  
  // Dashboard Metrics
  const valTotalCount = document.getElementById('val-total-count');
  const valActiveRate = document.getElementById('val-active-rate');
  const valAvgSalary = document.getElementById('val-avg-salary');
  const valDeptCount = document.getElementById('val-dept-count');
  const currentDateEl = document.getElementById('current-date');
  
  // Employee Form Modal
  const employeeModal = document.getElementById('employee-modal');
  const modalTitle = document.getElementById('modal-title');
  const employeeForm = document.getElementById('employee-form');
  const employeeIdInput = document.getElementById('employee-id');
  const empNameInput = document.getElementById('emp-name');
  const empEmailInput = document.getElementById('emp-email');
  const empRoleInput = document.getElementById('emp-role');
  const empDeptSelect = document.getElementById('emp-dept');
  const empSalaryInput = document.getElementById('emp-salary');
  const empStatusSelect = document.getElementById('emp-status');
  const empAvatarInput = document.getElementById('emp-avatar');
  const submitBtnText = document.getElementById('submit-btn-text');
  const btnSubmitForm = document.getElementById('btn-submit-form');
  
  // Modal Buttons
  const btnCloseModal = document.getElementById('btn-close-modal');
  const btnCancelModal = document.getElementById('btn-cancel-modal');
  
  // Detail Modal
  const viewModal = document.getElementById('view-modal');
  const btnCloseViewModal = document.getElementById('btn-close-view-modal');
  const btnCloseViewFooter = document.getElementById('btn-close-view-footer');
  const btnEditFromView = document.getElementById('btn-edit-from-view');
  
  // Detail Modal Data Elements
  const detailAvatar = document.getElementById('detail-avatar');
  const detailName = document.getElementById('detail-name');
  const detailRole = document.getElementById('detail-role');
  const detailStatus = document.getElementById('detail-status');
  const detailEmail = document.getElementById('detail-email');
  const detailDept = document.getElementById('detail-dept');
  const detailSalary = document.getElementById('detail-salary');
  const detailJoined = document.getElementById('detail-joined');
  
  // Delete Modal
  const deleteModal = document.getElementById('delete-modal');
  const deleteEmpName = document.getElementById('delete-emp-name');
  const btnCancelDelete = document.getElementById('btn-cancel-delete');
  const btnConfirmDelete = document.getElementById('btn-confirm-delete');
  
  // Toast Container
  const toastContainer = document.getElementById('toast-container');
  
  // Theme Toggle Elements
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');

  // SPA View Navigation
  const navDashboard = document.getElementById('nav-dashboard');
  const navPerformance = document.getElementById('nav-performance');
  const viewDashboard = document.getElementById('view-dashboard');
  const viewAnalytics = document.getElementById('view-analytics');
  const analyticsDate = document.getElementById('analytics-date');
  const searchWrapper = searchInput ? searchInput.closest('.header-search') : null;

  // Authentication Elements
  const loginContainer = document.getElementById('login-container');
  const loginForm = document.getElementById('login-form');
  const loginUsernameInput = document.getElementById('login-username');
  const loginPasswordInput = document.getElementById('login-password');
  const loginErrorMsg = document.getElementById('login-error-msg');
  const btnLogout = document.getElementById('btn-logout');
  const appContainer = document.getElementById('app-container');

  // --- INITIALIZATION ---
  initApp();

  function initApp() {
    // Initialize Theme
    initTheme();
    
    // Register Event Listeners
    registerEventListeners();
    
    // Check authentication state
    const isAuth = sessionStorage.getItem('teamora_auth') === 'true';
    if (isAuth) {
      if (loginContainer) {
        loginContainer.classList.add('hide');
        setTimeout(() => { loginContainer.style.display = 'none'; }, 500);
      }
      if (appContainer) appContainer.style.display = 'flex';
      
      // Render current date and fetch registers
      renderDate();
      fetchEmployees();
    } else {
      if (loginContainer) {
        loginContainer.classList.remove('hide');
        loginContainer.style.display = 'flex';
      }
      if (appContainer) appContainer.style.display = 'none';
    }
  }

  // --- EVENT LISTENERS ---
  function registerEventListeners() {
    // Filter controls
    searchInput.addEventListener('input', debounce(fetchEmployees, 300));
    filterDepartment.addEventListener('change', fetchEmployees);
    filterStatus.addEventListener('change', fetchEmployees);
    sortBy.addEventListener('change', fetchEmployees);
    
    // Reset Filters
    btnResetFilters.addEventListener('click', () => {
      searchInput.value = '';
      filterDepartment.value = 'All';
      filterStatus.value = 'All';
      sortBy.value = 'newest';
      fetchEmployees();
      showToast('Filters reset successfully', 'info');
    });
    
    // Modal Open Add Form
    btnAddEmployee.addEventListener('click', () => openEmployeeModal());
    
    // Modal Close handlers
    btnCloseModal.addEventListener('click', closeEmployeeModal);
    btnCancelModal.addEventListener('click', closeEmployeeModal);
    
    // Form Submit
    employeeForm.addEventListener('submit', handleFormSubmit);
    
    // Detail Modal Close Handlers
    btnCloseViewModal.addEventListener('click', closeViewModal);
    btnCloseViewFooter.addEventListener('click', closeViewModal);
    btnEditFromView.addEventListener('click', () => {
      const emp = employeesState.find(e => e._id === selectedEmployeeId);
      closeViewModal();
      if (emp) openEmployeeModal(emp);
    });
    
    // Delete Modal Close handlers
    btnCancelDelete.addEventListener('click', closeDeleteModal);
    btnConfirmDelete.addEventListener('click', handleDeleteConfirm);
    
    // Theme toggle
    themeToggleBtn.addEventListener('click', toggleTheme);
    
    // SPA navigation click handlers
    if (navDashboard && navPerformance && viewDashboard && viewAnalytics) {
      navDashboard.addEventListener('click', (e) => {
        e.preventDefault();
        switchPage('dashboard');
      });

      navPerformance.addEventListener('click', (e) => {
        e.preventDefault();
        switchPage('analytics');
      });
    }

    // Login Portal Event Handlers
    if (loginForm) {
      loginForm.addEventListener('submit', handleLoginSubmit);
    }
    if (btnLogout) {
      btnLogout.addEventListener('click', handleLogout);
    }

    // Window click (close modals on backdrop click)
    window.addEventListener('click', (e) => {
      if (e.target === employeeModal) closeEmployeeModal();
      if (e.target === viewModal) closeViewModal();
      if (e.target === deleteModal) closeDeleteModal();
    });
  }

  // --- DATE RENDERER ---
  function renderDate() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date();
    currentDateEl.textContent = today.toLocaleDateString('en-US', options);
  }

  // --- THEME MANAGEMENT ---
  function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
  }

  function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    showToast(`Switched to ${newTheme} mode`, 'info');
  }

  function updateThemeIcon(theme) {
    if (theme === 'light') {
      themeIcon.setAttribute('data-lucide', 'sun');
    } else {
      themeIcon.setAttribute('data-lucide', 'moon');
    }
    lucide.createIcons();
  }

  // --- TOAST NOTIFICATIONS ---
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let iconName = 'check-circle';
    if (type === 'error') iconName = 'alert-circle';
    if (type === 'info') iconName = 'info';
    
    toast.innerHTML = `
      <div class="toast-icon">
        <i data-lucide="${iconName}"></i>
      </div>
      <div class="toast-message">${message}</div>
      <button class="toast-close">
        <i data-lucide="x"></i>
      </button>
    `;
    
    toastContainer.appendChild(toast);
    lucide.createIcons();
    
    // Close button event
    toast.querySelector('.toast-close').addEventListener('click', () => {
      dismissToast(toast);
    });
    
    // Auto dismiss
    setTimeout(() => {
      dismissToast(toast);
    }, 4000);
  }

  function dismissToast(toast) {
    toast.classList.add('dismiss');
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  }

  // --- FETCH EMPLOYEES (READ) ---
  async function fetchEmployees() {
    showTableLoader();
    
    const searchVal = searchInput.value.trim();
    const deptVal = filterDepartment.value;
    const statusVal = filterStatus.value;
    const sortVal = sortBy.value;
    
    // Construct query parameters
    let queryParams = [];
    if (searchVal) queryParams.push(`search=${encodeURIComponent(searchVal)}`);
    if (deptVal && deptVal !== 'All') queryParams.push(`department=${encodeURIComponent(deptVal)}`);
    if (statusVal && statusVal !== 'All') queryParams.push(`status=${encodeURIComponent(statusVal)}`);
    if (sortVal) queryParams.push(`sortBy=${encodeURIComponent(sortVal)}`);
    
    const queryStr = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    
    try {
      const res = await fetch(`${API_URL}${queryStr}`);
      const result = await res.json();
      
      if (result.success) {
        employeesState = result.data;
        renderEmployeeTable(employeesState);
        updateDashboardMetrics();
        if (viewAnalytics && viewAnalytics.classList.contains('active')) {
          renderAnalyticsCharts();
        }
      } else {
        showToast(result.error || 'Failed to fetch employees', 'error');
        showTableEmptyState('Could not retrieve register data.');
      }
    } catch (error) {
      console.error('Error fetching employees:', error);
      showToast('Network error, please check MongoDB server', 'error');
      showTableEmptyState('Unable to connect to service. Ensure MongoDB and API are active.');
    }
  }

  // --- RENDER EMPLOYEE LIST ---
  function renderEmployeeTable(employees) {
    employeeListBody.innerHTML = '';
    listCountText.textContent = `Showing ${employees.length} employee${employees.length === 1 ? '' : 's'}`;
    
    if (employees.length === 0) {
      showTableEmptyState();
      return;
    }
    
    employees.forEach(emp => {
      const tr = document.createElement('tr');
      tr.setAttribute('data-id', emp._id);
      
      const avatarHtml = getAvatarHtml(emp.name, emp.avatarUrl);
      const statusClass = emp.status.toLowerCase().replace(' ', '-');
      const formattedSalary = formatCurrency(emp.salary);
      const formattedJoinDate = formatDate(emp.joinDate);
      
      tr.innerHTML = `
        <td>
          <div class="employee-cell">
            ${avatarHtml}
            <div class="employee-info-stack">
              <span class="employee-name">${escapeHTML(emp.name)}</span>
              <span class="employee-email">${escapeHTML(emp.email)}</span>
            </div>
          </div>
        </td>
        <td>
          <div class="role-stack">
            <span class="role-title">${escapeHTML(emp.role)}</span>
            <span class="role-dept">${escapeHTML(emp.department)}</span>
          </div>
        </td>
        <td>
          <span class="salary-val">${formattedSalary}</span>
        </td>
        <td>
          <span class="join-date-val">${formattedJoinDate}</span>
        </td>
        <td>
          <span class="status-badge ${statusClass}">${emp.status}</span>
        </td>
        <td class="actions-col">
          <div class="actions-cell">
            <button class="action-btn view" title="View Profile" data-id="${emp._id}">
              <i data-lucide="eye"></i>
            </button>
            <button class="action-btn edit" title="Edit Profile" data-id="${emp._id}">
              <i data-lucide="edit-3"></i>
            </button>
            <button class="action-btn delete" title="Terminate Record" data-id="${emp._id}">
              <i data-lucide="trash-2"></i>
            </button>
          </div>
        </td>
      `;
      
      employeeListBody.appendChild(tr);
    });
    
    lucide.createIcons();
    
    // Register actions listeners
    document.querySelectorAll('.action-btn.view').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openViewModal(btn.getAttribute('data-id'));
      });
    });
    
    document.querySelectorAll('.action-btn.edit').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const emp = employeesState.find(emp => emp._id === btn.getAttribute('data-id'));
        if (emp) openEmployeeModal(emp);
      });
    });

    document.querySelectorAll('.action-btn.delete').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openDeleteModal(btn.getAttribute('data-id'));
      });
    });
  }

  // --- RENDER METRICS & SUMMARY STATS ---
  function updateDashboardMetrics() {
    // Total Count
    const total = employeesState.length;
    valTotalCount.textContent = total;
    
    if (total === 0) {
      valActiveRate.textContent = '0%';
      valAvgSalary.textContent = '₹0';
      valDeptCount.textContent = '0';
      return;
    }
    
    // Active Rate
    const activeCount = employeesState.filter(e => e.status === 'Active').length;
    const activeRate = Math.round((activeCount / total) * 100);
    valActiveRate.textContent = `${activeRate}%`;
    
    // Avg Salary
    const sumSalary = employeesState.reduce((sum, e) => sum + e.salary, 0);
    const avgSalary = Math.round(sumSalary / total);
    valAvgSalary.textContent = formatCurrency(avgSalary, true);
    
    // Departments Count
    const depts = new Set(employeesState.map(e => e.department));
    valDeptCount.textContent = depts.size;
  }

  // --- FORM SUBMIT (CREATE & UPDATE) ---
  async function handleFormSubmit(e) {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    const id = employeeIdInput.value;
    const employeeData = {
      name: empNameInput.value.trim(),
      email: empEmailInput.value.trim(),
      role: empRoleInput.value.trim(),
      department: empDeptSelect.value,
      salary: parseFloat(empSalaryInput.value),
      status: empStatusSelect.value,
      avatarUrl: empAvatarInput.value.trim()
    };
    
    // Show spinner UI
    btnSubmitForm.disabled = true;
    const btnSpinner = btnSubmitForm.querySelector('.btn-spinner');
    btnSpinner.classList.remove('hidden');
    
    const isEditing = !!id;
    const url = isEditing ? `${API_URL}/${id}` : API_URL;
    const method = isEditing ? 'PUT' : 'POST';
    
    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(employeeData)
      });
      
      const result = await res.json();
      
      if (result.success) {
        showToast(
          isEditing ? 'Profile updated successfully' : 'New employee onboarded successfully', 
          'success'
        );
        closeEmployeeModal();
        fetchEmployees();
      } else {
        showToast(result.error || 'Operation failed', 'error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      showToast('Network error, please check backend service', 'error');
    } finally {
      btnSubmitForm.disabled = false;
      btnSpinner.classList.add('hidden');
    }
  }

  // --- DELETE CONFIRM FLOW ---
  async function handleDeleteConfirm() {
    if (!selectedEmployeeId) return;
    
    btnConfirmDelete.disabled = true;
    btnConfirmDelete.textContent = 'Purging...';
    
    try {
      const res = await fetch(`${API_URL}/${selectedEmployeeId}`, {
        method: 'DELETE'
      });
      const result = await res.json();
      
      if (result.success) {
        showToast('Employee profile terminated successfully', 'success');
        closeDeleteModal();
        fetchEmployees();
      } else {
        showToast(result.error || 'Failed to delete employee', 'error');
      }
    } catch (error) {
      console.error('Error deleting employee:', error);
      showToast('Network error, please verify backend connection', 'error');
    } finally {
      btnConfirmDelete.disabled = false;
      btnConfirmDelete.textContent = 'Yes, Delete Record';
    }
  }

  // --- FORM VALIDATION ---
  function validateForm() {
    let isValid = true;
    
    // Helper to validate single input
    const checkInput = (el, errId, condition, errMsg) => {
      const grp = el.closest('.form-group');
      const errSpan = document.getElementById(errId);
      
      if (condition) {
        grp.classList.remove('invalid');
        errSpan.style.display = 'none';
      } else {
        grp.classList.add('invalid');
        errSpan.textContent = errMsg;
        errSpan.style.display = 'block';
        isValid = false;
      }
    };
    
    // Name
    checkInput(
      empNameInput, 
      'err-name', 
      empNameInput.value.trim().length > 0, 
      'Full Name is required'
    );
    
    // Email
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    const emailVal = empEmailInput.value.trim();
    checkInput(
      empEmailInput,
      'err-email',
      emailVal.length > 0 && emailRegex.test(emailVal),
      emailVal.length === 0 ? 'Email is required' : 'Please enter a valid email address'
    );
    
    // Role
    checkInput(
      empRoleInput,
      'err-role',
      empRoleInput.value.trim().length > 0,
      'Job Title is required'
    );
    
    // Department
    checkInput(
      empDeptSelect,
      'err-dept',
      empDeptSelect.value !== '',
      'Please select a department'
    );
    
    // Salary
    const salaryVal = parseFloat(empSalaryInput.value);
    checkInput(
      empSalaryInput,
      'err-salary',
      !isNaN(salaryVal) && salaryVal >= 0,
      'Salary must be a positive number'
    );
    
    return isValid;
  }

  // Clear errors when resetting modal
  function clearFormValidation() {
    document.querySelectorAll('.form-group').forEach(grp => {
      grp.classList.remove('invalid');
    });
    document.querySelectorAll('.validation-error').forEach(err => {
      err.style.display = 'none';
    });
  }

  // --- MODAL UTILITIES ---
  function openEmployeeModal(employee = null) {
    clearFormValidation();
    employeeForm.reset();
    
    if (employee) {
      selectedEmployeeId = employee._id;
      modalTitle.textContent = 'Edit Employee Profile';
      employeeIdInput.value = employee._id;
      empNameInput.value = employee.name;
      empEmailInput.value = employee.email;
      empRoleInput.value = employee.role;
      empDeptSelect.value = employee.department;
      empSalaryInput.value = employee.salary;
      empStatusSelect.value = employee.status;
      empAvatarInput.value = employee.avatarUrl || '';
      submitBtnText.textContent = 'Save Changes';
    } else {
      selectedEmployeeId = null;
      modalTitle.textContent = 'Add New Employee';
      employeeIdInput.value = '';
      empStatusSelect.value = 'Active';
      submitBtnText.textContent = 'Add Employee';
    }
    
    employeeModal.classList.add('show');
  }

  function closeEmployeeModal() {
    employeeModal.classList.remove('show');
  }

  function openViewModal(id) {
    const emp = employeesState.find(e => e._id === id);
    if (!emp) return;
    
    selectedEmployeeId = id;
    
    // Populate details
    detailAvatar.innerHTML = getAvatarContent(emp.name, emp.avatarUrl);
    if (emp.avatarUrl) {
      detailAvatar.style.backgroundImage = `url('${emp.avatarUrl}')`;
    } else {
      detailAvatar.style.backgroundImage = 'none';
      detailAvatar.style.backgroundColor = getInitialColor(emp.name);
    }
    
    detailName.textContent = emp.name;
    detailRole.textContent = emp.role;
    
    const statusClass = emp.status.toLowerCase().replace(' ', '-');
    detailStatus.className = `status-badge ${statusClass}`;
    detailStatus.textContent = emp.status;
    
    detailEmail.textContent = emp.email;
    detailDept.textContent = emp.department;
    detailSalary.textContent = formatCurrency(emp.salary);
    detailJoined.textContent = formatDate(emp.joinDate, true);
    
    lucide.createIcons();
    viewModal.classList.add('show');
  }

  function closeViewModal() {
    viewModal.classList.remove('show');
  }

  function openDeleteModal(id) {
    const emp = employeesState.find(e => e._id === id);
    if (!emp) return;
    
    selectedEmployeeId = id;
    deleteEmpName.textContent = emp.name;
    deleteModal.classList.add('show');
  }

  function closeDeleteModal() {
    deleteModal.classList.remove('show');
  }

  // --- LOADER & EMPTY STATES ---
  function showTableLoader() {
    employeeListBody.innerHTML = `
      <tr class="table-loader-row">
        <td colspan="6">
          <div class="table-loader">
            <div class="spinner"></div>
            <span>Connecting to secure workforce register...</span>
          </div>
        </td>
      </tr>
    `;
  }

  function showTableEmptyState(msg = 'No employee records found matching your filters.') {
    employeeListBody.innerHTML = `
      <tr class="table-loader-row">
        <td colspan="6">
          <div class="empty-state">
            <i data-lucide="users-round"></i>
            <span>${msg}</span>
          </div>
        </td>
      </tr>
    `;
    lucide.createIcons();
  }

  // --- HELPERS ---
  
  // Create beautiful initials avatar with HSL color hashing
  function getAvatarHtml(name, avatarUrl) {
    if (avatarUrl) {
      return `<div class="employee-cell-avatar" style="background-image: url('${escapeHTML(avatarUrl)}'); border:none;"></div>`;
    }
    
    const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    const bgColor = getInitialColor(name);
    
    return `<div class="employee-cell-avatar" style="background-color: ${bgColor}; font-weight:700;">${initials}</div>`;
  }
  
  function getAvatarContent(name, avatarUrl) {
    if (avatarUrl) return '';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  }

  // Hash name into a beautiful premium HSL color (avoids ugly brown/grey defaults)
  function getInitialColor(name) {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    // Choose beautiful saturated HSL color based on hash value
    const hue = Math.abs(hash % 360);
    // 60% saturation and 45% lightness guarantees readable white text and premium vibrancy
    return `hsl(${hue}, 65%, 45%)`;
  }

  // Format salary with commas and Rupee symbol
  function formatCurrency(value, abbreviated = false) {
    if (abbreviated) {
      if (value >= 10000000) {
        return `₹${(value / 10000000).toFixed(1)}Cr`;
      }
      if (value >= 100000) {
        return `₹${(value / 100000).toFixed(1)}L`;
      }
      if (value >= 1000) {
        return `₹${Math.round(value / 1000)}k`;
      }
    }
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  }

  // Format database dates into clean human-readable text
  function formatDate(dateStr, detailed = false) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    
    if (detailed) {
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
    
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  // Basic debounce function to prevent immediate repeated network firing
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  // HTML escaping utility for sanitizing inputs
  function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }

  // --- SPA VIEW SWITCHER ---
  function switchPage(page) {
    if (page === 'dashboard') {
      navDashboard.classList.add('active');
      navPerformance.classList.remove('active');
      viewDashboard.classList.add('active');
      viewAnalytics.classList.remove('active');
      
      if (searchWrapper) {
        searchWrapper.style.opacity = '1';
        searchWrapper.style.pointerEvents = 'auto';
      }
      if (btnAddEmployee) {
        btnAddEmployee.style.opacity = '1';
        btnAddEmployee.style.pointerEvents = 'auto';
      }
    } else if (page === 'analytics') {
      navDashboard.classList.remove('active');
      navPerformance.classList.add('active');
      viewDashboard.classList.remove('active');
      viewAnalytics.classList.add('active');
      
      if (searchWrapper) {
        searchWrapper.style.opacity = '0';
        searchWrapper.style.pointerEvents = 'none';
      }
      if (btnAddEmployee) {
        btnAddEmployee.style.opacity = '0';
        btnAddEmployee.style.pointerEvents = 'none';
      }

      // Update date and render charts
      if (analyticsDate) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        analyticsDate.textContent = new Date().toLocaleDateString('en-US', options);
      }
      renderAnalyticsCharts();
    }
    lucide.createIcons();
  }

  // --- WORKFORCE ANALYTICS ENGINE (DYNAMIC CHARTS) ---
  function renderAnalyticsCharts() {
    if (!employeesState || employeesState.length === 0) {
      const hcContainer = document.getElementById('headcount-chart');
      const bgContainer = document.getElementById('budget-chart');
      const sdContainer = document.getElementById('status-distribution-chart');
      const teContainer = document.getElementById('top-earners-container');
      
      const emptyHtml = `
        <div class="empty-state" style="padding: 32px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; color: var(--text-muted);">
          <i data-lucide="users-round" style="width: 32px; height: 32px; stroke-width: 1.5;"></i>
          <span style="font-size: 0.88rem; font-weight: 500;">No registers to analyze yet</span>
        </div>
      `;
      if (hcContainer) hcContainer.innerHTML = emptyHtml;
      if (bgContainer) bgContainer.innerHTML = emptyHtml;
      if (sdContainer) sdContainer.innerHTML = emptyHtml;
      if (teContainer) teContainer.innerHTML = emptyHtml;
      lucide.createIcons();
      return;
    }

    const departments = ['Engineering', 'Design', 'Marketing', 'Sales', 'HR', 'Finance'];
    
    // 1. Calculate stats by department
    const deptStats = {};
    departments.forEach(d => {
      deptStats[d] = { count: 0, budget: 0 };
    });
    
    let maxCount = 0;
    let maxBudget = 0;

    employeesState.forEach(emp => {
      const dept = emp.department;
      if (!deptStats[dept]) {
        deptStats[dept] = { count: 0, budget: 0 };
      }
      deptStats[dept].count += 1;
      deptStats[dept].budget += emp.salary;
    });

    Object.keys(deptStats).forEach(d => {
      if (deptStats[d].count > maxCount) maxCount = deptStats[d].count;
      if (deptStats[d].budget > maxBudget) maxBudget = deptStats[d].budget;
    });

    // Render headcount chart
    const hcContainer = document.getElementById('headcount-chart');
    if (hcContainer) {
      hcContainer.innerHTML = '';
      Object.keys(deptStats).forEach(d => {
        const count = deptStats[d].count;
        const percent = maxCount > 0 ? (count / maxCount) * 100 : 0;
        const colorClass = `color-${d.toLowerCase().replace(' ', '-')}`;
        
        const barGroup = document.createElement('div');
        barGroup.className = 'chart-bar-group';
        barGroup.innerHTML = `
          <div class="chart-bar-label-row">
            <span class="label-name">${d}</span>
            <span class="label-val">${count} Staff</span>
          </div>
          <div class="chart-bar-track">
            <div class="chart-bar-fill ${colorClass}" style="width: 0%;"></div>
          </div>
        `;
        hcContainer.appendChild(barGroup);
        
        setTimeout(() => {
          const fill = barGroup.querySelector('.chart-bar-fill');
          if (fill) fill.style.width = `${percent}%`;
        }, 50);
      });
    }

    // Render budget chart
    const bgContainer = document.getElementById('budget-chart');
    if (bgContainer) {
      bgContainer.innerHTML = '';
      Object.keys(deptStats).forEach(d => {
        const budget = deptStats[d].budget;
        const percent = maxBudget > 0 ? (budget / maxBudget) * 100 : 0;
        const colorClass = `color-${d.toLowerCase().replace(' ', '-')}`;
        
        const barGroup = document.createElement('div');
        barGroup.className = 'chart-bar-group';
        barGroup.innerHTML = `
          <div class="chart-bar-label-row">
            <span class="label-name">${d}</span>
            <span class="label-val">${formatCurrency(budget, true)}</span>
          </div>
          <div class="chart-bar-track">
            <div class="chart-bar-fill ${colorClass}" style="width: 0%;"></div>
          </div>
        `;
        bgContainer.appendChild(barGroup);
        
        setTimeout(() => {
          const fill = barGroup.querySelector('.chart-bar-fill');
          if (fill) fill.style.width = `${percent}%`;
        }, 50);
      });
    }

    // 2. Render employment status ratios
    const total = employeesState.length;
    const activeCount = employeesState.filter(e => e.status === 'Active').length;
    const leaveCount = employeesState.filter(e => e.status === 'On Leave').length;
    const terminatedCount = employeesState.filter(e => e.status === 'Terminated').length;

    const activePercent = Math.round((activeCount / total) * 100) || 0;
    const leavePercent = Math.round((leaveCount / total) * 100) || 0;
    const terminatedPercent = total > 0 ? (100 - activePercent - leavePercent) : 0;

    const sdContainer = document.getElementById('status-distribution-chart');
    if (sdContainer) {
      sdContainer.innerHTML = `
        <div class="status-distribution-bar">
          <div class="status-segment active-segment" style="width: 0%;" title="Active: ${activePercent}%"></div>
          <div class="status-segment leave-segment" style="width: 0%;" title="On Leave: ${leavePercent}%"></div>
          <div class="status-segment terminated-segment" style="width: 0%;" title="Terminated: ${terminatedPercent}%"></div>
        </div>
        <div class="status-legend">
          <div class="status-legend-item">
            <div class="legend-dot-wrapper">
              <span class="legend-dot active"></span>
              <span>Active</span>
            </div>
            <span class="legend-number">${activeCount}</span>
            <span class="legend-percent">${activePercent}%</span>
          </div>
          <div class="status-legend-item">
            <div class="legend-dot-wrapper">
              <span class="legend-dot leave"></span>
              <span>On Leave</span>
            </div>
            <span class="legend-number">${leaveCount}</span>
            <span class="legend-percent">${leavePercent}%</span>
          </div>
          <div class="status-legend-item">
            <div class="legend-dot-wrapper">
              <span class="legend-dot terminated"></span>
              <span>Terminated</span>
            </div>
            <span class="legend-number">${terminatedCount}</span>
            <span class="legend-percent">${terminatedPercent}%</span>
          </div>
        </div>
      `;

      setTimeout(() => {
        const actSeg = sdContainer.querySelector('.active-segment');
        const lvSeg = sdContainer.querySelector('.leave-segment');
        const tmSeg = sdContainer.querySelector('.terminated-segment');
        
        if (actSeg) actSeg.style.width = `${activePercent}%`;
        if (lvSeg) lvSeg.style.width = `${leavePercent}%`;
        if (tmSeg) tmSeg.style.width = `${terminatedPercent}%`;
      }, 50);
    }

    // 3. Render Top Earners Leaderboard (Top 5)
    const topEarners = [...employeesState]
      .sort((a, b) => b.salary - a.salary)
      .slice(0, 5);

    const teContainer = document.getElementById('top-earners-container');
    if (teContainer) {
      teContainer.innerHTML = '';
      topEarners.forEach((emp, index) => {
        const item = document.createElement('div');
        item.className = 'earner-item';
        
        const initials = emp.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        const avatarStyle = emp.avatarUrl 
          ? `background-image: url('${escapeHTML(emp.avatarUrl)}'); border: none;`
          : `background-color: ${getInitialColor(emp.name)};`;

        item.innerHTML = `
          <div class="earner-info">
            <span class="earner-rank">#${index + 1}</span>
            <div class="earner-avatar" style="${avatarStyle}">
              ${emp.avatarUrl ? '' : initials}
            </div>
            <div class="earner-details">
              <span class="earner-name">${escapeHTML(emp.name)}</span>
              <span class="earner-role">${escapeHTML(emp.role)} (${escapeHTML(emp.department)})</span>
            </div>
          </div>
          <span class="earner-salary">${formatCurrency(emp.salary)}</span>
        `;
        teContainer.appendChild(item);
      });
    }
    lucide.createIcons();
  }

  // --- SECURE AUTHENTICATION FLOWS ---
  async function handleLoginSubmit(e) {
    e.preventDefault();
    
    const username = loginUsernameInput.value.trim();
    const password = loginPasswordInput.value;
    
    if (username === 'admin' && password === 'admin') {
      if (loginErrorMsg) loginErrorMsg.style.display = 'none';
      sessionStorage.setItem('teamora_auth', 'true');
      
      // Animate transition out
      if (loginContainer) loginContainer.classList.add('hide');
      showToast('Access unlocked. Welcome back, Super Admin!', 'success');
      
      setTimeout(() => {
        if (loginContainer) loginContainer.style.display = 'none';
        if (appContainer) appContainer.style.display = 'flex';
        
        // Initialize dashboard details and fetch data
        renderDate();
        fetchEmployees();
      }, 500);
    } else {
      if (loginErrorMsg) loginErrorMsg.style.display = 'block';
      
      // Dynamic premium shake feedback
      if (loginContainer) {
        const card = loginContainer.querySelector('.login-card');
        if (card) {
          card.style.animation = 'none';
          void card.offsetWidth; // Reflow to reset animations
          card.style.animation = 'loginErrorShake 0.4s ease';
        }
      }
    }
  }

  function handleLogout(e) {
    e.preventDefault();
    
    sessionStorage.removeItem('teamora_auth');
    showToast('Session terminated successfully.', 'info');
    
    // Reset credentials inputs
    if (loginUsernameInput) loginUsernameInput.value = '';
    if (loginPasswordInput) loginPasswordInput.value = '';
    if (loginErrorMsg) loginErrorMsg.style.display = 'none';
    
    // Toggle containers
    if (appContainer) appContainer.style.display = 'none';
    if (loginContainer) {
      loginContainer.style.display = 'flex';
      void loginContainer.offsetWidth; // Reflow to register transition display
      loginContainer.classList.remove('hide');
    }
  }
});
