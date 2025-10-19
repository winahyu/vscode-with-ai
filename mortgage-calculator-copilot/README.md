# Mortgage Calculator

This project is a simple mortgage calculator application that allows users to calculate their monthly mortgage payments and total interest paid over the life of the loan. 

## Project Structure

```
mortgage-calculator
├── public
│   └── index.html          # HTML structure for the mortgage calculator
├── src
│   ├── css
│   │   └── styles.css      # CSS styles for the application
│   ├── js
│   │   ├── calculator.js    # Main logic for the mortgage calculator
│   │   └── utils.js        # Utility functions for calculations and formatting
│   └── tests
│       └── calculator.test.js # Unit tests for the calculator functions
├── package.json            # npm configuration file
├── .gitignore              # Files and directories to ignore by Git
└── README.md               # Project documentation
```

## Getting Started

To get started with the mortgage calculator application, follow these steps:

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd mortgage-calculator
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Open the application**:
   Open `public/index.html` in your web browser to use the mortgage calculator.

## Usage

- Enter the loan amount, annual interest rate, and loan term in years.
- Click the "Calculate" button to see the monthly payment and total interest.

## Running Tests

To run the unit tests for the calculator functions, use the following command:
```
npm test
```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.