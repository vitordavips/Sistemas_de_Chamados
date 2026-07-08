# backend/app/main.py
# ---------------------------------------------------------------------------
# Ponto de entrada da API do Sistema de Chamados.
# Este arquivo cria a aplicação FastAPI e define rotas mínimas.
# Está pronto para ser expandido com modelos e routers depois.
# ---------------------------------------------------------------------------

from fastapi import FastAPI
from fastapi.responses import RedirectResponse

# ---------------------------------------------------------------------------
# Criação da instância da aplicação FastAPI.
# O título e a versão aparecem na documentação automática (/docs).
# ---------------------------------------------------------------------------
app = FastAPI(
    title="Sistema de Chamados API",
    description="API para gerenciamento de chamados de suporte.",
    version="0.1.0",
)


# ---------------------------------------------------------------------------
# Rota de health check.
# Retorna um JSON simples indicando que o serviço está no ar.
# Usada pelo Docker Compose e por ferramentas de monitoramento.
# ---------------------------------------------------------------------------
@app.get("/health")
def health_check():
    """Verifica a saúde da aplicação."""
    return {"status": "ok"}


# ---------------------------------------------------------------------------
# Rota de redirecionamento para a documentação automática.
# O FastAPI gera a documentação em /docs (Swagger UI) automaticamente.
# Aqui apenas redirecionamos para facilitar o acesso.
# ---------------------------------------------------------------------------
@app.get("/docs")
def redirect_to_docs():
    """Redireciona para a documentação automática do FastAPI."""
    return RedirectResponse(url="/docs")


# ---------------------------------------------------------------------------
# Rota raiz — retorna informações básicas da API.
# ---------------------------------------------------------------------------
@app.get("/")
def root():
    """Rota raiz com informações da API."""
    return {
        "projeto": "Sistema de Chamados",
        "documentacao": "/docs",
        "health": "/health",
    }
