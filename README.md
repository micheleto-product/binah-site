# Binah — site MVP gratuito

Plataforma de aprendizado guiado de judaísmo, em versão MVP gratuita e sem conta.

## O que tem nesta versão

- Home, Trilhas, Biblioteca e Progresso
- 5 trilhas abertas: Introdução ao Judaísmo (18 lições), História Judaica (14), Torá (8), Festas Judaicas (9) e Hebraico Básico (3), total de 52 lições
- Trilha Conversão ao Judaísmo marcada como em breve, fora do MVP
- Progresso local real no navegador (localStorage), sem backend, sem login, sem pagamento, sem comunidade e sem IA
- Biblioteca com glossário e cartões ligados às lições relacionadas
- App instalável (PWA): `manifest.webmanifest`, ícone SVG da marca (`assets/icons/icon.svg`, mesmo desenho) e ícones PNG 192/512/maskable gerados localmente (`tools/generate-icons.py`); o precache principal do service worker só lista arquivos existentes e os PNGs entram como opcionais, para um 404 nunca derrubar a instalação offline (teste em `tools/test-icons.mjs`) e service worker offline (`service-worker.js`) que guarda a casca do app e as páginas visitadas
- Compartilhamento e busca: páginas principais com meta description, Open Graph/Twitter e canonical (teste em `tools/test-meta.mjs`); quiz com embaralhamento justo Fisher-Yates nas opções, palavras e pares
- Busca na home e em Trilhas: encontra fases das 52 lições e termos do glossário ignorando acentos, mostrando concluída/próxima/bloqueada sem furar o desbloqueio sequencial; teste em `tools/test-search.mjs` (que também cobre a normalização das chaves de trilha '1' x '01')
- Palavra do dia na home: um termo do glossário (24 termos, mesma base do quiz de pares) por dia, com botão de ouvir a pronúncia, para criar o hábito de voltar
- Backup do progresso: exportar/importar arquivo JSON validado no cartão de preferências (Progresso/Perfil), para trocar de aparelho sem perder a jornada; teste em `tools/test-backup.mjs`
- Onboarding de primeira visita (meta, nível e lembrete opcional) e lembretes locais opt-in, tudo salvo neste aparelho em `assets/binah-app.js`, sem conta, sem servidor e sem push

## Rodar local

```bash
python3 -m http.server 8000
```

Depois abra http://localhost:8000

## Publicar

Site estático. Pode ser publicado gratuitamente na Vercel ou no GitHub Pages a partir da raiz deste repositório.
