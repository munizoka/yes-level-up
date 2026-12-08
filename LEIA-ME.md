# YES! Level Up — Finders 1 a Tech Team 2 v0.11

## O que está pronto
- Duas páginas: `index.html` (aluno) e `professor.html` (professor).
- Finders 1: três rodadas novas (36 desafios no total), cada uma com 10 questões objetivas e 2 quebra-gelos. O piloto original permanece disponível para compatibilidade.
- Finders 2: três rodadas com quatro alternativas por desafio, incluindo dois quebra-gelos de conversação sem nota. Os próximos níveis até Connect 2 seguirão esse formato. As salas antigas continuam usando a versão anterior.
- Explorers 1/2 e Tech Team 1/2: três rodadas de 12 desafios por nível, com quatro alternativas, enunciados em inglês e dois quebra-gelos sem nota.
- No quadro interativo, cronômetro local de 30 segundos, com pausa, +10 segundos e reinício. Atalhos A–D para alternativas, Enter para avançar e espaço para pausar quando o foco está no quadro.
- Efeitos sonoros opcionais, combo/XP por resposta, pódio e celebração no final. Sem dependências externas ou alterações nas regras para esses refinamentos.
- Revisão individual e resumo da turma ao concluir cada rodada.
- Para liberar as novas rodadas, publique o arquivo atualizado `database.rules.json` no Realtime Database; as salas antigas continuam válidas.
- Classic: professor controla a rodada. Race: cada aluno avança sozinho.
- QR Code real com o endereço da sala. Geração local, sem serviço externo de QR Code.
- Apelidos chegam a uma área privada; nada é publicado até aprovação. Alunos veem um apelido genérico por padrão.
- Moderação (aprovar/ocultar/renomear/remover), ranking calculado na área do professor e encerramento com exclusão da sala.
- Reconexão, indicador de conexão, envio único por pergunta e presença.
- Limpeza das salas expiradas ao abrir o painel. A expiração é 24 h e bloqueia acesso dos alunos; sem funções agendadas pagas. O professor ainda precisa abrir o painel para eliminar salas esquecidas.
- Treino offline original em `treino.html`.

## Configuração do Firebase (Spark, sem cartão e sem upgrade)

1. Acesse https://console.firebase.google.com/ e crie um projeto exclusivo: **YES Level Up**. Não adicione faturamento; não é necessário ativar Analytics.
2. Em Authentication → Sign-in method, ative **Email/Password** e **Anonymous**.
3. Ainda em Authentication → Users, crie a conta do professor com seu e-mail e senha. Guarde a senha para você. Copie o UID dessa conta.
4. Em Realtime Database, crie o banco no **modo bloqueado**, não no modo de teste. Escolha a região disponível.
5. Em Realtime Database → Rules, cole o conteúdo integral de `database.rules.json` e publique. NÃO utilize regras públicas.
6. Em Realtime Database → Data, crie um nó chamado `teachers`. Dentro dele, adicione uma chave cujo nome seja exatamente o UID do professor; seu valor deve ser o booleano **true**, não o texto "true". Não crie permissões de professor pelo navegador do aluno.
7. Em Project settings → General → Your apps, registre o app Web. Copie a configuração pública do SDK (não a senha, não uma chave de conta de serviço). Adicione também a URL do Realtime Database em `databaseURL` se ela não vier na configuração. Substitua os valores vazios em `firebase-config.js`.
8. Hospede todos os arquivos web juntos sobre HTTPS, por exemplo, em GitHub Pages. Não é necessário hospedar `database.rules.json` e este guia.
9. Se o Firebase exigir domínio autorizado para a autenticação, adicione o domínio do site em Authentication → Settings → Authorized domains.
10. Abra `professor.html` e faça login. Crie uma sala. Escaneie o QR Code a partir de outra aba anônima ou celular e faça o teste completo.

### Dados e segurança
A configuração pública do Firebase não substitui as regras de segurança. Não publique senhas nem chaves privadas. A conta de professor tem acesso apenas às próprias salas e deve constar na lista `teachers` administrada pelo console. Não solicite nome completo, telefone ou e-mail dos alunos. Identidades anônimas do Authentication não guardam apelidos; podem existir separadamente dos registros temporários do Realtime Database.

O plano Spark tem limites de uso. Não habilite o Blaze para este piloto. Encerrar e excluir a sala remove os dados do jogo em tempo real e o índice do professor; nenhuma informação nominal fica no banco do jogo. Caso a internet caia, aguarde a confirmação do encerramento. A limpeza de salas esquecidas ocorre no próximo acesso ao painel (sem serviços agendados). Se houver muitas turmas simultâneas, monitore o limite de conexões do plano gratuito.

### Antes de usar com uma turma
O piloto já foi executado em um celular. Para validar a atualização e todas as funções, use duas sessões independentes:
- professor entra, cria uma sala, QR abre a página do aluno;
- aluno entra, apelido original só aparece no painel privado;
- aprovar, ocultar e renomear são refletidos no ranking;
- dois celulares jogam Classic e Race;
- desconectar e reconectar, recarregar a página, recusar respostas duplicadas;
- remover aluno durante o jogo (não pode mais responder);
- excluir sala e confirmar no console que `rooms/<código>` e `teacherRooms/<UID>/<código>` desapareceram;
- testar tentativas de leitura de apelidos privados e alteração de pontuação como aluno; devem ser negadas.

### Observação sobre competição
Esta versão é um quebra-gelo informal, não uma prova. O professor calcula o ranking a partir das respostas gravadas. O banco de perguntas e o gabarito são código do navegador; um aluno tecnicamente habilidoso pode inspecioná-los, por isso não se deve usar este protótipo como avaliação de alto impacto.

QRCode.js (MIT) incluído localmente; consulte LICENSE-qrcodejs.txt.
