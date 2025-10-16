const express = require('express');

const app = express();

app.use(express.json());

const port = 3000;


let qtdPosts = 3;

// =================
// DADOS DE USUÁRIOS
// =================
const usuario = [
    { id: 0, nome: 'Admin' },
    { id: 1, nome: 'Lavinea Silva' },
    { id: 2, nome: 'Luka' },
    { id: 3, nome: 'Carlos Pereira' },
    { id: 5, nome: 'Ana Souza' }
];

// ======================================
// DADOS DE POSTAGENS (RECURSO UTILIZADO)
// ======================================

const postagens = [
    {
        id: 0,
        titulo: 'Comendo Bolo de Amora',
        data: new Date(2023, 9, 10),
        legenda: 'Uma cozinha engraçada para começar o dia!',
        categoria: 'Cozinha',
        hashtags: ['foryou', 'humor'],
        likes: 150,
        usuarioId: 1,
        monetizado: false,
        comentarios: ['Muito bom esse vídeo! Me fez rir demais!', 'Achei meio sem graça...'],
        img: ''
    },
    {
        id: 1,
        titulo: 'Mistério No Escuro',
        data: new Date(2023, 9, 5),
        legenda: 'Uma história misteriosa que te deixará sem palavras.',
        categoria: 'Filme',
        hashtags: ['misterio', 'suspense', 'noite'],
        likes: 250,
        usuarioId: 2,
        monetizado: false,
        comentarios: ['Uau, esse final me pegou de surpresa!'],
        img: ''
    },
    {
        id: 2,
        titulo: 'Horror Filme',
        data: new Date(2025, 9, 5),
        legenda: 'Uma história misteriosa que te deixará sem palavras.',
        categoria: 'Filme',
        hashtags: ['misterio', 'suspense', 'noite'],
        likes: 251,
        usuarioId: 2,
        monetizado: false,
        comentarios: ['Uau, esse final me pegou de surpresa!'],
        img: ''
    },
    {
        id: 3,
        titulo: 'Treino Matinal de Energia',
        data: new Date(2024, 2, 15),
        legenda: 'Comece o dia com disposição e um treino leve!',
        categoria: 'Saúde',
        hashtags: ['fitness', 'motivação', 'energia'],
        likes: 783,
        usuarioId: 3,
        monetizado: true,
        comentarios: ['Amei esse treino!', 'Já comecei o dia suando!'],
        img: ''
    },
    {
        id: 4,
        titulo: 'Viagem para as Montanhas',
        data: new Date(2024, 6, 2),
        legenda: 'A natureza sempre traz paz para a mente.',
        categoria: 'Viagem',
        hashtags: ['natureza', 'aventura', 'paisagem'],
        likes: 581,
        usuarioId: 5,
        monetizado: true,
        comentarios: ['Lugar maravilhoso!', 'Quero conhecer esse lugar!'],
        img: "https://s1.static.brasilescola.uol.com.br/be/2025/02/monte-everest.jpg"
    },
    {
        id: 5,
        titulo: 'Receita de Lasanha Caseira',
        data: new Date(2024, 3, 25),
        legenda: 'Uma receita simples e deliciosa para toda a família.',
        categoria: 'Cozinha',
        hashtags: ['receita', 'comida', 'caseira'],
        likes: 468,
        usuarioId: 1,
        monetizado: false,
        comentarios: ['Ficou uma delícia!', 'Minha avó amou a receita!'],
        img: ''
    },
    {
        id: 6,
        titulo: 'Gatos Engraçados 2025',
        data: new Date(2025, 1, 8),
        legenda: 'Uma coletânea de gatos fazendo travessuras!',
        categoria: 'Entretenimento',
        hashtags: ['gatos', 'humor', 'viral'],
        likes: 983,
        usuarioId: 4,
        monetizado: true,
        comentarios: ['Esses gatos são hilários!', 'Meu gato também faz isso!'],
        img: "https://inovaveterinaria.com.br/wp-content/uploads/2017/09/1.jpg"
    },
    {
        id: 7,
        titulo: 'Dicas de Estudo para o ENEM',
        data: new Date(2024, 9, 10),
        legenda: 'Organize seus horários e aumente seu foco!',
        categoria: 'Educação',
        hashtags: ['enem', 'estudo', 'motivação'],
        likes: 705,
        usuarioId: 2,
        monetizado: false,
        comentarios: ['Me ajudou muito a organizar o tempo!', 'Faltava motivação, agora tenho!'],
        img: ''
    },
    {
        id: 8,
        titulo: 'Fotografia Urbana',
        data: new Date(2024, 11, 3),
        legenda: 'Explorando as belezas escondidas na cidade.',
        categoria: 'Arte',
        hashtags: ['fotografia', 'cidade', 'arte'],
        likes: 410,
        usuarioId: 5,
        monetizado: false,
        comentarios: ['Fotos incríveis!', 'Adoro essa vibe urbana!'],
        img: "https://blog.indimagem.com.br/wp-content/uploads/2018/05/fotografia-urbana-6-dicas-para-voce-se-aprimorar-nesse-estilo.jpeg"
    },
    {
        id: 9,
        titulo: 'Como Fazer Origami de Tsurus',
        data: new Date(2024, 4, 12),
        legenda: 'Aprenda passo a passo como fazer um belo tsuru de papel.',
        categoria: 'Arte',
        hashtags: ['origami', 'diy', 'manual'],
        likes: 230,
        usuarioId: 3,
        monetizado: false,
        comentarios: ['Muito relaxante de fazer!', 'Fiz vários para decorar meu quarto!'],
        img: ''
    },
];



