import { useState } from "react"

function Form () {

    function cadastrarUsuario(event) {
        event.preventDefault()
        console.log (`usuário ${name} foi cadastrado com a senha: ${password}`)
        console.log ("Cadastrou o Usuário.")
    }

    const [name, setName] = useState()
    const [password, setPassword] = useState ()

return (
    <>
        <h1>Meu Cadastro: </h1>
        <form onSubmit={cadastrarUsuario}>
            <div>
                <label htmlFor="name">Nome:</label>
                <input type="text" id="name" name="name" placeholder="Digite o Usuário"
                    onChange={(event) => setName(event.target.value)} 
                    />
            </div>
            <div>
                <label htmlFor="name">Nome:</label>
                <input type="password" id="password" name="password" placeholder="Digite sua senha"
                    onChange={(event) => setPassword(event.target.value)}  
                    />
            </div>
        </form>
    </>
)
}

export default Form