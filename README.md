# Production LineTracker - PHP/CSS/JS Export

This is the vanilla PHP/CSS/JavaScript version of the Production LineTracker system.

## Installation

1. Copy all files to your PHP server's web directory
2. Create an `images` folder and add the product images:
   - `images/medical-device-1.png`
   - `images/medical-device-2.png`
   - `images/medical-device-3.png`
   - `images/medical-component-1.png`
   - `images/medical-component-2.png`

3. Access via your web browser: `http://your-server/index.php`

## File Structure

```
php-export/
├── index.php      # Main HTML/PHP file
├── styles.css     # All CSS styles
├── app.js         # JavaScript application logic
├── README.md      # This file
└── images/        # Product images folder (create this)
    ├── medical-device-1.png
    ├── medical-device-2.png
    ├── medical-device-3.png
    ├── medical-component-1.png
    └── medical-component-2.png
```

## Features

- **Line Selection**: 6 different line types
- **Conditional Forms**: Different fields based on line type
- **Barcode Scanning**: Ready for scanner integration
- **Multiple Serial Numbers**: Support for Sub-Assembly, Main Assembly, Sub-Parts
- **Twin Card Output**: Vertical table with product image
- **Horizontal Table**: For Repair Area
- **Print Support**: Print-ready card layouts
- **Responsive Design**: Works on desktop and mobile

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization

### Adding More Lines

Edit the `lineOptions` array in `app.js`:

```javascript
const lineOptions = [
  { id: 'new-line', name: 'New Line Name', type: 'PRODUCTION_LINE' },
  // ... more lines
];
```

### Adding More Product Images

1. Add images to the `images/` folder
2. Update the `productImages` array in `app.js`:

```javascript
const productImages = [
  { id: 'new-image', name: 'Image Name', url: 'images/new-image.png' },
  // ... more images
];
```

### Changing Colors

Edit the CSS variables in `styles.css`:

```css
:root {
  --primary: hsl(174, 72%, 35%);      /* Main teal color */
  --accent: hsl(199, 89%, 48%);       /* Accent blue */
  --warning: hsl(38, 92%, 50%);       /* Warning orange */
  /* ... more colors */
}
```

## Database Integration (Optional)

To save cards to a database, modify the form submission handlers in `app.js` to send AJAX requests to PHP endpoints. Example:

```javascript
// In handleProductionSubmit function, add:
fetch('save_card.php', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(card)
});
```

Create `save_card.php`:

```php
<?php
$data = json_decode(file_get_contents('php://input'), true);
// Save to database...
echo json_encode(['success' => true]);
?>
```

## License

MIT License - Feel free to use and modify for your projects.
