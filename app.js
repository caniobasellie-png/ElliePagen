// Production LineTracker - JavaScript Application

// State management
const state = {
  currentStep: 'select-line', // select-line, select-assembly, fill-form, view-output
  selectedLine: null,
  selectedAssembly: null,
  cards: [],
  formData: {},
  serialNumbers: [],
  selectedImage: null,
  isScanning: false
};

// Line configurations
const lineOptions = [
  { id: 'line-1', name: 'Production Line 1', type: 'PRODUCTION_LINE' },
  { id: 'line-2', name: 'Production Line 2', type: 'PRODUCTION_LINE' },
  { id: 'line-3', name: 'Production Line 3', type: 'PRODUCTION_LINE' },
  { id: 'repair', name: 'Repair Area', type: 'REPAIR_AREA' },
  { id: 'simulation', name: 'Simulation / Meeting Area', type: 'SIMULATION_MEETING_AREA' },
  { id: 'staging', name: 'Semi Finish Staging Area', type: 'SEMI_FINISH_STAGING_AREA' }
];

const assemblyOptions = ['Sub-Assembly', 'Main Assembly', 'Sub-Parts'];

const productImages = [
  { id: 'medical-device-1', name: 'Surgical Instrument', url: 'images/medical-device-1.png' },
  { id: 'medical-device-2', name: 'Diagnostic Monitor', url: 'images/medical-device-2.png' },
  { id: 'medical-device-3', name: 'Portable Scanner', url: 'images/medical-device-3.png' },
  { id: 'component-1', name: 'Precision Parts', url: 'images/medical-component-1.png' },
  { id: 'component-2', name: 'Circuit Board', url: 'images/medical-component-2.png' }
];

// DOM Elements
const elements = {};

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
  cacheElements();
  bindEvents();
  render();
});

function cacheElements() {
  elements.progressSteps = document.querySelectorAll('.progress-step');
  elements.progressLines = document.querySelectorAll('.progress-line');
  elements.backButton = document.getElementById('backButton');
  elements.progressContainer = document.getElementById('progressContainer');
  
  elements.lineSelector = document.getElementById('lineSelector');
  elements.assemblySelector = document.getElementById('assemblySelector');
  elements.formContainer = document.getElementById('formContainer');
  elements.outputContainer = document.getElementById('outputContainer');
  
  elements.lineOptions = document.getElementById('lineOptions');
  elements.assemblyOptions = document.getElementById('assemblyOptions');
  
  elements.imageModal = document.getElementById('imageModal');
  elements.imageGrid = document.getElementById('imageGrid');
  
  elements.outputCards = document.getElementById('outputCards');
  elements.cardCount = document.getElementById('cardCount');
}

function bindEvents() {
  // Back button
  elements.backButton?.addEventListener('click', handleBack);
  
  // Modal close
  document.getElementById('modalClose')?.addEventListener('click', closeImageModal);
  document.getElementById('imageModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'imageModal') closeImageModal();
  });
  
  // Action buttons
  document.getElementById('addMoreBtn')?.addEventListener('click', handleAddMore);
  document.getElementById('printBtn')?.addEventListener('click', () => window.print());
  document.getElementById('clearBtn')?.addEventListener('click', handleClearCards);
}

function render() {
  renderProgress();
  renderContent();
}

function renderProgress() {
  const steps = ['select-line', 'select-assembly', 'fill-form'];
  const currentIndex = steps.indexOf(state.currentStep);
  
  // Show/hide progress
  if (state.currentStep === 'view-output') {
    elements.progressContainer?.classList.add('hidden');
  } else {
    elements.progressContainer?.classList.remove('hidden');
  }
  
  // Show/hide back button
  if (state.currentStep === 'select-line') {
    elements.backButton?.classList.add('hidden');
  } else {
    elements.backButton?.classList.remove('hidden');
  }
  
  // Update progress steps
  elements.progressSteps?.forEach((step, index) => {
    step.classList.remove('active', 'completed');
    if (index === currentIndex) {
      step.classList.add('active');
    } else if (index < currentIndex) {
      step.classList.add('completed');
    }
  });
  
  // Update progress lines
  elements.progressLines?.forEach((line, index) => {
    line.classList.remove('active');
    if (index < currentIndex) {
      line.classList.add('active');
    }
  });
}

