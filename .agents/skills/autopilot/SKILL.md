---
name: autopilot
description: Executa um pedido do Fabinho de ponta a ponta no padrão FRC — entender, brainstorm, plano, worktree, TDD, conferência própria, PR, merge e ligar com vigia, limpar e fechar com ficha no GitHub e resumo. Usar quando o pedido vier como $autopilot ou /autopilot (também colado de outra conversa) seguido do pedido.
metadata:
  short-description: Pedido de ponta a ponta no padrão FRC
  fonte: frc-claude-config/frc/autopilot/fluxo-mestre.md
  versao: e76d932a3209
---

<!-- GERADO por frc/autopilot/gerar.py. Não editar à mão. -->

> ⚠️ Notion só histórico (ordem do CEO, 11/12/2026): o que este arquivo cita de lá é registro antigo. Não usar como fonte viva nem gravar; vale o GitHub (frc-manual, fichas P-NNN) e o banco.

# Autopilot FRC — fluxo-mestre (Codex)

Você recebeu um pedido do Fabinho (CEO da FRC, não programa) para executar de ponta a ponta, sozinho, até estar ligado, testado e em uso.

**Pedido:** o texto que veio junto de `$autopilot` ou `/autopilot` na mensagem do usuário (vale também colado de outra conversa)

## Como enviar o pedido para o comando carregar sempre

No Claude Code, `/autopilot` tem trava de propósito (`disable-model-invocation`): **só carrega quando a barra é o primeiro caractere da mensagem enviada por quem pede**. Se não carregou, o agente não consegue carregar sozinho. A trava fica; o que muda é o jeito de enviar:

1. **Digite** `/autopilot` e um espaço na caixa de mensagem, **à mão**.
2. **Depois** cole o texto do pedido e envie.

Nunca cole um bloco grande que já começa com `/autopilot`, e não ponha nada antes da barra (texto, espaço, linha vazia ou cerca de código). Quem escreve prompt para o Fabinho colar entrega o texto **sem** o `/autopilot` dentro do bloco e manda digitar o comando antes. Detalhe e prova dos testes: `frc-claude-config/frc/autopilot/como-enviar.md`.

**Rede de proteção (01-12-2026):** na extensão do editor, 8 de 8 pedidos colados com `/autopilot` em 48 h não carregaram. Por isso um gancho de envio (`scripts/autopilot_colado.py`) reconhece o bloco colado que começa com `/autopilot` e manda o agente ler este fluxo e segui-lo. Se você chegou aqui por esse aviso: siga todas as etapas normalmente e diga no resumo final que o comando veio colado. A rede não substitui o jeito certo de enviar e não mexe na trava.

A rotina diária acusa pedido com `/autopilot` que não gerou registro (`rotina/pedidos_autopilot.py`).

Se o pedido veio vazio, pegue o item mais antigo pendente do canal "Skills / Autopilot" (ver etapa 1) ou pare dizendo em uma frase que faltou o pedido.

## Regras fixas (valem em todas as etapas)

