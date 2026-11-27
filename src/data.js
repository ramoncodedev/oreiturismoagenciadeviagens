// ============================================================
//  O Rei Turismo — dados do site
//  >>> TROQUE AQUI o número de WhatsApp real (só dígitos, com 55 + DDD)
// ============================================================
export const WHATSAPP = '5511999999999'
export const INSTAGRAM = 'https://www.instagram.com/oreiturismo/'
export const CIDADE = 'Mooca, São Paulo - SP'

export const wa = (msg) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`

const u = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

export const IMG = {
  hero: u('1519046904884-53103b34b206', 2400),
  planning: u('1488646953014-85cb44e25828', 900),
  wing: u('1436491865332-7a61a109cc05', 900),
  traveler: u('1503220317375-aaad61436b1b', 900),
  cta: u('1614723268053-f32f936f13f9', 1400),
  footer: u('1469854523086-cc02fe5d8800', 2000),
}

export const NAV = [
  { label: 'Início', href: '#inicio' },
  { label: 'Destinos', href: '#destinos' },
  { label: 'Pacotes', href: '#pacotes' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Contato', href: '#contato' },
]

export const DESTINOS = [
  { nome: 'Gramado', local: 'Rio Grande do Sul', tipo: 'Serra Gaúcha', img: u('1628682711021-e1c1666ec089'), lat: -29.37, lng: -50.87, desc: 'Clima de serra, chocolate, fondue e o Natal Luz mais famoso do país.' },
  { nome: 'Fernando de Noronha', local: 'Pernambuco', tipo: 'Paraíso', img: u('1614722860207-909e0e8dfd99'), lat: -3.85, lng: -32.42, desc: 'Mar cristalino, Morro Dois Irmãos e mergulho com golfinhos e tartarugas.' },
  { nome: 'Rio de Janeiro', local: 'Rio de Janeiro', tipo: 'Cidade maravilhosa', img: u('1544989164-22f292ae11b7'), lat: -22.9, lng: -43.2, desc: 'Pão de Açúcar, Cristo Redentor, praias e aquela energia que só o Rio tem.' },
  { nome: 'Foz do Iguaçu', local: 'Paraná', tipo: 'Natureza', img: u('1566924910888-13e0dd3946f4'), lat: -25.69, lng: -54.44, desc: 'As Cataratas de perto, Parque das Aves e passeios na tríplice fronteira.' },
  { nome: 'Porto de Galinhas', local: 'Pernambuco', tipo: 'Nordeste', img: u('1768486173279-22c3d418bfaf'), lat: -8.5, lng: -35.0, desc: 'Piscinas naturais, jangadas coloridas e resorts pé na areia.' },
  { nome: 'Jericoacoara', local: 'Ceará', tipo: 'Nordeste', img: u('1550242706-96d714afe5f5'), lat: -2.79, lng: -40.51, desc: 'Pedra Furada, dunas, lagoas e o pôr do sol mais aplaudido do Brasil.' },
  { nome: 'Lençóis Maranhenses', local: 'Maranhão', tipo: 'Natureza', img: u('1785121747019-59725e06b6a1'), lat: -2.49, lng: -43.13, desc: 'Dunas brancas a perder de vista com lagoas de água doce e azul.' },
  { nome: 'Portugal', local: 'Lisboa e Porto', tipo: 'Internacional', img: u('1501927023255-9063be98970c'), lat: 38.72, lng: -9.14, desc: 'Lisboa, Porto, bacalhau e pastel de nata, tudo em português.' },
]

export const PACOTES = [
  { titulo: 'Gramado e Canela', desc: 'Serra Gaúcha com hotel aconchegante, passeios clássicos e roteiro gastronômico.', inclui: ['Aéreo', 'Hospedagem', 'Passeios'], img: u('1667401764777-e9be5e4b4c39', 700) },
  { titulo: 'Porto de Galinhas + Maragogi', desc: 'O melhor do litoral nordestino com piscinas naturais e resort à beira-mar.', inclui: ['Aéreo', 'Resort', 'Traslados'], img: u('1698760043699-a7b73716d7e5', 700) },
  { titulo: 'Fernando de Noronha', desc: 'Pousada charmosa, passeio de barco e trilhas para as praias mais bonitas do país.', inclui: ['Aéreo', 'Pousada', 'Passeios'], img: u('1583078576654-8d59f064b6b1', 700) },
  { titulo: 'Portugal: Lisboa + Porto', desc: 'Duas cidades encantadoras em um roteiro organizado do começo ao fim, sem barreira de idioma.', inclui: ['Aéreo', 'Hotéis', 'Traslados'], img: u('1783456500435-15bf1ce03920', 700) },
]

export const SERVICOS = [
  { n: '01', titulo: 'Pacotes de viagem', desc: 'Aéreo, hospedagem e traslados combinados em um só pacote, com valores que cabem no seu planejamento.', img: u('1436491865332-7a61a109cc05', 900) },
  { n: '02', titulo: 'Hospedagens', desc: 'Hotéis, pousadas e resorts escolhidos a dedo, do econômico ao luxo, sempre bem localizados.', img: u('1566073771259-6a8506099945', 900) },
  { n: '03', titulo: 'Viagens personalizadas', desc: 'Roteiro montado do zero para o seu perfil: ritmo, orçamento, passeios e momentos especiais.', img: u('1488646953014-85cb44e25828', 900) },
  { n: '04', titulo: 'Grupos, famílias e lua de mel', desc: 'Planejamento cuidadoso para viajar com quem você ama, sem estresse e com suporte do início ao fim.', img: u('1539635278303-d4002c07eae3', 900) },
]

export const ETAPAS = [
  { n: '01', titulo: 'Você chama a gente', desc: 'Conte para onde quer ir (ou que ainda não sabe), quando e com quem. Pelo WhatsApp ou formulário.' },
  { n: '02', titulo: 'Montamos as opções', desc: 'Pesquisamos voos, hospedagens e passeios e enviamos propostas que cabem no seu bolso.' },
  { n: '03', titulo: 'Você escolhe e reserva', desc: 'Ajustamos cada detalhe até ficar do seu jeito. Depois é só confirmar com segurança.' },
  { n: '04', titulo: 'Boa viagem!', desc: 'Você embarca tranquilo e conta com nosso atendimento antes, durante e depois da viagem.' },
]

export const TIPOS = [
  { titulo: 'Lua de mel', desc: 'Destinos românticos e detalhes que tornam o momento único.', img: u('1583078576664-667ef9c59be4', 700) },
  { titulo: 'Viagem em família', desc: 'Resorts e roteiros confortáveis para todas as idades.', img: u('1566073771259-6a8506099945', 700) },
  { titulo: 'Praias paradisíacas', desc: 'Mar azul, piscinas naturais e descanso de verdade.', img: u('1698760043699-286349868fa8', 700) },
  { titulo: 'Aventura e natureza', desc: 'Grutas, rios cristalinos, cachoeiras e trilhas.', img: u('1711752634492-35bf5ade96d6', 700) },
  { titulo: 'Cultura e história', desc: 'Centros históricos, gastronomia e tradições.', img: u('1640884216864-b26b780ff102', 700) },
  { titulo: 'Viagem em grupo', desc: 'Amigos, excursões e eventos com tudo organizado.', img: u('1539635278303-d4002c07eae3', 700) },
]

export const DIFERENCIAIS = [
  { titulo: 'Atendimento próximo', desc: 'Você fala com gente de verdade, que entende de turismo e acompanha sua viagem de perto.' },
  { titulo: 'Cada detalhe cuidado', desc: 'Voos, hotéis, traslados e passeios pensados para a viagem fluir sem imprevistos.' },
  { titulo: 'Opções que cabem no bolso', desc: 'Montamos alternativas para diferentes orçamentos, sem abrir mão da qualidade.' },
  { titulo: 'Segurança e tranquilidade', desc: 'Reservas confiáveis e suporte quando você precisar, do planejamento ao retorno.' },
]

export const GALERIA = [
  { label: 'Fernando de Noronha', img: u('1583078576654-8d59f064b6b1', 900) },
  { label: 'Foz do Iguaçu', img: u('1720340531839-1ab6b57f5d07', 900) },
  { label: 'Lençóis Maranhenses', img: u('1576749955710-0198ff4d6328', 900) },
  { label: 'Bonito', img: u('1678067250512-6aab0c663c8c', 900) },
  { label: 'Salvador', img: u('1606064934508-73f08e379a91', 900) },
  { label: 'Jericoacoara', img: u('1735907952058-bd08e6ead24e', 900) },
  { label: 'Lisboa', img: u('1784600239568-179055885288', 900) },
]

export const FAQ = [
  { q: 'Preciso já saber o destino antes de chamar vocês?', a: 'Não! Muita gente chega só com uma ideia (praia, serra, lua de mel, férias com as crianças). A gente sugere destinos que combinam com o seu perfil e orçamento.' },
  { q: 'Para quais destinos vocês montam viagens?', a: 'Para os melhores destinos do Brasil, da Serra Gaúcha ao Nordeste, e também para Portugal.' },
  { q: 'Os pacotes podem ser personalizados?', a: 'Sempre. Datas, hotel, passeios e ritmo da viagem são ajustados ao que você precisa.' },
  { q: 'Como funciona o orçamento?', a: 'Você nos conta destino, datas e número de pessoas. Enviamos as opções com os valores para você comparar, sem compromisso.' },
  { q: 'Posso planejar uma viagem para daqui a vários meses?', a: 'Pode e é até recomendado: com antecedência costuma haver mais opções de voos e hospedagens.' },
  { q: 'Onde fica a agência?', a: 'Estamos na Mooca, em São Paulo, e atendemos clientes de todo o Brasil pelo WhatsApp.' },
]
