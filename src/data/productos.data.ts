import type { Servicio, Testimonio } from '../types/producto.types'
import { iconosCategoria } from '../data/iconosCategoria'
export const servicios: Servicio[] = [
  {
    id: 'amigurumi',
    nombre: 'Amigurumis',
    descripcion: 'Muñecos y figuras tejidas a crochet, personalizables para regalo o colección.',
    emoji: iconosCategoria.amigurumi
  },

  {
    id: 'bolso',
    nombre: 'Bolsos',
    descripcion: 'Bolsos artesanales de mayor tamaño, resistentes y con diseño propio.',
    emoji: iconosCategoria.bolso
  },
  {
    id: 'accesorio',
    nombre: 'Accesorios',
    descripcion: 'Gorros, bufandas, llaveros y detalles tejidos para complementar cualquier look.',
    emoji: iconosCategoria.accesorio
  },
  {
    id: 'prenda',
    nombre: 'Prendas',
    descripcion: 'Sweaters, chalecos y piezas de vestir tejidas a medida.',
    emoji: iconosCategoria.prenda
  },
  {
    id: 'patron',
    nombre: 'Patrones',
    descripcion: 'Patrones digitales de crochet para crear tus propias piezas.',
    emoji: iconosCategoria.patron
  }
  /* {
  id: 'cartera',
  nombre: 'Carteras',
  descripcion: 'Carteras tejidas con acabados firmes, ideales para el día a día.',
  emoji: '👜'
},  
*/
]

export const testimonios: Testimonio[] = [
  {
    id: 't1',
    nombre: 'Valentina R.',
    comentario: 'El amigurumi quedó igual a la foto, con muchísimo detalle. Se nota el cuidado en cada puntada.',
    producto: 'Osito Ámbar'
  },
  {
    id: 't2',
    nombre: 'Camila S.',
    comentario: 'Mi cartera es resistente y hermosa, recibo cumplidos todo el tiempo.',
    producto: 'Cartera Ciruela'
  },
  {
    id: 't3',
    nombre: 'Andrea M.',
    comentario: 'El chaleco llegó a tiempo y con un acabado impecable, totalmente a medida.',
    producto: 'Chaleco Mostaza'
  }
]
