# Node.js Calculator

A simple calculator web application built with Node.js and Express.js featuring a clean, dark-themed interface.

## Features

- Form-based calculator interface
- Basic arithmetic operations (Addition, Subtraction, Multiplication, Division)
- Server-side calculation processing
- Real-time connection status
- Responsive design
- Input validation and error handling

## Technologies Used

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, JavaScript
- **Styling**: Custom CSS with dark theme

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd calculator
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## Usage

1. Enter the first number in the "First Number" field
2. Select an operation from the dropdown menu
3. Enter the second number in the "Second Number" field
4. Click the "Calculate" button to get the result

## API Endpoints

- `GET /` - Serves the calculator interface
- `POST /api/calculate` - Performs calculations
- `GET /api/health` - Health check endpoint

## Project Structure

```
calculator/
├── server.js              # Main server file
├── package.json           # Dependencies and scripts
├── views/
│   └── index.html        # HTML template
└── public/
    ├── css/
    │   └── style.css     # Styles
    └── js/
        └── script.js     # Client-side JavaScript
```

## Development

To run in development mode with auto-restart:
```bash
npm run dev
```

## License

MIT License