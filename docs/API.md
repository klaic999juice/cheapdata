# CheapData API Documentation

## Overview

CheapData API provides endpoints for managing datasets, users, visualizations, and searches.

## Base URL

```
http://localhost:5000/api
```

## Authentication

All authenticated endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Endpoints

### Health Check

**GET** `/health`

Check if the API is running.

**Response:**
```json
{
  "status": "ok",
  "message": "CheapData API is running"
}
```

### Datasets

#### List Datasets
**GET** `/datasets`

Query Parameters:
- `page` (optional): Page number (default: 1)
- `limit` (optional): Results per page (default: 20)
- `search` (optional): Search term

#### Get Dataset
**GET** `/datasets/:id`

#### Create Dataset
**POST** `/datasets`

Request body:
```json
{
  "name": "Dataset Name",
  "description": "Description",
  "file": "file.csv",
  "is_public": true
}
```

#### Update Dataset
**PUT** `/datasets/:id`

#### Delete Dataset
**DELETE** `/datasets/:id`

### Users

#### Register
**POST** `/users/register`

Request body:
```json
{
  "username": "username",
  "email": "user@example.com",
  "password": "password"
}
```

#### Login
**POST** `/users/login`

Request body:
```json
{
  "email": "user@example.com",
  "password": "password"
}
```

#### Get Profile
**GET** `/users/profile`

### Search

#### Search Datasets
**GET** `/search`

Query Parameters:
- `q`: Search query
- `tags` (optional): Filter by tags
- `sort` (optional): Sort by (name, date)

### Visualizations

#### Create Visualization
**POST** `/visualizations`

Request body:
```json
{
  "dataset_id": 1,
  "name": "Chart Name",
  "chart_type": "bar",
  "config": {
    "x_column": "column1",
    "y_column": "column2"
  }
}
```

#### Get Visualizations
**GET** `/visualizations/:dataset_id`

## Error Responses

All errors return appropriate HTTP status codes with error messages:

```json
{
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

Common status codes:
- `400`: Bad Request
- `401`: Unauthorized
- `404`: Not Found
- `500`: Internal Server Error

## Rate Limiting

Rate limiting is applied to prevent abuse. Limits are:
- 100 requests per minute for authenticated users
- 10 requests per minute for unauthenticated users

---

For more details, visit the [GitHub repository](https://github.com/klaic999juice/cheapdata)