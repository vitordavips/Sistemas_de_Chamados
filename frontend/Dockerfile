# frontend/Dockerfile
# ---------------------------------------------------------------------------
# Dockerfile para o frontend React/Vite do Sistema de Chamados.
# ---------------------------------------------------------------------------

# Imagem base Node 20 Alpine (leve e ideal para desenvolvimento)
FROM node:20-alpine

# Diretório de trabalho dentro do container
WORKDIR /app

# Copia o package.json primeiro (aproveita cache do Docker)
COPY package.json .

# Instala as dependências do projeto
RUN npm install

# Copia todo o código do frontend para o container
COPY . .

# Expõe a porta que o Vite dev server irá escutar
EXPOSE 5173

# Comando para iniciar o servidor de desenvolvimento acessível externamente
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
