
const Contatos = (props) =>{
    return(
        <div>
            <h1>NOME: {props.nome}</h1>
            <h1>TELEFONE: {props.contato}</h1>
            <h1>EMAIL: {props.email}</h1>
        </div>
    )
}

export default Contatos