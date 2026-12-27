# BMI Calculator

A responsive BMI calculator built as a solution to Frontend Mentor's [Body Mass Index Calculator challenge](https://www.frontendmentor.io/challenges/body-mass-index-calculator-brrBkfSz1T) using React, TypeScript, and Tailwind CSS.

[Live Demo](https://quirozdev.github.io/bmi-calculator/) · [Source Code](https://github.com/Quirozdev/bmi-calculator)

![BMI Calculator preview](./docs/screenshots/preview.webp)

## Table of Contents

- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Overview](#overview)
  - [Features](#features)
  - [Responsive Design &amp; Accessibility](#responsive-design--accessibility)
- [Demo](#demo)
  - [Desktop](#desktop)
  - [Tablet](#tablet)
  - [Mobile](#mobile)
- [Built With](#built-with)
- [Development Practices](#development-practices)
- [Author](#author)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Quirozdev/bmi-calculator.git
   cd bmi-calculator
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Start the development server:

   ```bash
   pnpm dev
   ```

   Open [http://localhost:5173](http://localhost:5173) to view the application.

## Overview

The BMI Calculator allows users to calculate their Body Mass Index based on their height and weight. It supports both metric and imperial measurement systems and displays the corresponding BMI classification and healthy weight range.

### Features

- Switch between metric and imperial measurement systems.
- Enter height and weight using the appropriate units.
- Calculate BMI based on the provided measurements.
- Display BMI results with their corresponding weight classifications:
  - Underweight
  - Healthy weight
  - Overweight
  - Obese
- Calculate and display the healthy weight range based on the user's height.
- Display a section explaining the limitations of BMI and factors it does not account for.
- Responsive layouts optimized for different screen sizes.

### Responsive Design & Accessibility

- Mobile-first responsive development.
- Responsive layouts and typography for mobile, tablet, and desktop devices.
- Native radio inputs for measurement system selection.
- Labeled form inputs and accessible selection controls.
- Visible hover and focus states for interactive elements.
- Semantic HTML structure.

## Demo

### Desktop

![Desktop demo](./docs/demo/desktop.gif)

### Tablet

![Tablet demo](./docs/demo/tablet.gif)

### Mobile

![Mobile demo](./docs/demo/mobile.gif)

## Built With

- [React](https://react.dev/) - UI library.
- [TypeScript](https://www.typescriptlang.org/) - Static type checking.
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework.
- [Vite](https://vite.dev/) - Frontend build tool.
- [pnpm](https://pnpm.io/) - Package manager.

## Development Practices

- Feature-based organization for BMI-related components and functionality.
- Reusable form components and controlled inputs.
- TypeScript types for measurement units and application data.
- Separate utility functions for BMI calculations, unit conversions, and healthy weight range calculations.
- Tailwind CSS v4 for responsive styling and custom design tokens.

## Author

- GitHub - [@Quirozdev](https://github.com/Quirozdev)