function renderContent() {
  // Hide all sections
  elements.lineSelector?.classList.add('hidden');
  elements.assemblySelector?.classList.add('hidden');
  elements.formContainer?.classList.add('hidden');
  elements.outputContainer?.classList.add('hidden');
  
  switch (state.currentStep) {
    case 'select-line':
      renderLineSelector();
      elements.lineSelector?.classList.remove('hidden');
      break;
    case 'select-assembly':
      renderAssemblySelector();
      elements.assemblySelector?.classList.remove('hidden');
      break;
    case 'fill-form':
      renderForm();
      elements.formContainer?.classList.remove('hidden');
      break;
    case 'view-output':
      renderOutput();
      elements.outputContainer?.classList.remove('hidden');
      break;
  }
}

function renderLineSelector() {
  if (!elements.lineOptions) return;
  
  elements.lineOptions.innerHTML = lineOptions.map(line => `
    <button class="line-option ${state.selectedLine?.id === line.id ? 'selected' : ''}" 
            data-line-id="${line.id}">
      <div class="line-option-left">
        <div class="line-icon">
          ${getLineIcon(line.type)}
        </div>
        <span>${line.name}</span>
      </div>
      <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="9 18 15 12 9 6"></polyline>
      </svg>
    </button>
  `).join('');
  
  // Bind click events
  elements.lineOptions.querySelectorAll('.line-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const lineId = btn.dataset.lineId;
      handleLineSelect(lineId);
    });
  });
}

function renderAssemblySelector() {
  if (!elements.assemblyOptions) return;
  
  elements.assemblyOptions.innerHTML = assemblyOptions.map(assembly => `
    <button class="assembly-option ${state.selectedAssembly === assembly ? 'selected' : ''}" 
            data-assembly="${assembly}">
      <div class="assembly-icon">
        ${getAssemblyIcon(assembly)}
      </div>
      <span>${assembly}</span>
    </button>
  `).join('');
  
  // Bind click events
  elements.assemblyOptions.querySelectorAll('.assembly-option').forEach(btn => {
    btn.addEventListener('click', () => {
      handleAssemblySelect(btn.dataset.assembly);
    });
  });
}

function renderForm() {
  if (!elements.formContainer) return;
  
  const line = state.selectedLine;
  if (!line) return;
  
  let formHtml = '';
  
  if (line.type === 'REPAIR_AREA') {
    formHtml = getRepairFormHtml();
  } else if (line.type === 'SIMULATION_MEETING_AREA' || line.type === 'SEMI_FINISH_STAGING_AREA') {
    formHtml = getSimpleFormHtml();
  } else {
    formHtml = getProductionFormHtml();
  }
  
  elements.formContainer.innerHTML = formHtml;
  bindFormEvents();
}

