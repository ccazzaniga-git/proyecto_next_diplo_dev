import TituloPrincipal from "./componentes/tituloPrincipal";


export default function Home() {
  return (
    <div>
      <h2>Props</h2>
      {/*propiedad simple*/}
      <TituloPrincipal titulo="Hola profe" />
    </div>
  );
}
