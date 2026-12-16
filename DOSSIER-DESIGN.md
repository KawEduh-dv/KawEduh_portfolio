# Dossiê de design do portfólio KawEduh

## Decisão

A identidade do portfólio começa pelo autor, com o nome KawEduh, uma descrição direta do trabalho e o Discord. O Bedrock UI Manager merece um espaço próprio com captura real, versão e acesso ao download. Os addons entram como trabalhos publicados. O design usa uma base neutra, o azul da logo, tipografia legível e controles retos. O tema claro usa um fundo de papel e o escuro parte de carvão.

Públicos principais

- Quem quer conhecer o desenvolvedor e abrir uma conversa.
- Quem precisa baixar o editor ou ler a documentação de JSON UI.
- Quem quer descobrir um addon, confirmar o que ele faz ou chegar à publicação original.
- Quem consulta uma ficha ou um guia do PokéVox.

## Como um gerador chega a um site

Um modelo de linguagem recebe o pedido, as referências e o contexto disponível. A partir disso, produz textos e código para representar a estrutura, o estilo e o comportamento da página. Em um ambiente de desenvolvimento, etapas seguintes podem executar o build, abrir um navegador, observar o resultado e corrigir divergências. A qualidade depende tanto das decisões editoriais quanto da geração do código. Quando o pedido fixa o assunto e deixa a composição em aberto, estruturas frequentes, componentes de biblioteca e convenções aprendidas oferecem uma solução plausível de saída. A Anthropic descreve essa tendência em suas próprias ferramentas e mostra exemplos de como instruções visuais específicas mudam a saída. [Anthropic sobre o design de interfaces](https://claude.com/resources/articles/improving-frontend-design-through-skills) · [Anthropic sobre geração e avaliação](https://www.anthropic.com/research/harness-design-long-running-apps)

A revisão visual usa os padrões abaixo para localizar problemas de uso. Para atribuir a autoria de uma página, procure evidências como histórico de alterações e fontes dos materiais.

| Padrão | Problema prático | Critério para este site |
| --- | --- | --- |
| Abertura com um produto, título exagerado e vários botões | O visitante demora para descobrir quem fez o trabalho | Nome, atividade e Discord aparecem no primeiro bloco |
| Cartões equivalentes para tudo | O editor, um addon e uma página de ajuda parecem ter a mesma função | O editor recebe captura ampla e versão. O addon recebe capa e texto. A wiki e os outros addons entram em um índice |
| Textura e relevo em todas as áreas | Uma superfície decorativa compete com a leitura e com as capturas reais | Superfícies neutras e um relevo discreto nos controles. O azul identifica ações |
| Frases amplas sobre criatividade ou processo | O visitante fica sem um exemplo verificável do trabalho | Os textos citam recursos, publicações e decisões concretas |
| Ícones e microtítulos repetindo a categoria | O visitante precisa ignorar informação para encontrar o conteúdo | Cada título, imagem e link precisa justificar seu espaço |
| Animação aplicada a todo bloco | O texto principal demora a estabilizar durante a rolagem | A apresentação fica estática. O movimento acompanha duas demonstrações e respeita a preferência do sistema |

## Avaliação da versão anterior

| Tela | Observação | Alteração |
| --- | --- | --- |
| Home | O mesmo produto aparecia na introdução, no quadro lateral, numa faixa de distribuição e na navegação | A abertura apresenta KawEduh. Uma única seção reúne captura, versão, download e documentação |
| Home no celular | A primeira tela concentrava duas ações de navegação, dois botões de apoio e um menu de produto | Discord e Sobre ficam na introdução. Apoio usa links de texto. O download fica junto do editor |
| Contato | O botão principal abria uma issue pública no GitHub | O botão principal abre o perfil do Discord. O link de issues identifica problemas do site |
| Projetos | O destaque maior e as duas miniaturas repetiam o mesmo padrão de cartão | Capa inteira do Creative Secrets Catalog em um destaque com texto. CameraPlus, KawEduh PC e wiki em uma lista. O catálogo preserva as capas de todos os addons |
| Páginas internas | Fundos texturizados, bordas coloridas e sombras competiam com o conteúdo | Superfícies e títulos mais simples em downloads, ferramentas, documentação e wiki |

## Referências e aplicação

| Referência | O que observei | Aplicação |
| --- | --- | --- |
| [Anthropic, Improving frontend design through Skills](https://claude.com/resources/articles/improving-frontend-design-through-skills) | Uso recorrente de tipografia, cores e layouts previsíveis em exemplos da ferramenta | Especificar a função e a hierarquia de cada bloco antes de escolher estilos |
| [Anthropic, Harness design for long-running apps](https://www.anthropic.com/research/harness-design-long-running-apps) | Avaliação separada de originalidade, funcionalidade e qualidade visual | Conferir capturas e executar tarefas de navegação em vez de concluir pela aparência |
| [Nielsen Norman Group, Aesthetic and Minimalist Design](https://www.nngroup.com/articles/aesthetic-minimalist-design/) | Informação de baixo valor disputa atenção com o conteúdo essencial | Retirar a faixa de distribuição redundante e reduzir o peso do apoio |
| [Nielsen Norman Group, Characteristics of Minimalism](https://www.nngroup.com/articles/characteristics-minimalism/) | Uso estratégico de cor, espaço e hierarquia tipográfica | Fundo neutro e azul da marca em links e ações |
| [Nielsen Norman Group, Visual Design Principles](https://www.nngroup.com/articles/principles-visual-design/) | Escala e contraste orientam a ordem de leitura | O nome tem a maior escala e a captura tem espaço próprio |
| [Brittany Chiang](https://brittanychiang.com/) | Identidade e experiência do autor aparecem junto de evidências de trabalho | Apresentação em primeira pessoa com projetos identificáveis |
| [Josh W. Comeau, Effective Dev Portfolio](https://www.joshwcomeau.com/effective-portfolio/) | O portfólio deve facilitar a leitura do trabalho para o público que o visita | Dar contexto explícito ao editor, aos addons e à autoria |
| [Blockbench](https://blockbench.net/) | A interface do programa serve de demonstração do próprio produto | Usar a captura existente do editor com legenda e ampliação |
| [Visual Studio Code, Downloads](https://code.visualstudio.com/Download) | Rótulos explícitos de plataforma ajudam a escolher o arquivo | Manter plataforma e versão no fluxo de download |
| [GOV.UK, Writing for GOV.UK](https://www.gov.uk/guidance/content-design/writing-for-gov-uk) | A redação parte da informação que a pessoa busca | Nomear destinos e evitar descrições que repetem títulos |
| [GOV.UK Design System, Button](https://design-system.service.gov.uk/components/button/) | A ação principal precisa de uma hierarquia visual distinta | Usar destaque de botão onde há uma ação principal de fato |
| [W3C, WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Critérios sobre reflow, foco, contraste, texto alternativo e tamanho de alvo | Testar teclado, zoom, temas e larguras pequenas |
| [MDN, prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) | A preferência do sistema pode reduzir movimento não essencial | Manter mídia e links acessíveis com animações desligadas |
| [Creative Secrets Catalog, publicação do autor](https://www.curseforge.com/minecraft-bedrock/addons/creative-secrets-catalog) | Seis abas, grupos expansíveis e acesso pelas setas ao lado do livro | Usar essa implementação como exemplo editorial em vez de texto genérico |

## Critérios de verificação

- Identificar autor e especialidade na primeira tela em 390 e 1440 px.
- Abrir o perfil fornecido pelo autor pelo Discord na home e na página Contato.
- Abrir a issue pelo link rotulado para problemas do site.
- Chegar da home ao download e à documentação do editor, ao catálogo e à wiki.
- Verificar a captura ampliada com teclado e retorno de foco ao fechá-la.
- Conferir capas inteiras, ausência de rolagem lateral e contraste nos dois temas.
- Trocar entre português, inglês e espanhol mantendo a rota correspondente.
- Exercitar seleção de idioma, movimento reduzido, busca, downloads e links internos.

As referências cobrem princípios e implementações públicas. A revisão usa inspeção visual e testes automatizados. Preferência estética e compreensão por visitantes reais são questões para observação com pessoas, além dos testes técnicos.

## Fluxo para criar novas páginas

1. **Começar pelas perguntas do visitante.** Registrar a tarefa principal, a informação necessária e o próximo destino. Para um addon, isso significa explicar o comportamento no jogo, mostrar uma captura relevante e ligar à publicação.
2. **Montar o conteúdo antes da decoração.** Usar textos em primeira pessoa quando a página trata de autoria. Separar o que o autor fez, como se usa e onde se confirma. Mostrar números, versões e datas apenas quando a publicação correspondente oferece comprovação.
3. **Escolher a composição por tipo de conteúdo.** Usar proporções naturais das capas, links para navegação e botões onde há uma ação destacada. Criar uma característica reconhecível com logo, cor e escala tipográfica. Evitar importar um pacote de componentes para resolver elementos que o navegador fornece.
4. **Revisar em duas passagens.** Primeiro, abrir a página no celular e no desktop e executar as tarefas principais com mouse e teclado. Depois, ler a página em voz alta e identificar frases que poderiam aparecer em qualquer portfólio. Substituir cada frase ampla por uma decisão, uma entrega ou um link específico.

Uma instrução para páginas futuras pode descrever a pauta assim. Use apenas as capturas autorizadas do projeto. Faça a primeira tela responder quem fez o trabalho e para que ele serve. Dê uma ação principal à página. Mostre a composição em 390 e 1440 px e confira as tarefas em português, inglês e espanhol.
