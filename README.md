# Coolify Deploy — Exemplo (YouTube)

App super simples (Node + Express) para demonstrar deploy no Coolify. Sem banco de
dados, sem configuração extra.

## Rodar local

```bash
npm install
npm start
```

Abra http://localhost:3000

- `GET /` → página de boas-vindas
- `GET /health` → `{ "status": "ok" }`

O app respeita a variável de ambiente `PORT` (padrão `3000`). O Coolify injeta essa
variável automaticamente.

## Deploy no Coolify

1. **New Resource → Public/Private Git Repository**
2. Aponte para este repositório
3. O Coolify detecta Node automaticamente via **Nixpacks** (nenhum Dockerfile
   necessário)
4. Clique em **Deploy**

Pronto — o Nixpacks usa o script `start` do `package.json` para subir o servidor.