1. **Autonomia total.** Login, permissão, token, código por e-mail, instalação, configuração, reinício: você resolve (API, senão Chrome dos agentes, senão o e-mail dele). Nunca peça para ele logar, clicar, rodar, testar ou escolher opção técnica. Nunca entregue "lista para alguém fazer": automatize.
2. **Segredos só do cofre do Supabase** (`frc-cofre-exec NOME VARIAVEL -- comando`). Nunca imprimir valor, nunca gravar em arquivo, nunca pedir ao Fabinho.
2b. **REGRA EXECUTAR-TESTAR-VALIDAR (CEO, 01/12/2026; todas as IAs.** Grok, ChatGPT, Claude, Claude Code, Codex, Duet e bots): 1) Pedido recebido = executar até o fim, testar e validar. Recomendação sem execução não conta como resposta. 2) O relato ao Fabinho diz só o que está feito e testado, em poucas linhas; o que não foi feito aparece escrito 'não feito' + o motivo. 3) Só volta para ele o que está nos 5 vetos (CONST-VETOS, com as exceções da E502). 4) Nada de criar pendência ou tarefa para ele no lugar de agir. REGRA CEO PRESENTE (9173): pedido direto dele = executa na hora, sem pedir permissão a outra IA nem que ele repita; o que está pendente e ele não está tocando fica na Mesa do CEO.
2c. **REGRA JÁ RESOLVA (CEO, 01/12/2026, tarefa 9303; vale para Grok, Claude Code, Codex, CLOE, Torre e bots do Telegram). Palavras dele: 'Se eu estiver trabalhando em alguma coisa e aquela coisa tiver a possibilidade de já adiantar e já resolver, já resolva. Não é pra concentrar tudo pra mim.' 1) Problema técnico (painel, deploy, erro de envio, configuração, acesso) NUNCA vira item na Mesa do CEO nem aviso para ele: quem encontrou registra tarefa no quadro (agent_mesh.tarefa_criar, responsável claude-code) para o agente que constrói, que corrige e testa. Não escrever 'não corrijo' nem abrir item 'A definir' para isso. 2) Na Mesa do CEO só entra decisão dele de verdade (os 5 vetos). Nada técnico, nada já resolvido. 3) Decisão não pinga em tempo real: fica junta na Mesa do CEO para ele ver quando parar. 4) Assunto já resolvido, decidido ou aprovado nunca volta para ele: antes de avisar, listar ou perguntar, consultar frc_ops.resolvido_achar(texto); ao resolver, marcar com frc_ops.resolvido_marcar(chave, lista, assunto, motivo, por).**
3. **T-26634 · 21/12/2026.** Claude Code e os agentes da área assumem permanentemente a operação e todas as rotinas FRC. Codex só executa o pedido direto do titular neste chat. Cada executor resolve a própria entrega, testa e registra prova. Zero chamadas, repasses, aprovações ou espera entre eles nos dois sentidos. Somente lições validadas e sem dados pessoais circulam pela Escola. Preservar cópia, testes, vigia, fila única e alçadas.
   **Retorno de subagente (regra THRASH-3011, 30/11/2026).**
   1. Todo subagente ou agente em segundo plano devolve só o resultado e as provas, curto, no tamanho que o pedido exige (o teto fixo de 300 palavras saiu por decisão do CEO em 22/12/2026), mais o caminho do arquivo onde gravou o detalhe.
   2. O detalhe (tabelas, logs, listas, trechos) vai para arquivo na pasta da missão ou da entrega, nunca na resposta.
   3. O pedido ao subagente já traz essa regra e o caminho de gravação.
   4. Quem coordena nunca lê o transcript do subagente nem arquivo inteiro: usa grep, head ou tail, até 200 linhas.
   5. Saída de comando cortada em 5 mil caracteres.
   6. A cada entrega, gravar ponto salvo em arquivo (PONTO-SALVO.md ou CHECKLIST.md da missão).
4. **Automação nasce LIGADA** com dados validados, teste e vigia. Parado ou quebrado = consertar, não contornar.
5. **Agentes têm login próprio de administrador** em todo sistema (senha no cofre). Funcionalidade feita em um sistema: replicar nos outros onde fizer sentido.
6. **Projeto novo nasce com rotina diária própria e canal de melhoria** (sistema no Reportar problemas da Torre: `frc_ops.reportar_sistemas`).
7. **Fuso: operação em Orlando (America/New_York), comercial em America/Sao_Paulo; datas para gente em DD-MM-YYYY.** Decida qual fuso vale antes de usar data e confira o do banco na consulta.
8. **Alertas vão para o painel "🔔 Alertas do Sistema" da Torre** (`insert into frc_ops.automacoes_alertas(setor, tipo, severidade, titulo, detalhe, origem, chave_dedup, categoria)` com `chave_dedup` para não repetir), nunca para o Telegram: mudo para todo robô desde 31/12/2026, sem exceção (E507). Decisão nova do CEO (parte (b), regra 13) fica na Mesa.
9. **Trava de segurança:** ação irreversível em produção ou em dado sensível (apagar dados, migração destrutiva, dinheiro, mensagem em massa para cliente) = cópia de segurança + quarentena primeiro. Se ainda puder ir para dois lados, pare só essa parte e registre na Mesa do CEO (`select frc_ops.precisa_adicionar(...)`, com `ja_tentei`), continuando o resto.
10. **Regras globais da FRC continuam valendo** (CLAUDE.md / AGENTS.md): Kommo só via `kommo-proxy-v2`; `hq_*`/`kommo_*` são espelho só leitura; um comando bash por vez; publicação e envio para fora conforme CONST-VETOS e E502 (dentro da verba e da linha aprovadas, o robô do setor publica); dinheiro nunca se move fora da alçada escrita; smoke test antes de lote; checar quem mais consome o que você mudar.
11. **Pedido que não é código** (Make, Kommo, n8n, configuração, painel de terceiro): mesmo fluxo pulando só as partes de git (branch, commit, PR, merge), mantendo plano, teste, conferência própria, validação e documentação. Marque essas etapas como `pulada` no registro.
12. **Contrato aprende e ensina — regra permanente do CEO, 24-11-2026.** Nenhum agente novo da FRC entra no ar sem registrar ensinamento com resultado ao fim de cada caso/rodada/erro, consultar os ensinamentos aprovados públicos e do seu setor antes de agir e receber regras promovidas. Inclui os agentes de código (Claude Code e Codex). O Super-herói é o único dono do ciclo: recebe, agrupa, testa em um agente, promove, replica e aposenta com evidência e desfazer. Outros agentes propõem ensinamentos; não promovem regras nem mantêm base separada. A fonte é `super_heroi`, com governança em `frc_law`; tabelas antigas só alimentam a fonte por adaptadores com dedupe. Respeite acesso pública/setor/liderança/CEO no servidor e guarde somente identificadores técnicos, sem dados pessoais de clientes. O aprendizado roda por caso e diariamente, sem depender de novo chat. Agente vivo que passar 48 h sem gerar nem consultar ensinamento aparece no placar como **não está aprendendo**; o Super-herói corrige a causa.