function getProductionFormHtml() {
  const today = new Date().toISOString().split('T')[0];
  const allowMultiple = ['Sub-Assembly', 'Main Assembly', 'Sub-Parts'].includes(state.selectedAssembly);
  
  return `
    <div class="card">
      <div class="card-header">
        <h2>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
          </svg>
          Production Details
        </h2>
      </div>
      <div class="card-body">
        <form id="productionForm">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Material Code</label>
              <input type="text" class="form-input" name="materialCode" placeholder="Enter material code" required>
            </div>
            <div class="form-group">
              <label class="form-label">Product Name</label>
              <input type="text" class="form-input" name="productName" placeholder="Enter product name" required>
            </div>
          </div>
          
          <div class="form-group">
            <label class="form-label">Description</label>
            <textarea class="form-input" name="description" placeholder="Enter product description" rows="2" required></textarea>
          </div>
          
          <div class="form-group">
            <label class="form-label">Order Number</label>
            <div class="barcode-input-wrapper">
              <input type="text" class="form-input" name="orderNumber" id="orderNumber" placeholder="Scan or enter order number" required>
              <button type="button" class="btn-scan" id="scanBtn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M3 7V5a2 2 0 0 1 2-2h2"></path>
                  <path d="M17 3h2a2 2 0 0 1 2 2v2"></path>
                  <path d="M21 17v2a2 2 0 0 1-2 2h-2"></path>
                  <path d="M7 21H5a2 2 0 0 1-2-2v-2"></path>
                  <line x1="7" y1="12" x2="17" y2="12"></line>
                </svg>
                <span>Scan</span>
              </button>
            </div>
            <p class="scan-hint hidden" id="scanHint">Ready to scan... Enter barcode or type manually</p>
          </div>
          
          <div class="form-group">
            <label class="form-label">
              Serial Number${allowMultiple ? 's' : ''}
              ${allowMultiple ? '<span class="form-label-hint">(Multiple allowed)</span>' : ''}
            </label>
            <div class="barcode-input-wrapper">
              <input type="text" class="form-input" id="serialInput" placeholder="Enter serial number">
              <button type="button" class="btn-scan" id="addSerialBtn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                <span>Add</span>
              </button>
            </div>
            <div class="serial-tags" id="serialTags"></div>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">SW Version Program</label>
              <input type="text" class="form-input" name="swVersion" placeholder="Enter SW version" required>
            </div>
            <div class="form-group">
              <label class="form-label">Date Started</label>
              <input type="date" class="form-input" name="dateStarted" value="${today}" required>
            </div>
          </div>
          
          <div class="form-group">
            <label class="form-label">In-Charge</label>
            <input type="text" class="form-input" name="inCharge" placeholder="Enter name of person in-charge" required>
          </div>
          
          <div class="form-group">
            <label class="form-label">Product Image</label>
            <button type="button" class="image-selector-btn" id="imageSelector">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
              <span>Select Product Image</span>
            </button>
          </div>
          
          <button type="submit" class="btn-primary">Generate Production Card</button>
        </form>
      </div>
    </div>
  `;
}

function getRepairFormHtml() {
  const today = new Date().toISOString().split('T')[0];
  
  return `
    <div class="card">
      <div class="card-header">
        <h2>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--warning)">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
          </svg>
          Repair Details
        </h2>
      </div>
      <div class="card-body">
        <form id="repairForm">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Product Name</label>
              <input type="text" class="form-input" name="productName" placeholder="Enter product name" required>
            </div>
            <div class="form-group">
              <label class="form-label">Serial Number</label>
              <input type="text" class="form-input" name="serialNumber" placeholder="Enter serial number" required>
            </div>
          </div>
          
          <div class="form-group">
            <label class="form-label">Order Number</label>
            <div class="barcode-input-wrapper">
              <input type="text" class="form-input" name="orderNumber" id="orderNumber" placeholder="Scan or enter order number" required>
              <button type="button" class="btn-scan" id="scanBtn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M3 7V5a2 2 0 0 1 2-2h2"></path>
                  <path d="M17 3h2a2 2 0 0 1 2 2v2"></path>
                  <path d="M21 17v2a2 2 0 0 1-2 2h-2"></path>
                  <path d="M7 21H5a2 2 0 0 1-2-2v-2"></path>
                  <line x1="7" y1="12" x2="17" y2="12"></line>
                </svg>
                <span>Scan</span>
              </button>
            </div>
          </div>
          
          <div class="form-group">
            <label class="form-label">Defect Description</label>
            <textarea class="form-input" name="defect" placeholder="Describe the defect" rows="3" required></textarea>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Start Date</label>
              <input type="date" class="form-input" name="startDate" value="${today}" required>
            </div>
            <div class="form-group">
              <label class="form-label">Target Date</label>
              <input type="date" class="form-input" name="targetDate" required>
            </div>
          </div>
          
          <div class="form-group">
            <label class="form-label">In-Charge</label>
            <input type="text" class="form-input" name="inCharge" placeholder="Enter name of person in-charge" required>
          </div>
          
          <button type="submit" class="btn-primary warning">Generate Repair Card</button>
        </form>
      </div>
    </div>
  `;
}

