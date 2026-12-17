# Cadastro inteligente — versão inicial

Esta implementação está em uma branch separada e **não foi implantada nem testada em produção**.

## O que já existe
- `importar.html`: upload de fotos, revisão visual, divisão/união manual de grupos, campos de nome, descrição, categoria e preço, publicação sequencial na tabela `items` e bucket `fotos`.
- `supabase/functions/catalog-ai/index.ts`: função autenticada que chama Gemini sem expor a chave no navegador.

## Configuração necessária
1. No Supabase do projeto, configure os secrets `GEMINI_API_KEY` e `CATALOG_ADMIN_UIDS` (IDs UUID dos usuários autorizados, separados por vírgula). Nunca coloque a chave em `config.js` ou no GitHub.
2. Implante a Edge Function `catalog-ai` pelo Supabase CLI ou dashboard. Exemplo: `supabase functions deploy catalog-ai`.
3. Confirme as políticas RLS da tabela `items` e do bucket `fotos`: somente administradores devem inserir, alterar ou excluir. A função exige UUID autorizado, mas a publicação direta no navegador também depende das políticas do banco.
4. Abra `importar.html` após autenticar-se em `admin.html`. Ainda não há link automático no painel.
5. Faça o primeiro teste com 3–6 fotos e preços fictícios em ambiente de teste, antes de publicar produtos reais.

## Limitações da primeira versão
- A separação por IA ocorre em lotes de até seis fotos: um produto cujas fotos cruzem a fronteira entre lotes poderá ser dividido. **Revise e una esses grupos manualmente.**
- A ordenação usa `lastModified` e nome de arquivo, que podem não corresponder à captura original após transferências.
- A publicação exige nome e preço, mas ainda não persiste rascunhos no servidor nem possui retomada após fechar a página.
- Não há detecção automática de duplicatas nem consulta externa de ISBN.
- Não há garantia de precisão da IA; sempre revise os anúncios.
- O uso da Gemini API pode gerar custos conforme seu plano e cotas.

## Próximas melhorias
- Link no painel administrativo, prévia com reordenação e fronteiras entre lotes.
- Rascunhos persistentes e prevenção de publicação duplicada.
- Consulta de ISBN, verificação de custo/cotas e testes automatizados.
