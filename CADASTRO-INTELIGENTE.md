# Cadastro inteligente — protótipo em revisão

**Ainda não implantado nem validado em produção.** As alterações estão somente na branch `feature/cadastro-inteligente`.

## Fluxo
1. Entre em `admin.html` e clique em **Cadastro inteligente com IA**.
2. Selecione fotos consecutivas e clique em **Organizar fotos**.
3. Clique em **Identificar com IA**. A opção **Publicar automaticamente após a IA** vem marcada, conforme solicitado. Desmarque-a para revisar primeiro.
4. O sistema analisa janelas de até 6 fotos com sobreposição de 2 fotos, compara decisões sobre pares adjacentes e separa os grupos em caso de divergência.
5. Se a opção automática estiver ativa, os anúncios identificados são inseridos em `items` com `price: null`, `status: disponivel` e fotos no bucket `fotos`.
6. Entre no painel para editar preços e demais campos. A vitrine atual exibe preço vazio quando ele é nulo.

## Configuração
- No projeto Supabase, configurar os secrets `GEMINI_API_KEY` e `CATALOG_ADMIN_UIDS` (UUID dos usuários administradores, separados por vírgula).
- Implantar `catalog-ai` com Supabase CLI ou dashboard. Exemplo: `supabase functions deploy catalog-ai`.
- Conferir as políticas RLS de `items` e Storage `fotos` para que somente administradores possam escrever. A função de IA verifica o UUID autorizado, mas os uploads/inserts feitos pelo navegador dependem das políticas RLS.
- Testar inicialmente com um projeto de teste e poucas fotos, antes de ativar publicação automática na loja real.
- Verificar se a coluna `price` aceita NULL no banco.
- Não armazenar chaves de IA em `config.js` ou no GitHub.

## Limitações e cuidados
- **Publicação automática não tem revisão prévia**: agrupamentos e nomes incorretos podem ir ao ar.
- A IA pode confundir box com livros separados. A sobreposição reduz, mas não elimina o risco.
- Se o usuário fechar a página após publicar, não há persistência dos grupos locais nem proteção contra reenviar as mesmas fotos em uma nova sessão.
- O envio de imagens e a criação de itens não são uma transação única. Em falhas de rede, pode ser necessário verificar se um item já foi criado.
- A ordenação por `lastModified` pode divergir da ordem de captura após transferências.
- Não há consulta de ISBN, limites de gasto por usuário, testes automatizados ou identificação de duplicatas.
- Uso da Gemini API sujeito a quotas e eventual cobrança.
- A publicação sem preço é visível na vitrine, mas a interface não mostra texto como “Preço a combinar”; ela apenas omite o valor.

## Próximas etapas recomendadas
1. Implementar chave idempotente por importação para impedir anúncios duplicados.
2. Adicionar persistência de rascunhos e progresso de upload.
3. Melhorar identificação e validação de produtos com confiança baixa.
4. Testar com o lote real de 10 fotos (3 de O Silmarillion, 2 de O Hobbit, 4 do box O Senhor dos Anéis, 1 de Recursão).