function getSimpleFormHtml() {
  return `
    <div class="card">
      <div class="card-header">
        <h2>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--accent)">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
          </svg>
          ${state.selectedLine?.name}
        </h2>
      </div>
      <div class="card-body">
        <form id="simpleForm">
          <div class="form-group">
            <label class="form-label">Description</label>
            <textarea class="form-input" name="description" placeholder="Enter description for this area" rows="4" required></textarea>
          </div>
          
          <button type="submit" class="btn-primary accent">Generate Card</button>
        </form>
      </div>
    </div>
  `;
}

function bindFormEvents() {
  const productionForm = document.getElementById('productionForm');
  const repairForm = document.getElementById('repairForm');
  const simpleForm = document.getElementById('simpleForm');
  
  productionForm?.addEventListener('submit', handleProductionSubmit);
  repairForm?.addEventListener('submit', handleRepairSubmit);
  simpleForm?.addEventListener('submit', handleSimpleSubmit);
  
  // Barcode scan button
  const scanBtn = document.getElementById('scanBtn');
  const scanHint = document.getElementById('scanHint');
  const orderInput = document.getElementById('orderNumber');
  
  scanBtn?.addEventListener('click', () => {
    state.isScanning = true;
    scanHint?.classList.remove('hidden');
    orderInput?.focus();
  });
  
  orderInput?.addEventListener('blur', () => {
    state.isScanning = false;
    scanHint?.classList.add('hidden');
  });
  
  // Serial number handling
  const addSerialBtn = document.getElementById('addSerialBtn');
  const serialInput = document.getElementById('serialInput');
  
  addSerialBtn?.addEventListener('click', () => addSerialNumber());
  serialInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSerialNumber();
    }
  });
  
  // Image selector
  const imageSelector = document.getElementById('imageSelector');
  imageSelector?.addEventListener('click', openImageModal);
  
  renderSerialTags();
}

function addSerialNumber() {
  const input = document.getElementById('serialInput');
  const value = input?.value.trim();
  
  if (value) {
    const allowMultiple = ['Sub-Assembly', 'Main Assembly', 'Sub-Parts'].includes(state.selectedAssembly);
    
    if (allowMultiple) {
      state.serialNumbers.push(value);
    } else {
      state.serialNumbers = [value];
    }
    
    input.value = '';
    renderSerialTags();
  }
}

function removeSerialNumber(index) {
  state.serialNumbers.splice(index, 1);
  renderSerialTags();
}

function renderSerialTags() {
  const container = document.getElementById('serialTags');
  if (!container) return;
  
  container.innerHTML = state.serialNumbers.map((serial, index) => `
    <span class="serial-tag">
      ${serial}
      <button type="button" onclick="removeSerialNumber(${index})">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </span>
  `).join('');
}

function openImageModal() {
  const modal = document.getElementById('imageModal');
  const grid = document.getElementById('imageGrid');
  
  if (grid) {
    grid.innerHTML = productImages.map(img => `
      <button class="image-option ${state.selectedImage === img.url ? 'selected' : ''}" 
              data-url="${img.url}" data-name="${img.name}">
        <img src="${img.url}" alt="${img.name}">
        <span class="image-option-label">${img.name}</span>
        ${state.selectedImage === img.url ? `
          <span class="image-option-check">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </span>
        ` : ''}
      </button>
    `).join('');
    
    grid.querySelectorAll('.image-option').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedImage = btn.dataset.url;
        updateImageSelector(btn.dataset.url, btn.dataset.name);
        closeImageModal();
      });
    });
  }
  
  modal?.classList.remove('hidden');
}

function closeImageModal() {
  document.getElementById('imageModal')?.classList.add('hidden');
}

function updateImageSelector(url, name) {
  const selector = document.getElementById('imageSelector');
  if (selector) {
    selector.classList.add('has-image');
    selector.innerHTML = `
      <img src="${url}" alt="${name}">
      <span>Change image</span>
    `;
  }
}

