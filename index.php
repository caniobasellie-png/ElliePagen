<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Production LineTracker | Medical Production Management</title>
  <meta name="description" content="Track and manage medical production lines with real-time card generation, barcode scanning, and assembly tracking.">
  
  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  
  <!-- Styles -->
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <!-- Header -->
  <header class="header">
    <div class="header-content">
      <div class="header-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
        </svg>
      </div>
      <div>
        <h1>Production LineTracker</h1>
        <p>Medical Production Management System</p>
      </div>
    </div>
  </header>

  <!-- Main Container -->
  <main class="main-container">
    <!-- Progress Bar -->
    <div id="progressContainer">
      <button class="back-button hidden" id="backButton">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
        Back
      </button>
      
      <div class="progress-bar">
        <div class="progress-step active">1</div>
        <div class="progress-line"></div>
        <div class="progress-step">2</div>
        <div class="progress-line"></div>
        <div class="progress-step">3</div>
      </div>
      <div class="progress-labels">
        <span>Select Line</span>
        <span>Configure</span>
        <span>Details</span>
      </div>
    </div>

    <!-- Step 1: Line Selector -->
    <section id="lineSelector" class="card">
      <div class="card-header">
        <h2>Select Line Number</h2>
      </div>
      <div class="card-body">
        <div class="line-options" id="lineOptions">
          <!-- Populated by JavaScript -->
        </div>
      </div>
    </section>

    <!-- Step 2: Assembly Selector -->
    <section id="assemblySelector" class="card hidden">
      <div class="card-header">
        <h2>Type of Assembly</h2>
      </div>
      <div class="card-body">
        <div class="assembly-options" id="assemblyOptions">
          <!-- Populated by JavaScript -->
        </div>
      </div>
    </section>

    <!-- Step 3: Form Container -->
    <section id="formContainer" class="hidden">
      <!-- Form populated by JavaScript based on selection -->
    </section>

    <!-- Output Container -->
    <section id="outputContainer" class="hidden">
      <div class="action-bar">
        <h2>Generated Cards (<span id="cardCount">0</span>)</h2>
        <div class="action-buttons">
          <button class="btn-action primary" id="addMoreBtn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Add More
          </button>
          <button class="btn-action secondary" id="printBtn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="6 9 6 2 18 2 18 9"></polyline>
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
              <rect x="6" y="14" width="12" height="8"></rect>
            </svg>
            Print
          </button>
          <button class="btn-action danger" id="clearBtn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
            Clear All
          </button>
        </div>
      </div>
      <div class="output-cards" id="outputCards">
        <!-- Cards populated by JavaScript -->
      </div>
    </section>
  </main>

  <!-- Image Selection Modal -->
  <div class="modal-overlay hidden" id="imageModal">
    <div class="modal">
      <div class="modal-header">
        <h3>Select Product Image</h3>
        <button class="modal-close" id="modalClose">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <div class="modal-body">
        <div class="image-grid" id="imageGrid">
          <!-- Images populated by JavaScript -->
        </div>
      </div>
    </div>
  </div>

  <!-- JavaScript -->
  <script src="app.js"></script>
</body>
</html>