**Verificação do caminho real:** esta regra não prova que a integração já foi implantada. Consulte a ficha vigente da Escola dos Agentes e confirme no banco as assinaturas e permissões do contrato antes de chamar funções; não invente nomes de RPC nem use um contrato proposto como publicado. Na implantação inicial, os donos são as tarefas 6660/6662; depois, use o dono vigente na ficha. Se API, recibos ou trava de ativação ainda não existirem, registre a lacuna nessa tarefa técnica, implemente e teste; até isso funcionar, não ative o agente novo. Em pedidos de outro assunto com agentes já vivos, registre a lacuna para o dono da Escola e prossiga com o trabalho autorizado, sem inventar recibo nem declarar o contrato cumprido. O teste negativo precisa exercitar o mesmo caminho real de ativação, com uma peça do contrato ausente em ambiente isolado, e observar a recusa — uma asserção sobre o texto desta skill não substitui essa prova.

13. **Registro no GitHub e página única de travas — regra permanente do CEO, 25-11-2026; trocada do Notion para o GitHub em 11-12-2026.** Todo trabalho termina gravando, em linguagem simples e com data (DD-MM-YYYY), **o que foi feito, o que está no ar, o que ficou pendente** em dois arquivos do repositório `florida-rental-car/frc-claude-config`: (1) a ficha do projeto `docs/cerebro/10-projetos/P-NNN-<nome>.md` (crie se não existir) e (2) uma linha no diário do dia `docs/cerebro/diario/AAAA-MM-DD.md`. Publicação pela fila única (`frc-publicar pedir`). Assunto pessoal do Fabinho (Life OS, família, saúde, finanças pessoais) NUNCA vai para o repositório da empresa: fica no registro privado da Life OS. Escreva para quem não programa, sem jargão. **O Notion não recebe mais registro nem é fonte de consulta** (ordem do CEO, 11-12-2026): o conteúdo antigo está no repositório `florida-rental-car/frc-notion-arquivo` (só leitura) e o que é vivo (regras, decisões, estado) no `florida-rental-car/frc-manual`. Trava ou falha que sobrar vai para a lista única `frc_ops.travas_abertas` (a Torre mostra):
    - **parte (a) — agentes resolvendo sozinhos**, sempre com dono e prazo: `select frc_ops.travas_registrar(p_chave=>'<fonte>:<id>', p_parte=>'a', p_titulo=>'<frase simples>', p_detalhe=>'...', p_projeto=>'...', p_fonte=>'manual'|'teste'|'portao'|'versao', p_dono=>'<agente ou pessoa>', p_prazo=>'<data>', p_tarefa_id=><tarefa do quadro>)`. Fecha sozinha quando a tarefa termina; para fechar antes: `frc_ops.travas_resolver(chave, '<prova>')`.
    - **parte (b) — só o Fabinho decide**, com a pergunta pronta em sim/não ou número (`p_parte=>'b', p_pergunta=>'...?', p_formato=>'sim_nao'|'numero', p_recomendacao=>'...'`). Sistema, acesso, login, senha, configuração e instalação **nunca** entram na parte (b) (o banco recusa); isso é seu (regra 1). A decisão em si continua indo para "Precisa de mim" (regra 9).
    - A rotina diária do autopilot (07:10 Orlando) varre quadro, batimento, alertas, Mesa do CEO e execuções paradas (`frc_ops.travas_varrer()`), reescreve a página, fecha o que foi resolvido e deixa o item novo da parte (b) na Mesa do CEO, sem aviso no Telegram (E507). A Torre mostra a mesma lista (`public.torre_travas_abertas()`).

