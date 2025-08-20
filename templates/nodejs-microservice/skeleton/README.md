# ${{ values.component_id }}

${{ values.description }}

## Getting Started

### Prerequisites

- Node.js 16 or later
- npm or yarn
{% if values.database %}- PostgreSQL database{% endif %}

### Installation

```bash
# Install dependencies
npm install

# Start the service in development mode
npm run dev
```

### Environment Variables

Create a `.env` file in the root directory with the following variables:

```
PORT=${{ values.port }}
{% if values.database %}DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=${{ values.component_id }}{% endif %}
```

## API Endpoints

- `GET /` - Welcome message
- `GET /health` - Health check endpoint
{% if values.metrics %}- `GET /metrics` - Prometheus metrics endpoint{% endif %}
- `GET /api/example` - Example API endpoint

## Testing

```bash
npm test
```

## Deployment

This service can be deployed using Docker. A Dockerfile is included in the repository.

```bash
# Build the Docker image
docker build -t ${{ values.component_id }} .

# Run the container
docker run -p ${{ values.port }}:${{ values.port }} ${{ values.component_id }}
```