function handleLineSelect(lineId) {
  state.selectedLine = lineOptions.find(l => l.id === lineId);
  
  if (state.selectedLine?.type === 'REPAIR_AREA') {
    state.currentStep = 'fill-form';
  } else if (state.selectedLine?.type === 'SIMULATION_MEETING_AREA' || 
             state.selectedLine?.type === 'SEMI_FINISH_STAGING_AREA') {
    state.currentStep = 'fill-form';
  } else {
    state.currentStep = 'select-assembly';
  }
  
  state.serialNumbers = [];
  state.selectedImage = null;
  render();
}

function handleAssemblySelect(assembly) {
  state.selectedAssembly = assembly;
  state.currentStep = 'fill-form';
  state.serialNumbers = [];
  state.selectedImage = null;
  render();
}

function handleBack() {
  switch (state.currentStep) {
    case 'select-assembly':
      state.selectedLine = null;
      state.currentStep = 'select-line';
      break;
    case 'fill-form':
      if (state.selectedLine?.type === 'PRODUCTION_LINE') {
        state.selectedAssembly = null;
        state.currentStep = 'select-assembly';
      } else {
        state.selectedLine = null;
        state.currentStep = 'select-line';
      }
      break;
    case 'view-output':
      state.currentStep = 'fill-form';
      break;
  }
  render();
}

function handleProductionSubmit(e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  
  const card = {
    type: 'production',
    lineNumber: state.selectedLine?.name,
    assemblyType: state.selectedAssembly,
    materialCode: formData.get('materialCode'),
    productName: formData.get('productName'),
    description: formData.get('description'),
    orderNumber: formData.get('orderNumber'),
    serialNumbers: [...state.serialNumbers],
    swVersion: formData.get('swVersion'),
    dateStarted: formData.get('dateStarted'),
    inCharge: formData.get('inCharge'),
    productImage: state.selectedImage
  };
  
  state.cards.push(card);
  state.currentStep = 'view-output';
  render();
}

function handleRepairSubmit(e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  
  const card = {
    type: 'repair',
    lineNumber: state.selectedLine?.name,
    productName: formData.get('productName'),
    serialNumber: formData.get('serialNumber'),
    orderNumber: formData.get('orderNumber'),
    defect: formData.get('defect'),
    startDate: formData.get('startDate'),
    targetDate: formData.get('targetDate'),
    inCharge: formData.get('inCharge')
  };
  
  state.cards.push(card);
  state.currentStep = 'view-output';
  render();
}

function handleSimpleSubmit(e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  
  const card = {
    type: 'simple',
    lineName: state.selectedLine?.name,
    description: formData.get('description')
  };
  
  state.cards.push(card);
  state.currentStep = 'view-output';
  render();
}

function handleAddMore() {
  state.currentStep = 'select-line';
  state.selectedLine = null;
  state.selectedAssembly = null;
  state.serialNumbers = [];
  state.selectedImage = null;
  render();
}

function handleClearCards() {
  state.cards = [];
  handleAddMore();
}

function renderOutput() {
  const container = document.getElementById('outputCards');
  const countEl = document.getElementById('cardCount');
  
  if (countEl) {
    countEl.textContent = state.cards.length;
  }
  
  if (!container) return;
  
  if (state.cards.length === 0) {
    container.innerHTML = `
      <div class="card empty-state">
        <p>No cards generated yet</p>
        <small>Fill out the form to generate production cards</small>
      </div>
    `;
    return;
  }
  
  container.innerHTML = state.cards.map(card => {
    switch (card.type) {
      case 'production':
        return getProductionCardHtml(card);
      case 'repair':
        return getRepairCardHtml(card);
      case 'simple':
        return getSimpleCardHtml(card);
      default:
        return '';
    }
  }).join('');
}

