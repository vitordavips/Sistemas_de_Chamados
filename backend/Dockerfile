# backend/Dockerfile
# ---------------------------------------------------------------------------
# Dockerfile para o backend FastAPI do Sistema de Chamados.
# ---------------------------------------------------------------------------

# Imagem base Python 3.12 slim (leve e suficiente para FastAPI)
FROM python:3.12-slim

# Define variáveis de ambiente para evitar arquivos .pyc e buffer de stdout
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

# Diretório de trabalho dentro do container
WORKDIR /app

# Copia o arquivo de dependências primeiro (aproveita cache do Docker)
COPY requirements.txt .

# Instala as dependências do projeto
RUN pip install --no-cache-dir -r requirements.txt

# Copia todo o código do backend para o container
COPY . .

# Expõe a porta que o uvicorn irá escutar
EXPOSE 8000

# Comando para iniciar o servidor com hot-reload (desenvolvimento)
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]