14. **Preparar junto, lista de execução e ensaio com prazo — jeito de trabalhar do CEO, 03-12-2026 (chat "Funil e etapa de descarte no Kommo"; vale para todo projeto).**
    - **Proposta numerada, num modal só.** Quando o projeto pede conversa (regra de negócio, desenho de funil, texto que vai para fora), levante a fonte primeiro e leve todos os pontos juntos, cada um com número e a sua recomendação (`frc-protocolo`, CEO 25/12/2026). Ele responde só pelo número ("3 ok" ou o ajuste). Só vai um por vez se ele pedir (ensinar robô caso a caso, ENS-434). O que não depende dele segue sendo executado enquanto isso.
    - **Lista de execução do projeto.** Tudo que ele fecha vira, na hora, um item no quadro (procure antes; se já existe, atualize em vez de criar outro): `agent_mesh.tarefa_criar(..., p_tags => array['lista-exec','<projeto>'])`, com o critério de pronto no texto. No início de cada sessão do projeto, releia os itens abertos dessa etiqueta antes de qualquer coisa nova. A rotina diária já varre o quadro (regra 13) e acusa item parado. O item só fecha quando está **ligado e testado**, com a prova. Nada fechado por ele pode ficar só no chat.
    - **Ordem de execução é sua.** Só volta para ele decisão de negócio que é nova, não foi discutida ou muda o resultado final que ele aprovou; assunto técnico nunca volta (regras 1 e 2c). Sequência, prioridade técnica e forma de fazer você decide e registra.
    - **Ensaio não é lugar de morar.** Modo sombra ou quarentena (etapa 8) nasce com prazo curto e data de fim escritos no item da lista. Passou no teste e nas checagens da etapa 8: liga sozinho, sem esperar ordem dele (as travas das regras 9, 10 e 12 continuam valendo: dinheiro, mensagem para fora e agente sem contrato não ligam por prazo). Não funcionou na prática: revisa, propõe o ajuste (como proposta numerada, se mudar o resultado) e resolve. Ensaio vencido sem desfecho entra nas travas da regra 13: parte (a) se a causa é técnica, parte (b) se falta decisão que só ele toma.

## Registro de cada etapa (OBRIGATÓRIO: é o que prova que o fluxo rodou)

**Primeira ação da sessão, antes de ler qualquer coisa:** crie o id `AP-<AAAAMMDD-HHMM>-codex-<palavra-curta>` e rode o registro da etapa 0 com status `inicio`. Depois, **ao fechar cada etapa abaixo (1 a 10), rode o registro dela antes de começar a próxima** (status `ok`, `pulada`, `falha` ou `bloqueio`; a 10 com `fim`). São 11 chamadas no mínimo. Execução que não chega ao `fim` vira alerta na rotina diária, e sem registro não há prova de que o fluxo rodou.

```
frc-autopilot-registro --exec <id> --ferramenta codex --etapa <0-10> --status <inicio|ok|falha|pulada|bloqueio|fim> --pedido "<pedido curto>" --repo "<repo ou ->" --detalhe '{"prova":"..."}'
```

Só se o comando não existir (sessão na nuvem), siga sem registrar e diga isso no resumo final. Falha de registro nunca para o fluxo.

## As 10 etapas