function getProductionCardHtml(card) {
  const serialsHtml = card.serialNumbers.map(s => 
    `<span class="serial-badge">${s}</span>`
  ).join('');
  
  return `
    <div class="card output-card">
      <div class="production-card-header">
        <small>LINE NUMBER</small>
        <p>${card.lineNumber}</p>
      </div>
      <div class="assembly-badge">${card.assemblyType}</div>
      <div class="twin-card">
        <div class="data-table">
          <div class="data-row">
            <div class="data-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
              </svg>
              Product Number
            </div>
            <div class="data-value">${card.materialCode}</div>
          </div>
          <div class="data-row">
            <div class="data-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="4" y1="9" x2="20" y2="9"></line>
                <line x1="4" y1="15" x2="20" y2="15"></line>
                <line x1="10" y1="3" x2="8" y2="21"></line>
                <line x1="16" y1="3" x2="14" y2="21"></line>
              </svg>
              Order Number
            </div>
            <div class="data-value">${card.orderNumber}</div>
          </div>
          <div class="serial-section">
            <div class="serial-header">Serial Number${card.serialNumbers.length > 1 ? 's' : ''}</div>
            <div class="serial-values">${serialsHtml || '<span style="color: var(--muted-foreground)">No serial numbers</span>'}</div>
          </div>
          <div class="data-row">
            <div class="data-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
              </svg>
              SW Version
            </div>
            <div class="data-value">${card.swVersion}</div>
          </div>
          <div class="data-row">
            <div class="data-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              Date Started
            </div>
            <div class="data-value">${card.dateStarted}</div>
          </div>
          <div class="data-row">
            <div class="data-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              In-Charge
            </div>
            <div class="data-value">${card.inCharge}</div>
          </div>
        </div>
        <div class="image-section">
          ${card.productImage ? `
            <img src="${card.productImage}" alt="${card.productName}">
          ` : `
            <div class="no-image">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
              </svg>
              <span>No image selected</span>
            </div>
          `}
          <p class="product-name">${card.productName}</p>
          <p class="product-desc">${card.description}</p>
        </div>
      </div>
    </div>
  `;
}

function getRepairCardHtml(card) {
  return `
    <div class="card output-card">
      <div class="repair-card-header">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
          <line x1="12" y1="9" x2="12" y2="13"></line>
          <line x1="12" y1="17" x2="12.01" y2="17"></line>
        </svg>
        <span>REPAIR AREA</span>
      </div>
      <div class="repair-table-wrapper">
        <table class="repair-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Serial Number</th>
              <th>Order Number</th>
              <th>Defect</th>
              <th>Start Date</th>
              <th>Target Date</th>
              <th>In-Charge</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>${card.productName}</td>
              <td style="font-family: monospace">${card.serialNumber}</td>
              <td style="font-family: monospace">${card.orderNumber}</td>
              <td>${card.defect}</td>
              <td>${card.startDate}</td>
              <td>${card.targetDate}</td>
              <td>${card.inCharge}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function getSimpleCardHtml(card) {
  return `
    <div class="card output-card">
      <div class="simple-card-header">
        <small>LINE NUMBER</small>
        <p>${card.lineName}</p>
      </div>
      <div class="simple-desc-header">Description</div>
      <div class="simple-desc-body">${card.description}</div>
    </div>
  `;
}

function getLineIcon(type) {
  switch (type) {
    case 'REPAIR_AREA':
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
      </svg>`;
    case 'SIMULATION_MEETING_AREA':
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
        <circle cx="9" cy="7" r="4"></circle>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
      </svg>`;
    case 'SEMI_FINISH_STAGING_AREA':
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
      </svg>`;
    default:
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path>
      </svg>`;
  }
}

function getAssemblyIcon(type) {
  switch (type) {
    case 'Sub-Assembly':
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.315 8.685a.98.98 0 0 1 .837-.276c.47.07.802.48.968.925a2.501 2.501 0 1 0 3.214-3.214c-.446-.166-.855-.497-.925-.968a.979.979 0 0 1 .276-.837l1.61-1.61a2.404 2.404 0 0 1 1.705-.707c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02Z"></path>
      </svg>`;
    case 'Main Assembly':
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
        <line x1="12" y1="22.08" x2="12" y2="12"></line>
      </svg>`;
    case 'Sub-Parts':
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="12" y1="2" x2="12" y2="6"></line>
        <line x1="12" y1="18" x2="12" y2="22"></line>
        <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
        <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
        <line x1="2" y1="12" x2="6" y2="12"></line>
        <line x1="18" y1="12" x2="22" y2="12"></line>
        <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
        <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
      </svg>`;
    default:
      return '';
  }
}

// Make removeSerialNumber available globally
window.removeSerialNumber = removeSerialNumber;