// ================== ROTAS ================== 


// Rota GET para retornar todas as postagens
app.get('/posts', (req, res) => { 
    res.json(postagens);
});

// Rota POST para criar uma nova postagem
app.post('/posts', (req, res) => { 
    const { titulo, legenda, categoria, hashtags, usuarioId, img, monetizado } = req.body;

    // Validação: todos os campos obrigatórios precisam estar presentes
    if (!titulo || !legenda || !categoria || !hashtags || usuarioId === undefined || monetizado === undefined) {
        return res.status(404).json({ error: 'Dados incompletos.' });
    };

    // Criação do novo objeto de postagem
    const newPost = {
        id: qtdPosts,
        titulo: titulo,
        data: new Date(),
        legenda,
        categoria: categoria,
        hashtags: hashtags.split(','),
        likes: 0,
        usuarioId,
        monetizado,
        comentarios: [],
        img
    };

    // Incrementa o contador de IDs e adiciona o post ao array
    qtdPosts++;
    postagens.push(newPost);

    res.status(201).json(newPost);
});

// Rota GET para retornar apenas postagens monetizadas ou não monetizadas
app.get('/posts/monetizados/:value', (req, res) => {
    const valor = req.params.value;
    let postsMonetizados;

    // Filtra posts com base no valor informado (true/false)
    if  (valor.toLowerCase() === 'true'){
        postsMonetizados = postagens.filter(p => p.monetizado === true);
    }else{
        if (valor.toLowerCase() === 'false'){
            postsMonetizados = postagens.filter(p => p.monetizado === false);
        }else{
            // Retorna erro caso o parâmetro não seja válido
            res.status(400).json({ error: 'Valor Inválido' });
        }
    };

    res.json(postsMonetizados);
});

// Rota GET para retornar a quantidade total de postagens
app.get('/posts/quantidade', (req, res) => {
    const qtdElementos = postagens.length;
    res.json(qtdElementos);
});

// Rota GET que retorna a primeira postagem do array
app.get('/posts/ordem/primeiro', (req, res) => {
    const primeiroElemento = postagens[0];
    res.json(primeiroElemento);
});

// Rota GET que retorna a última postagem do array
app.get('/posts/ordem/ultimo', (req, res) => {
    const ultimoElemento = postagens[postagens.length-1];
    res.json(ultimoElemento);
});

// Rota GET que retorna o post pela ordem informada (posição no array)
app.get('/posts/ordem/:ordem', (req, res) => {
    const ordem = parseInt(req.params.ordem) - 1;
    res.json(postagens[ordem]);
});

