# Development Notes

This document will be used as our guideline in development of the project

## Backend Project

This is a FastApi project

### Adding Models

Creating new models

**Generating new alembic revisions**

__NOTE: The commands below are executed from the backend folder__

Here is the prompt for new alembic revision:


```bash
alembic revision --autogenerate -m "<your message here>"
```

Upgrading the database

```bash
alembic upgrade head
```

### Running the App

Here is the command to run the backend project. We run from the backend folder.

```bash
fastapi dev app\\main.py
```


## Frontend Project

This is a React project

### Executing the code
```bash
npm run dev
```