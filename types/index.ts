// Tipos de la aplicación

export interface Persona {
  idPersona: number;
  documento: string;
  idTipoDocumento: number;
  nombres: string;
  apellidos: string;
  telefono: string;
  direccion: string;
  email: string;
  fechaNacimiento: string;
  genero: string;
}

export interface Usuario extends Persona {
  idUsuario: number;
  usuario: string;
  clave: string;
  idRol: number;
  rolDescripcion: string;
  estado: number;
}

export interface Producto {
  idProductos: number;
  nombre: string;
  precio: number;
  disponibilidad: number;
  imagen: string;
  imagenTrasera?: string;
  talla?: string;
}

export interface Contacto {
  idContactos: number;
  nombre: string;
  email: string;
  telefono: string;
  mensaje: string;
}

export interface CarritoItem {
  producto: Producto;
  cantidad: number;
}
