# NOIR

Site estático da Noir, baseado no HTML fornecido. Projeto recente: https://rumo-nr.vercel.app/.

## Publicação
Importar este repositório na Vercel. Framework: Other. Diretório raiz: `./`. Sem comando de build; publicar os arquivos da raiz.

## Contatos e música
Editar `assets/config.js`: `whatsapp` (55 + DDD + número), `instagram` (usuário sem @), `audio` (caminho local, por exemplo `assets/tema.mp3`). Os valores são públicos; nunca inserir senhas ou tokens.
Até configurar o WhatsApp, o formulário apenas copia um resumo e informa que nada foi enviado. Instagram aparece como “em breve”.
O player fica oculto até receber a versão instrumental escolhida. O áudio sem identificação do arquivo original não foi publicado como se fosse Make You Whole ou Worry. A reprodução é opcional, iniciada pelo visitante.

## Segurança e limites
JavaScript externo; CSP restringe scripts à própria origem, bloqueia iframes, plugins e submissão de formulários. Cabeçalhos nosniff, anti-iframe, referrer e permissões configurados na Vercel. Nenhum backend, segredo, banco ou envio de dados no site. Dados digitados só vão à área de transferência ou, após configuração, ao WhatsApp por ação explícita.
Google Fonts recebe requisições para carregar fontes. Não há analytics.
Os cabeçalhos só podem ser confirmados em produção após publicar. Uma revisão de código não garante ausência de todas as vulnerabilidades.
