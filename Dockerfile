FROM node:20-alpine AS frontend-build
WORKDIR /app/frontend
COPY 客語/frontend/package*.json ./
RUN npm install
COPY 客語/frontend/ ./
RUN npm run build

FROM python:3.12-slim
WORKDIR /app
COPY 客語/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY 客語/backend/ ./backend/
COPY --from=frontend-build /app/frontend/dist ./frontend/dist
ENV PYTHONUNBUFFERED=1
EXPOSE 10000
CMD ["sh", "-c", "uvicorn backend.main:app --host 0.0.0.0 --port ${PORT:-10000}"]