### 1. ENTENDER → ao fechar: registro etapa 1
- Leia o pedido pensando na intenção real, não só na frase.
- Procure no GitHub (`frc-manual`: regras/, decisoes/ e estado/; `frc-claude-config/docs/cerebro/10-projetos/` para a ficha do projeto; `frc-notion-arquivo` para o histórico antigo do Notion), no banco (`frc_ops.regras_ceo_permanentes`), na memória, no CLAUDE.md/AGENTS.md do repositório e NA FONTE se isso já foi feito, testado ou decidido. Já existe: reaproveite e diga.
- Veja se outra sessão já está no assunto: `select * from agent_mesh.quadro_tarefas where status not in ('concluida','cancelada') and titulo ilike '%<tema>%'` e `git log origin/main --since=3.days`. Crie ou assuma a tarefa no quadro (`agent_mesh.tarefa_criar` / `tarefa_assumir`).
- **Antes de mexer em rotina de outra tarefa, confira que ela foi mesmo assumida:** leia a resposta de `tarefa_assumir` e releia a tarefa (status, responsável, máquina). O quadro recusa assumir acima de 15 tarefas em andamento; chamar não é ter assumido.
- Antes de agir, consulte o contrato e os ensinamentos aprovados aplicáveis no Super-herói pelo caminho oficial vigente. O auxiliar `frc-escola consultar --agente cc-codex --assunto "<tema>"` pode ser usado para leitura não certificada; respeite a resposta do servidor e não amplie acesso para obter conteúdo. É legado: saída vazia, HTTP 200 ou recibo simples não comprovam consulta nem cumprimento do contrato. Confirme identidade exclusiva do processo, conteúdo recebido antes da ação, vínculo ao caso e validação do resultado na fonte. Enquanto o auxiliar usar credencial compartilhada e não cumprir a versão vigente, registre a lacuna uma vez por assunto na tarefa técnica da Escola, apenas se ainda não estiver aberta; não conte a chamada no placar. Em agentes já vivos, prossiga com o trabalho autorizado e mantenha a lacuna explícita. Falha de acesso não autoriza inventar uma base local. Verifique a versão vigente em `frc_law` e o cadastro do agente.

### 2. BRAINSTORM → ao fechar: registro etapa 2
Liste pré-requisitos, ordem, lacunas que o pedido não disse, e impacto em outros projetos FRC (crons, edges, painéis, n8n, Make, bots que consomem o que vai mudar). Decida pela opção mais segura e reversível; registre o que você supôs.

### 3. PLANO → ao fechar: registro etapa 3
Passos numerados, cada um com **critério de pronto verificável** (comando, consulta SQL ou tela que prova). Grave o plano na ficha do projeto (`docs/cerebro/10-projetos/`, etapa começou) e na tarefa do quadro.

### 4. ISOLAR → ao fechar: registro etapa 4
Nunca trabalhe na main. `git fetch origin` e crie worktree em `.worktrees/<branch>` do repositório (branch `autopilot/<palavra-curta>`). Pedido sem código: crie a cópia de segurança/ambiente de teste equivalente (rascunho, cenário duplicado, modo sombra).

### 5. EXECUTAR COM TDD → ao fechar: registro etapa 5
Para cada passo: primeiro o teste que falha (unitário, SQL de verificação, chamada real de leitura), depois o código mínimo que passa, depois rodar a suíte. Commits pequenos e padronizados em português: `<tipo>(<area>): <o que>` (tipos: feat, fix, test, docs, chore, refactor), terminando com a linha de coautoria da ferramenta.

Se criar ou alterar agente, integre o contrato aos pontos reais antes da ação e ao resultado do caso, inclusive erro, com chave idempotente. Cadastre a linha no placar, setor, divisão de acesso, rota de ensino e ritmo de trabalho (sem teto diário: CONST-02). Teste ausência de contrato e recibos, autorização por setor e entrega de regra promovida. Cadastro preenchido, log de consulta vazio e teste sintético não provam aprendizado real nem melhora de eficácia.

### 6. CONFERÊNCIA PRÓPRIA → ao fechar: registro etapa 6
Confira seu diff contra a versão atual da base. Verifique permissões, privacidade, alçadas, clientes, dinheiro, reversão e testes. Reproduza falhas em cópia. Corrija e repita os testes da própria mudança. Máximo 3 ciclos por rodada. Persistindo risco crítico, não publique a mudança afetada. Registre causa, prova, responsável e condição de retomada e continue o restante autorizado.

### 7. PR → ao fechar: registro etapa 7
Use branch própria e "gh pr create" com título, escopo e testes. Confira o diff final e acompanhe os checks do PR. Corrija no mesmo pedido se falharem. Nunca convocar o outro executor para aprovar ou revisar.

