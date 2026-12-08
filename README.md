# Cricket Live Score Dashboard with Sportmicro API

Open-source cricket live score dashboard powered by the [Sportmicro](https://sportmicro.com) API. Explore Cricket data through a practical developer-focused example.

## Features
- Fetch data from Sportmicro
- Responsive developer-friendly interface
- Filtering and search where applicable
- Loading states
- Empty states
- API error handling
- Environment-based configuration
- Reusable data access layer
- Live event updates
- Event status and scores

## Prerequisites
Make sure you have the following installed:
- Node.js
- npm or yarn

## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/<publisher>/cricket-live-score-dashboard-sportmicro.git
   cd cricket-live-score-dashboard-sportmicro
   ```
2. Install dependencies:
   ```bash
   npm install
   // or
   yarn install
   ```
3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Set your `SPORTMICRO_API_KEY` in the `.env` file.

## Running the Application
To run the application in development mode:
```bash
npm run dev
// or
yarn dev
```

## Build the Application
To build the application for production:
```bash
npm run build
// or
yarn build
```

## Testing the Application
To run tests:
```bash
npm test
// or
yarn test
```

## Project Structure
```plaintext
src/
  |- components/  # React components
  |- pages/       # Next.js pages
  |- styles/      # Tailwind CSS styles
  |- utils/       # Utility functions
```

## Contributing
Feel free to submit pull requests or raise issues.

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Additional Resources
- [Sportmicro Documentation](https://docs.sportmicro.com/)