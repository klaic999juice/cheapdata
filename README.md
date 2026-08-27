# CheapData

A modern data website platform for exploring, visualizing, and sharing datasets - inspired by datasika.com.

## Features

- 📊 Interactive dataset exploration and visualization
- 🔍 Full-text search across datasets
- 📈 Multiple visualization types (charts, graphs, tables)
- 🏷️ Dataset categorization and tagging
- 👥 Community dataset sharing
- 📥 Multiple data format support (CSV, JSON, Excel, etc.)
- 🔒 Privacy controls for datasets
- 📱 Responsive design for all devices

## Tech Stack

- **Frontend**: React, TypeScript, Plotly.js for visualizations
- **Backend**: Node.js/Express, PostgreSQL
- **Deployment**: Docker, AWS/Heroku

## Project Structure

```
cheapdata/
├── frontend/          # React web application
├── backend/           # API server
├── database/          # Database schemas and migrations
├── docs/              # Documentation
└── docker-compose.yml # Docker configuration
```

## Getting Started

### Prerequisites
- Node.js 16+
- PostgreSQL 12+
- Docker & Docker Compose (optional)

### Installation

1. Clone the repository
```bash
git clone https://github.com/klaic999juice/cheapdata.git
cd cheapdata
```

2. Install dependencies
```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

3. Set up environment variables
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

4. Run locally
```bash
# Backend
cd backend
npm run dev

# Frontend (in another terminal)
cd frontend
npm start
```

## Usage

1. Upload datasets in various formats
2. Browse and search available datasets
3. Create visualizations
4. Share datasets with the community
5. Collaborate and comment on datasets

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

MIT License - see [LICENSE](LICENSE) for details

## Roadmap

- [ ] Real-time collaborative editing
- [ ] Advanced statistical analysis tools
- [ ] API access for datasets
- [ ] Mobile app
- [ ] Machine learning integration

---

**Built with ❤️ to make data accessible to everyone**