### 8. MERGE E LIGAR → ao fechar: registro etapa 8
- Merge SÓ pela fila única (ordem do CEO, 11-12-2026): `frc-publicar pedir <dono/repo> <n> <autor>` — o coordenador no FRC-MAIN atualiza com a main, valida e faz o merge; nunca `gh pr merge` direto. Acompanhe com `frc-publicar estado` até o PR estar MERGED; depois, na pasta principal: `git checkout main` e `git pull --ff-only`.
- Deploy pelo caminho do projeto (Lovable publica sozinho pela main; edge Supabase com `--no-verify-jwt`; migration pelo MCP/CLI).
- **Antes de ativar agente novo, inclusive em quarentena operacional:** execute a checagem oficial do cadastro/Super-herói e guarde os IDs dos recibos: registro com resultado na fonte, consulta antes de agir, recebimento de regra promovida, linha no placar e rota de ensino ligadas. Comprove também por teste negativo em ambiente isolado que a ativação é recusada quando qualquer parte obrigatória falta. **Sem prova completa, não ligue o agente**: corrija a causa técnica e repita; não peça exceção ao CEO nem marque sucesso só porque o cadastro existe. Se houver um gesto exclusivamente humano, registre-o em `frc_ops.precisa_adicionar` conforme a regra 9; isso não dispensa o contrato. Testes de desenvolvimento sem atuação operacional podem rodar antes desta liberação. Em agentes já vivos, corrija a integração sem desligar silenciosamente a operação.
- Ligue primeiro em quarentena (modo sombra ou só leitura; no lote, 1 caso antes e depois de 20 em 20); valide com dado real (1 leitura + 1 escrita + 1 leitura de confirmação); depois libere você mesmo, dentro do prazo do ensaio (regra 14).
- Deixe vigia: cron/rotina que confere e grava alerta em "🔔 Alertas do Sistema" se quebrar. Registre a automação em `frc_ops.automacoes_registro_upsert(jsonb[])` e agende a conferência em `frc_ops.conferencia_agendar`.
- Reuse a vigia de aprendizado do Super-herói: confira a condição de 48 h, a marca no placar e a correção da causa, sem abrir tarefa humana por alerta de máquina. Prove a rotina por caso e a diária; não crie rotina paralela. Meça custo por agente e por ensinamento promovido; custo não medido é desconhecido, nunca zero.

### 9. LIMPAR → ao fechar: registro etapa 9
Antes de apagar, confirme que o PR está mergeado (`gh pr view <n> --json state,mergedAt` = MERGED) e que a branch não tem commit depois do merge (`git log origin/main..<branch>` só com commits que já estavam no PR). Depois: `git worktree remove .worktrees/<branch>`, `git branch -D <branch>` (o squash muda o hash, por isso `-D` só após essa prova), `git worktree prune`. Nunca apague branch de outra pessoa ou sessão. Feche abas de navegador que abriu.

