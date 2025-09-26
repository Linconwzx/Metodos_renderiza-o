import Button from "./evento/Button"

function Evento() {
    function primeiroEvento() {
        console.log(`Primeiro Disparo ativado`)
    }
    function segundoEvento() {
        console.log(`Segundo Disparo ativado`)
    }
    function terceiroEvento() {
        console.log(`Terceiro Disparo ativado`)
    }
    function quartoEvento() {
        console.log(`Quarto Disparo ativado`)
    }
    function quintoEvento() {
        console.log(`Quinto Disparo ativado`)
    }
    return (
        <>
            <p>Clique para disparar um Evento: </p>
            <Button event = {primeiroEvento} text="Primeiro evento" />
            <Button event = {segundoEvento} text="Segundo evento" />
            <Button event = {terceiroEvento} text="Terceiro evento" />
            <Button event = {quartoEvento} text="Quarto evento" />
            <Button event = {quintoEvento} text="Quinto evento" />
           
        </>
    )
}

export default Evento