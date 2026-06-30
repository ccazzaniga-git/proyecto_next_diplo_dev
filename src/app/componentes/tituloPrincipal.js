export default function TituloPrincipal (props) {
    
    return(
        <header style={{ backgroundColor: `#B2B586`, padding: `10px`}}>
            <h1>{props.titulo}</h1>
        </header>
    )
}