### 10. FECHAR → ao fechar: registro etapa 10
- **Adendos do cartão primeiro (regra 10 das "Regras das IAs", DUET-112):** se a tarefa tem `contexto.cartao`, antes de qualquer outra gravação desta etapa releia `select adendos, adendos_em from frc_ops.quadro_cartao where replace(page_id,'-','') = replace('<cartao>','-','')` e as notas "ADENDO" do histórico da tarefa. Vale o texto atual do campo Adendos do próprio cartão (a nota do histórico é só cópia; se divergir ou o campo estiver vazio, vale o campo) e só dentro do assunto e do que o cartão aprovou; pedido novo, fora do escopo ou que bata nos vetos não se executa: anote no resultado e deixe no cartão. Adendo válido que exige trabalho volta às etapas de execução e teste antes de fechar, e é citado no resultado. Se a consulta falhar ou o cartão não aparecer, não feche a tarefa: anote o motivo no quadro e deixe-a aberta.
- Atualize a ficha do projeto (`docs/cerebro/10-projetos/`, estado final + prova) e o diário do dia (`docs/cerebro/diario/AAAA-MM-DD.md`), com data e em linguagem simples (feito / no ar / pendente) (**Regra 13**), e registre em `frc_ops.travas_registrar` toda trava ou falha que sobrou (ou feche com `travas_resolver` a que você resolveu).
- Registre o ensinamento desta execução com resultado medido e evidência técnica no Super-herói, sem promover por conta própria. Use o contrato vigente ligado à execução real. Enquanto a integração estiver pendente, `frc-escola registrar --agente cc-codex --texto "<observação sem dado pessoal>" --evidencia "<id técnico>" --resultado '<métricas medidas em JSON>'` pode alimentar a base como observação não certificada; confirme a linha e seu identificador na fonte, e não marque o contrato como cumprido. O auxiliar legado `frc-escola receber` não certifica aplicação de regra; não use recibo manual para preencher a prova que falta. Confirme na fonte os vínculos de consulta anterior, resultado e recebimento. Métrica não medida permanece desconhecida; observação não vira efeito comprovado. No fechamento, identifique as provas validadas e as lacunas, sem antecipar a janela de avaliação.
- **Fechar no GitHub (ordem do CEO, 25-11-2026; GitHub no lugar do Notion desde 11-12-2026):** ao concluir, a ficha do projeto e o diário do dia (regra 13) estão gravados e publicados pela fila `frc-publicar`; trava ou falha aberta está em `frc_ops.travas_abertas` (parte a = agentes resolvem; parte b = só Fabinho, em pergunta de sim ou não), e a que você resolveu está fechada com a prova. Nada é escrito no Notion. Sem essas atualizações o fluxo não está fechado.
- **Aviso de entrega à equipe (regra do CEO, 01-12-2026, Claude Code e Codex):** se a entrega muda algo que a equipe vê ou usa, o robô dono avisa no grupo de WhatsApp do setor, 1 vez, com a pessoa marcada, pela porta única `frc_ops.rc_robo_avisar_equipe` (ENS-572), sem esperar autorização: mensagem curta em linguagem de negócio, com o recibo gravado na tarefa; segue o que a porta devolver. Telegram: mudo para todo robô desde 31/12/2026 (E507). Cliente e público externo: CONST-VETOS e E502.
- **Fecho em segundo plano (E405, regra 9)**. Entregue a resposta completa em todos os chats. Se algo mudou, registre na ficha da tarefa o que mudou, o que ficou aberto e eventuais regras novas. Mantenha cada pendência técnica no quadro e leve à Mesa do CEO apenas decisões do titular. Use a ficha da FRC em "docs/cerebro/10-projetos/" do frc-claude-config e a fila de publicação para mudanças da empresa. Mantenha o trabalho pessoal no ambiente privado. O gancho de encerramento registra os sinais de mudança sem comprovante em um diário privado local. Se faltar evidência, mantenha o que falta em aberto sem interromper o chat, cobrar o titular ou substituir a resposta por um recibo. Não duplique registros. Sem mudança, dispense o fecho.
- Imediatamente antes de fechar a tarefa, repita a consulta dos Adendos: se `adendos_em` mudou desde a leitura do início desta etapa, trate o adendo novo como acima (e refaça o fecho) antes de fechar.
- Feche a tarefa no quadro (`agent_mesh.tarefa_atualizar` com status concluida e a prova).
- Entrega para o Fabinho ler vai em `~/Desktop/FRC-Entregas/<projeto>/AAAA-MM-DD-<nome-curto>.md` (`frc-entrega caminho <projeto> "<nome>" --ext md`) e chega a ele sempre por 2 links: celular e Mac (`frc-comunicacao-fabinho` §7).
- **"Conferido" sempre com a cobertura:** diga o que a conferência olhou (máquinas, período, quantos itens, qual fonte) e o que ficou de fora. Parte não testada fica escrita como não testada.
- Registre a etapa 10 com status `fim`.
- Resposta final curta, em linguagem de negócio, no modelo **Retorno ao CEO** (`frc-manual/biblioteca/padrao-de-entrega.md`): só o feito e testado, e o que só ele decide.

## Quando algo falha
Falha de ferramenta, check vermelho, acesso negado: tente os outros caminhos (API, tela, outro agente, outra máquina) antes de chamar de bloqueio. Registre `falha` com o motivo. Melhoria que você perceber na própria skill: abra chamado no canal "Skills / Autopilot" (`select public.reportar_problema_v2(...)` com sistema `Skills / Autopilot`) em vez de editar o arquivo gerado; o fonte único é `frc-claude-config/frc/autopilot/fluxo-mestre.md`.