// Rota GET para estatísticas gerais sobre as postagens
app.get('/posts/stats', (req, res) => {
    const totalPosts = postagens.length;

    // Caso não haja postagens, retorna tudo zerado
    if (totalPosts === 0) {
        return res.json({
            totalPostagens: 0,
            mediaLikesPorPostagem: 0,
            porcentagemPostagensMonetizadas: 0,
            mediaComentariosPorPostagem: 0
        });
    }

    // Calcula total e média de likes
    const totalLikes = postagens.reduce((soma, post) => soma + post.likes, 0);
    const mediaLikes = totalLikes / totalPosts;

    // Calcula porcentagem de postagens monetizadas
    const totalMonetizados = postagens.filter(post => post.monetizado === true).length;
    const porcmonetizados = (totalMonetizados / totalPosts) * 100;

    // Calcula média de comentários por postagem
    const totalComentarios = postagens.reduce((soma, post) => soma + post.comentarios.length, 0);
    const mediaComentarios = totalComentarios / totalPosts;

    // Retorna todas as métricas formatadas
    res.json({
        totalPostagens: totalPosts,
        mediaLikesPorPostagem: parseFloat(mediaLikes.toFixed(2)),
        porcentagemPostagensMonetizadas: parseFloat(porcmonetizados.toFixed(2)),
        mediaComentariosPorPostagem: parseFloat(mediaComentarios.toFixed(2))
    });
});

// Rota GET que retorna uma postagem específica pelo ID
app.get('/posts/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    const postagem = postagens.find(p => p.id === postId);

    // Se encontrada, retorna o post, senão erro 404
    if (postagem) {
        res.json(postagem);
    } else {
        return res.status(404).json({ error: 'Postagem não encontrada!' });
    }
});

// Rota PUT para atualizar uma postagem existente
// Permite adicionar comentários, likes e alterar a legenda
app.put('/posts/:id', (req, res) => {
    const { comentario, like, legenda } = req.body;
    const id = parseInt(req.params.id);
    const post = postagens.find(i => i.id === id);

    if (post) {
        if (comentario) {
            post.comentarios.push(comentario); // Adiciona novo comentário
        };

        if (like === 1) {
            post.likes += 1; // Dar um like
        };

        if (legenda) {
            post.legenda = legenda; // Atualiza legenda
        };
        res.json(post);
    } else {
        return res.status(404).json({ error: 'Postagem não encontrada!' });
    };
});

// Rota POST para criar múltiplas postagens de uma vez (requisição composta)
app.post('/posts/composto', (req, res) => {
    const posts = req.body;
    
    // Validação: precisa ser um array e não deve estar vazio
    if (!Array.isArray(posts) || posts.length === 0) {
        return res.status(404).json({ error: 'A requisição deve ser um array não vazio.' });
    }

    // Arrays para separar os posts válidos e os com erro
    const postsValidados = [];
    const postsErros = [];

    // Percorre o array recebido e valida cada post
    posts.forEach(postData => {
        const { titulo, legenda, categoria, hashtags, usuarioId, img, monetizado } = postData;

        // Verifica se todos os campos obrigatórios foram enviados
        if (!titulo || !legenda || !categoria || !hashtags || usuarioId === undefined || monetizado === undefined) {
            postsErros.push({ 
                post: postData
            });
            return;
        };

        // Cria o novo post
        const newPost = {
            id: qtdPosts,
            titulo: titulo,
            data: new Date(),
            legenda,
            categoria: categoria,
            hashtags: hashtags.split(","),
            likes: 0,
            usuarioId,
            monetizado,
            comentarios: [],
            img
        };

        qtdPosts++;
        postagens.push(newPost);
        postsValidados.push(newPost);
    });

    // Retornos diferentes dependendo do resultado da validação
    if (postsErros.length === 0) {
        // Todos os posts foram criados com sucesso
        return res.status(201).json({
            mensagem: `${postsValidados.length} posts criados com sucesso.`,
            posts: postsValidados
        });
    } else if (postsValidados.length === 0) {
        // Nenhum post válido foi criado
        return res.status(404).json({
            mensagem: 'Nenhum post pôde ser criado devido a erros de validação.',
            erros: postsErros
        });
    } else {
        // Parte dos posts foi criada, parte falhou
        return res.status(206).json({
            mensagem: 'Operação concluída com sucesso parcial.',
            sucesso: postsValidados,
            falhas: postsErros
        });
    }
});

// Rota DELETE para excluir uma postagem
app.delete('/posts/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    const index = postagens.findIndex(i => i.id === postId);

    
    if (index !== -1) {
        const postDeletado = postagens.splice(index, 1);
        res.json(postDeletado[0]);
    } else {// Se encontrada, retorna o post, senão erro 404
        return res.status(404).json({ error: 'Postagem não encontrada!' });
    }
});

app.listen(port, () => {
    console.log(`Servidor em execução na porta http://localhost:${port}`);
});
