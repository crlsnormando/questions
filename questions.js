// questions.js
const DB_QUESTIONS = [
    // --- Constitucional ---
    { "id": 1, "subject": "Constitucional", "q": "O Princípio da Eficiência exige o melhor desempenho para alcançar os melhores resultados.", "a": true },
    { "id": 2, "subject": "Constitucional", "q": "A Administração Pública pode agir sem previsão legal, desde que seja para o bem comum.", "a": false },
    { "id": 3, "subject": "Constitucional", "q": "O Princípio da Impessoalidade veda que o agente público use sua imagem em publicidade oficial.", "a": true },
    { "id": 4, "subject": "Constitucional", "q": "O Princípio da Publicidade é absoluto e nenhum documento pode ser sigiloso.", "a": false },
    { "id": 5, "subject": "Constitucional", "q": "A Eficiência é um princípio que foca no binômio: qualidade do serviço e baixo custo.", "a": true },

    // --- Desenvolvimento ---
    { "id": 1767306945810, "subject": "Desenvolvimento", "q": "No RabbitMQ o exchange é o componente responsável por receber mensagens dos produtores e roteá-las para as filas com base em regras definidas.", "a": true },
    { "id": 174000001, "subject": "Desenvolvimento", "q": "O comando 'git init' é utilizado para criar um novo repositório local dentro de uma pasta.", "a": true },
    { "id": 174000002, "subject": "Desenvolvimento", "q": "Ao fazer um 'git commit', as alterações são enviadas imediatamente para o servidor remoto (como o GitHub).", "a": false },
    { "id": 174000003, "subject": "Desenvolvimento", "q": "Arquivos na 'Staging Area' são aqueles que você selecionou com 'git add' para serem incluídos no próximo commit.", "a": true },
    { "id": 1767306195956, "subject": "Desenvolvimento", "q": "O RabbitMQ escutará, na porta padrão 5672", "a": true },

    // --- Redes (Novas Questões) ---
    
    { "id": 1767307000001, "subject": "Redes", "q": "O protocolo CSMA/CD possui mecanismos que impedem totalmente a ocorrência de colisões na rede.", "a": false },
    { "id": 1767307000002, "subject": "Redes", "q": "No CSMA/CD, a tecnologia LWT (Listen While Talk) permite ao nó monitorar o meio enquanto transmite dados.", "a": true },
    { "id": 1767307000003, "subject": "Redes", "q": "Quando uma colisão é detectada no CSMA/CD, o sinal JAM é disparado para avisar a todos sobre o incidente.", "a": true },
    { "id": 1767307000004, "subject": "Redes", "q": "O CSMA/CA evita colisões informando previamente quanto tempo o meio ficará ocupado pelo nó.", "a": true },
    
    
    { "id": 1767307000005, "subject": "Redes", "q": "Na topologia em barramento, todos os nós compartilham o mesmo meio físico e podem detectar todas as informações transmitidas (broadcast).", "a": true },
    { "id": 1767307000006, "subject": "Redes", "q": "A topologia em barramento é caracterizada por conexões ponto a ponto, onde apenas o destinatário detecta a informação transmitida.", "a": false },
    { "id": 1767307000007, "subject": "Redes", "q": "Na topologia física em estrela, o sinal do nó transmissor passa obrigatoriamente por um dispositivo central que o repete para a rede.", "a": true },
    { "id": 1767307000008, "subject": "Redes", "q": "A topologia em estrela se caracteriza pela conexão linear entre os nós, sem a necessidade de um dispositivo central para repetir o sinal.", "a": false },
    { "id": 1767307000009, "subject": "Redes", "q": "O padrão IEEE 802.11ac é especificado para a operação na faixa de 2,4 GHz e prevê a utilização de canais de largura de banda de até 160 MHz e MIMO 8×8.", "a": false }
];