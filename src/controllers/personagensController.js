import dados from "../models/dados.js";
const { personagens } = dados;

// GET /personagens - Listar todos os personagens com filtros
const getAllPersonagens = (req, res) => {
    const { nome, tipo, anoFabricacao, cor, quantidadeEstoque } = req.query;
    let resultado = personagens;

    // Filtro por nome 
    if (nome) {
        resultado = resultado.filter(personagens => 
            personagens.nome.toLowerCase().includes(nome.toLowerCase())
        );
    }

    // Filtrar por tipo 

    if (tipo) {
        resultado = resultado.filter(personagens => 
            personagens.profissao.toLowerCase().includes(tipo.toLowerCase())
        );
    }

    // Filtro por ano de fabricação
    if (anoFabricacao) {
        resultado = resultado.filter(personagens => 
            personagens.anoFabricacao.toLowerCase() === anoFabricacao.toLowerCase()
        );
    }

    // Filtro por cor
    if (cor) {
        resultado = resultado.filter(personagens => 
            personagens.cor.toLowerCase() === cor.toLowerCase()
        );
    }

    // Filtro por quantidade de estoque
    if (quantidadeEstoque) {
        resultado = resultado.filter(personagens => 
            personagens.quantidadeEstoque.toLowerCase() === quantidadeEstoque.toLowerCase()
        );
    }


    res.status(200).json({
        total: resultado.length,
        personagens: resultado
    });
};

// GET /personagens/:id - Buscar personagem específico por ID
const getPersonagemById = (req, res) => {
    const { id } = req.params;

    // Validar se ID é um número
    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "ID deve ser um número válido!"
        });
    }

    // Buscar personagem pelo ID
    const personagem = personagens.find(b => b.id === parseInt(id));

    if (!personagem) {
        return res.status(404).json({
            success: false,
            message: "Personagem não encontrado!"
        });
    }

    res.status(200).json({
        success: true,
        personagem: personagem
        });
};

// POST /personagens - Cadastrar novo personagem
const createPersonagem = (req, res) => {
    const { nome, tipo, anoFabricacao, cor, quantidadeEstoque } = req.body;

    // Validações obrigatórias básicas
    if (!nome || !tipo|| !anoFabricacao || !cor || !quantidadeEstoque) {
        return res.status(400).json({
            success: false,
            message: "Nome, tipo, ano de Fabricação, cor, e quantidade de estoque são obrigatórios!"
        });
    }

    // Gerar novo ID simples
    const novoId = personagens.length + 1;

    // Criar novo Personagem
    const novoPersonagem = {
        id: novoId,
        nome,
        tipo,
        anoFabricacao,
        cor,
        quantidadeEstoque
    };

    personagens.push(novoPersonagem);

    res.status(201).json({
        success: true,
        message: "Personagem cadastrado com sucesso!",
        personagem: novoPersonagem
    });
};

// PUT /personagens/:id - Atualizar personagem existente por ID
const updatePersonagem = (req, res) => {
    const { id } = req.params;
    const { nome, tipo, anoFabricacao, cor, quantidadeEstoque } = req.body;
    const idParaEditar = parseInt(id);

    // Validar ID
    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "ID deve ser um número válido!"
        });
    }


    
    // Verificar se personagem existe
    const personagemExiste = personagens.find(b => b.id === idParaEditar);
    if (!personagemExiste) {
        return res.status(404).json({
            success: false,
            message: `Personagem com ID ${id} não encontrado para atualização!`
        });
    }

    // Atualizar personagem usando map
    const personagensAtualizados = personagens.map(personagem => 
        personagem.id === idParaEditar 
            ? { 
                ...personagem, 
                ...(nome && { nome }),
                ...(tipo && { tipo }),
                ...(anoFabricacao && { anoFabricacao: parseInt(anoFabricacao) }),
                ...(cor && { cor }),
                ...(quantidadeEstoque && { quantidadeEstoque }),
            }
            : personagem
    );

    // Atualizar array global
    personagens.splice(0, personagens.length, ...personagensAtualizados);

    // Buscar personagem atualizado para retorno
    const personagemAtualizado = personagens.find(b => b.id === idParaEditar);

    res.status(200).json({
        success: true,
        message: `Dados do personagem com ID ${id} atualizados com sucesso!`,
        personagem: personagemAtualizado
    });
};

// DELETE /personagens/:id - Remover personagem por ID
const deletePersonagem = (req, res) => {
    const { id } = req.params;

    // Validar ID
    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "ID deve ser um número válido!"
        });
    }

    const idParaApagar = parseInt(id);
    
    // Verificar se personagem existe antes de remover
    const personagemParaRemover = personagens.find(b => b.id === idParaApagar);
    if (!personagemParaRemover) {
        return res.status(404).json({
            success: false,
            message: `Personagem com ID ${id} não encontrado para remoção!`
        });
    }

    // Remover personagem usando filter
    const personagensFiltrados = personagens.filter(personagem => personagem.id !== idParaApagar);
    
    // Atualizar array global
    personagens.splice(0, personagens.length, ...personagensFiltrados);

    res.status(200).json({
        success: true,
        message: `${personagemParaRemover.nome} (ID: ${id}) foi removido com sucesso!`,
        personagemRemovido: personagemParaRemover
    });
};

// GET /personagens/maisEstoque 
const getPersonagemComMaisEstoque = (req, res) => {
const maxEstoque = Math.max(...personagens.map(p => p.quantidadeEstoque));
const personagemComMaisEstoque = personagens.filter(p => p. quantidadeEstoque === maxEstoque);

 res.status(200).json({
        success: true,
        message: `Personagem com maior quantidade de estoque`,
        data: personagemComMaisEstoque
        
    });
}

// Exportar funções liberadas
export { getAllPersonagens, getPersonagemById, createPersonagem, deletePersonagem, updatePersonagem, getPersonagemComMaisEstoque};