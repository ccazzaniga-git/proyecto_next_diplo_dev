import TituloPrincipal from "./componentes/tituloPrincipal";

const titulo2 = "Esta es otra forma de poner información";

import { ListaProductos } from "./componentes/listaSuper";
const frutas = [
  {id: 1, nombre: "Bananas", precio: 2000},
  {id: 2, nombre: "Manzanas", precio: 300},
  {id: 3, nombre: "Naranjas", precio: 2500},
  {id: 4, nombre: "Peras", precio: 7200}
]

{/* COMO HAGO PARA AGREGAR ESTA OTRA LISTA  SIN REPETIR LA ESTRUCTURA COMPLETA?
const verduras = [
  {id: 1, nombre: "Apio", precio: 2000},
  {id: 2, nombre: "Lechuga", precio: 1500},
  {id: 3, nombre: "Zanahoria", precio: 2500},
  {id: 4, nombre: "Tomate", precio: 3000}
]*/}

import {NovedadItem} from "./componentes/novedadItem";
const contenidoNovedad= {
  id: "1",
  titulo: "Titulo de la novedad",
  subtitulo: "Subtitulo de la novedad",
  autor: "Autor de la novedad",
  cuerpo: "Cuerpo de la novedad"
}

export default function Home() {
  return (
    <div>
      <h2>Props</h2>
      {/*propiedad simple*/}
      <TituloPrincipal titulo="Hola profe" />
      <hr/>
      <TituloPrincipal titulo={titulo2} />
      {/*propiedad simple reutilizada, llamamos a un dato especifico*/}
      <hr/>
      <ListaProductos items={frutas }/>
      {/*propiedad con array de productos*/}
      <hr/>
      <NovedadItem title={contenidoNovedad.titulo} subtitle={contenidoNovedad.subtitulo} author={contenidoNovedad.autor} body={contenidoNovedad.cuerpo} />
      {/*multiples props y destructuring*/}

      <hr />
      
      <h2> Ejemplos de Estados </h2>
      
    </div>
  );
}
