# Shuffle-List-Manager-JS

Um aplicativo web interativo para gerenciar listas e realizar sorteios de forma dinâmica. Perfeito para organizar atividades de "amigo secreto" ou qualquer sorteio que necessite embaralhar uma lista de nomes.

## Objetivo

Este projeto foi desenvolvido como portfolio para demonstrar habilidades em desenvolvimento web com HTML, CSS e JavaScript vanilla, sem dependências externas.

## Funcionalidades

- **Adicionar Amigos**: Insira nomes na lista de participantes
- **Validação**: Previne nomes duplicados e campos vazios
- **Remover Participante**: Clique no nome para removê-lo da lista
- **Sortear**: Embaralha a lista e gera pares de presenteadores
- **Reiniciar**: Limpa toda a lista e recomeça do zero
- **Interface Responsiva**: Design limpo e fácil de usar

## Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilização e layout responsivo
- **JavaScript ES6**: Lógica da aplicação

## Como Usar

1. Abra o arquivo `index.html` no navegador
2. Digite o nome de um amigo no campo de entrada
3. Clique em "Adicionar" ou pressione Enter
4. Repita até adicionar todos os participantes
5. Clique em "Sortear" para embaralhar e gerar os pares
6. Use "Reiniciar" para começar novamente

## Estrutura do Projeto

```
shuffle-list-manager-js/
├── index.html          # Página principal
├── style.css           # Estilos da aplicação
├── js/
│   └── app.js          # Lógica da aplicação
├── assets/             # Recursos adicionais
└── README.md           # Este arquivo
```

## Funcionalidades Principais

### `adicionar()`
Adiciona um novo amigo à lista com validação de nomes duplicados.

### `sortear()`
Embaralha a lista de amigos e exibe os pares para o sorteio.

### `embaralha(lista)`
Implementa o algoritmo de Fisher-Yates para embaralhamento eficiente.

### `excluirAmigo(index)`
Remove um amigo específico da lista.

### `reiniciar()`
Limpa toda a lista e reseta a interface.

### `atualizarLista()`
Atualiza a exibição da lista de amigos com interatividade de clique.

## Características Técnicas

- Validação de entrada em tempo real
- Embaralhamento aleatório com distribuição uniforme
- Atualização dinâmica da interface sem reload
- Código limpo e bem comentado
- Sem dependências externas

## Como Executar

1. Clone ou baixe este repositório
2. Abra `index.html` em qualquer navegador moderno
3. Comece a adicionar nomes e aproveite!

## Autor

Desenvolvido como projeto de portfolio para demonstração de habilidades em desenvolvimento web.

## Licença

Este projeto está disponível para uso livre e educacional.
