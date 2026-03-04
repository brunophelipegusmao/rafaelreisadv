# AGENTS.md

Este arquivo define as regras para agentes que trabalharem neste repositório.

## Contexto do projeto

- Projeto de site institucional de advocacia (estático).
- Linguagem principal de conteúdo: português (pt-BR).
- Stack atual: HTML + CSS puro, sem build tool, sem framework frontend.

## Estrutura atual

- `index.html`: página principal.
- `sources/css/`: estilos principais (`main.css`, `media.css`, `style-main.css`, `style-capa.css`).
- `sources/images/`: imagens e ícones.
- `public_html/`: arquivos públicos auxiliares/legado.

## Objetivo das mudanças

- Manter o site rápido, simples e fácil de publicar em hospedagem estática.
- Preservar identidade visual e tom profissional jurídico.
- Priorizar legibilidade, responsividade e clareza da mensagem.

## Regras de edição

- Não introduzir frameworks, bundlers ou dependências Node sem solicitação explícita.
- Preferir alterações incrementais em arquivos existentes.
- Manter nomes de classes e organização CSS consistentes com o padrão atual.
- Evitar mover arquivos de imagem sem atualizar todos os `src`/`url(...)`.
- Usar caminhos relativos coerentes (evitar quebrar links ao publicar em subpastas).
- Não remover conteúdo jurídico sem instrução explícita.

## Conteúdo e copy

- Escrever em pt-BR formal e direto.
- Evitar promessas absolutas de resultado jurídico.
- Corrigir ortografia/gramática sempre que tocar em textos.
- Manter consistência dos termos das áreas de atuação.

## Qualidade mínima (antes de concluir)

- Verificar HTML sem erros óbvios de sintaxe (tags fechadas, atributos válidos).
- Validar que todos os arquivos CSS referenciados em `index.html` existem.
- Conferir responsividade em larguras móveis (até 480px), tablet e desktop.
- Confirmar que imagens principais carregam corretamente.
- Revisar contraste, tamanho de fonte e legibilidade básica.

## Fluxo recomendado para agentes

1. Ler `index.html` e os CSS afetados antes de editar.
2. Fazer mudanças pequenas e focadas.
3. Revisar impacto visual geral (header, seções de atuação, footer).
4. Entregar resumo curto com arquivos alterados e riscos remanescentes.

## Convenções futuras (projeto novo)

- Se o projeto crescer, separar em:
  - `pages/` para páginas adicionais,
  - `components/` para blocos reutilizáveis,
  - `assets/` para imagens otimizadas.
- Só aplicar essa reorganização quando solicitado.
