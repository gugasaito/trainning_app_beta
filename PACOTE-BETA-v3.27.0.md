# Full Body Tracker v3.27.0 · Web BETA

Pacote completo da FB-052, sobre a versão entregue v3.26.1. Inclui a FB-051 com os filtros de composição corporal. O destino é a raiz de `gugasaito/trainning_app_beta` no GitHub Pages.

Ao iniciar o treino, a contagem 3, 2, 1 precede o início do cronômetro. A sessão de treino oculta o cabeçalho global. A entrada no exercício mostra a barra subindo e abre a tela imersiva.

Na musculação, preencha carga e repetições para finalizar a série. Exercícios prescritos em segundos usam apenas a duração. A carga zero é válida. A comparação do efeito especial usa a série anterior do mesmo exercício. Após cada série com uma próxima pendente, o descanso começa automaticamente. O botão **Iniciar próxima série** abre a série seguinte. A última série libera **Finalizar exercício** e a conclusão dispara a queda de anilhas.

Interromper mantém as séries concluídas, descarta os valores da tentativa de série pendente e preserva as observações e o aparelho informado. O tempo da tentativa de exercício é descartado após a última série concluída, ou por inteiro se nenhuma série foi concluída naquele intervalo. O cronômetro do treino continua. O descanso exibido é transitório e recarregar a página mantém as séries salvas.

Firebase `full-body-tracker-beta`, armazenamento `fbt-beta:account-v3:` e cache `full-body-beta-v3270-20261201-1`. A configuração Firebase e os arquivos de regras e exemplo foram comparados com a branch do BETA. A validação local aprovou 182 testes. A validação visual no iPhone e a sessão autenticada no BETA ficam para depois da publicação manual.
