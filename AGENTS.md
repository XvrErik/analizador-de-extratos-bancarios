# SkyBank: guia do projeto

## Objetivo

SkyBank é um projeto pessoal de análise de extratos bancários. A proposta é ajudar usuários a acompanhar entradas, saídas, saldos e relatórios financeiros por meio de uma interface web. O repositório atual é um protótipo estático de painel; não contém importação ou análise real de extratos.

## Tecnologias e execução

- HTML5 para a estrutura da página.
- CSS3 para apresentação e adaptações responsivas.
- JavaScript puro no navegador, sem framework ou biblioteca identificados.
- `localStorage` para guardar o primeiro nome informado pelo usuário.
- GitHub Pages para publicação, configurado em `.github/workflows/static.yml`.
- Não há manifesto de dependências, ferramenta de build ou suíte de testes no projeto atualmente.

Para desenvolvimento, abra `index.html` em um navegador. Para verificar a publicação, consulte a configuração do GitHub Pages e o workflow de implantação.

## Estrutura

```text
.
├── index.html                 # Página única e marcação do painel
├── style.css                  # Estilos gerais, cartões e responsividade
├── css/
│   └── pesquisa.css            # Estilos da barra de pesquisa
├── scripts/
│   ├── main.js                 # Saudação por horário e solicitação do nome
│   ├── ocultar.js              # Alternância de visibilidade do saldo
│   └── user.js                 # Arquivo vazio no estado atual
├── icons/                      # Ícones SVG usados pela interface
├── imgs/                       # Imagem de fundo usada pela página
├── .github/workflows/
│   └── static.yml              # Publicação automática no GitHub Pages
├── README.md                   # Descrição breve e endereço publicado
└── LICENSE                     # Licença MIT
```

Há também imagens PNG na raiz do repositório que não são referenciadas pelo HTML ou CSS atuais. `.agents/`, `.codex/` e `.aws/` existem, mas não contêm arquivos no estado analisado.

## Funcionalidades existentes

- Saudação que muda entre “Bom dia”, “Boa tarde” e “Boa noite”, conforme a hora local do navegador.
- Solicitação do primeiro nome com `prompt`; o nome é mostrado no cabeçalho e armazenado no navegador.
- Botão que alterna visualmente o saldo entre o valor fixo `R$ 200,00` e uma máscara.
- Painel visual com saldo, movimentações recentes, contas cadastradas, receitas e despesas.
- Seção visual de relatórios com resultado financeiro, seletor de mês, total de transações e lista TOP 10 despesas. Esses valores não são calculados a partir de extratos; a página apresenta valores iniciais estáticos e uma mensagem de lista vazia.
- Barra de pesquisa, navegação lateral e perfil estão marcados e estilizados, mas não têm comportamento funcional conectado no JavaScript atual.
- Workflow publica o conteúdo do repositório no GitHub Pages em atualizações da branch `main` e por execução manual.

## Persistência com `localStorage`

O único dado persistido é a chave `nome`, lida e escrita em `scripts/main.js`. Não há esquema ou migração de dados, nem persistência de saldos, contas ou movimentações. O armazenamento é local ao navegador e à origem do site.

O fluxo atual pede um nome enquanto a chave não existe ou está vazia. Se a pessoa cancelar o `prompt`, uma segunda solicitação é aberta; se continuar cancelando, o ciclo de solicitações continua. Entradas com espaços também não são normalizadas. O nome é inserido usando `innerHTML`, embora `textContent` seja mais apropriado para exibir texto fornecido pelo usuário.

## Organização e padrões atuais

- Mantenha a marcação da página em `index.html`, os estilos em `style.css` ou em uma folha temática sob `css/`, e os comportamentos em arquivos sob `scripts/`.
- Os elementos são associados principalmente por `id`; preserve IDs usados entre HTML, CSS e JavaScript ou atualize todas as referências relacionadas.
- Os scripts são carregados diretamente pelo HTML, sem módulos ou etapa de compilação.
- O conteúdo e as mensagens da interface estão em português; mantenha o idioma consistente (`lang="pt-br"`).
- Prefira nomes de variáveis e funções claros e comentários que expliquem decisões ou conceitos úteis para quem está aprendendo, em vez de comentários que apenas repetem a linha seguinte.

## Orientações para futuras implementações

1. Antes de alterar um comportamento, acompanhe o caminho completo entre o elemento HTML, o estilo e o JavaScript que o controla.
2. Implemente uma mudança pequena por vez e explique a responsabilidade de cada trecho novo, para que o código possa ser estudado e não apenas copiado.
3. Para texto fornecido pelo usuário, use `textContent` em vez de `innerHTML`. Valide e normalize os dados antes de armazená-los ou usá-los em cálculos.
4. Ao adicionar dados financeiros, defina uma estrutura consistente para transações (por exemplo, descrição, valor, tipo e data) e derive saldos e relatórios desses dados, evitando números duplicados ou fixos na interface.
5. Trate dados do `localStorage` como entrada que pode estar ausente ou inválida. Centralize o acesso quando a persistência crescer e explique as chaves e o formato armazenado.
6. Conecte controles visuais apenas quando seu comportamento estiver definido. Forneça rótulos acessíveis, estados vazios e feedback compreensível para teclado e tecnologias assistivas.
7. Ao mexer no CSS, confira larguras pequenas e grandes. Evite regras duplicadas e preserve a legibilidade das media queries.
8. Não introduza bibliotecas, serviços externos ou ferramentas de build sem necessidade clara; explique o que cada tecnologia acrescenta.
9. Depois de implementar uma funcionalidade, descreva como verificá-la manualmente no navegador. Se forem introduzidos testes ou comandos de validação, documente como executá-los.

## Pontos observados para revisão futura

- `scripts/user.js` está vazio e não é carregado por `index.html`.
- Os botões da navegação e os campos da busca ainda não têm lógica associada.
- As seções de movimentações, contas e relatórios usam conteúdo fixo; ainda não existe leitura de arquivos de extrato nem cálculo financeiro.
- O valor do saldo está repetido no HTML e em `scripts/ocultar.js`, então uma futura alteração pode deixar as duas fontes inconsistentes.
- A lógica do nome pode ficar presa em solicitações repetidas se o usuário cancelar, e a inserção via `innerHTML` deve ser substituída por inserção textual segura ao evoluir esse fluxo.
- Há regras de responsividade repetidas no CSS; futuras alterações devem considerar as regras existentes para evitar sobreposição inesperada.
- Os ícones dentro de alguns botões têm textos alternativos vazios ou pouco descritivos; os próprios controles também podem se beneficiar de nomes acessíveis explícitos.

<!-- codex-notification:instructions -->
## Codex notification signals

For the Codex notification extension, put exactly one of these hidden Markdown comments on its own line at the end of a final reply when applicable:

- <!-- codex-notification:question --> only when you have asked a question and are waiting for the user's answer before you can proceed.
- <!-- codex-notification:task-complete --> only when the entire requested task is complete, relevant checks have passed, and no required work, approval, clarification, deployment or external verification remains pending.

Do not emit a completion signal merely because a turn ended, a plan step finished, a subagent finished, work was interrupted, or you are blocked or waiting for input. If you are continuing independently, emit neither signal. These signals declare your status; they do not independently verify correctness. Never put them inside code fences or quote them as examples in the final reply.
<!-- /codex-notification:instructions -->
