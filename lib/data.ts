import { Usuario, Producto, Contacto } from '@/types';

// Datos de prueba para Usuarios
export const usuariosData: Usuario[] = [
  {
    idPersona: 1,
    documento: "12345678",
    idTipoDocumento: 1,
    nombres: "Juan",
    apellidos: "Pérez García",
    telefono: "3146653682",
    direccion: "Calle 10 #20-30",
    email: "juan.perez@example.com",
    fechaNacimiento: "1990-05-15",
    genero: "M",
    idUsuario: 1,
    usuario: "admin",
    clave: "admin123",
    idRol: 1,
    rolDescripcion: "Administrador",
    estado: 1,
  },
  {
    idPersona: 2,
    documento: "87654321",
    idTipoDocumento: 1,
    nombres: "María",
    apellidos: "González López",
    telefono: "3101234567",
    direccion: "Avenida 5 #15-20",
    email: "maria.gonzalez@example.com",
    fechaNacimiento: "1995-08-22",
    genero: "F",
    idUsuario: 2,
    usuario: "maria",
    clave: "maria123",
    idRol: 2,
    rolDescripcion: "Vendedor",
    estado: 1,
  },
  {
    idPersona: 3,
    documento: "11223344",
    idTipoDocumento: 2,
    nombres: "Carlos",
    apellidos: "Ramírez Torres",
    telefono: "3209876543",
    direccion: "Carrera 8 #25-40",
    email: "carlos.ramirez@example.com",
    fechaNacimiento: "1988-12-10",
    genero: "M",
    idUsuario: 3,
    usuario: "carlos",
    clave: "carlos123",
    idRol: 2,
    rolDescripcion: "Vendedor",
    estado: 1,
  },
];

// Datos de prueba para Productos
export const productosData: Producto[] = [
  {
    idProductos: 1,
    nombre: "Buso Angel",
    precio: 60000,
    disponibilidad: 1,
    imagen: "/Toxxic/images/Frente Buso Angel.jpg",
    imagenTrasera: "/Toxxic/images/Atras Buso Angel.jpg",
    talla: "L",
  },
  {
    idProductos: 2,
    nombre: "Camisa Infernoxx",
    precio: 45000,
    disponibilidad: 1,
    imagen: "/Toxxic/images/Frente camisa Inferno.jpg",
    imagenTrasera: "/Toxxic/images/Atras camisa Inferno.jpg",
    talla: "M",
  },
  {
    idProductos: 3,
    nombre: "Camisa Happyxx",
    precio: 45000,
    disponibilidad: 1,
    imagen: "/Toxxic/images/Frente Buso Anime.jpg",
    imagenTrasera: "/Toxxic/images/Atras Buso Anime.jpg",
    talla: "M",
  },
  {
    idProductos: 4,
    nombre: "Buso Hotel Toxxic",
    precio: 60000,
    disponibilidad: 1,
    imagen: "/Toxxic/images/Frente buso Negro.jpg",
    imagenTrasera: "/Toxxic/images/Atras buso Negro.jpg",
    talla: "XL",
  },
  {
    idProductos: 5,
    nombre: "Buso Sin Reglaxx",
    precio: 60000,
    disponibilidad: 1,
    imagen: "/Toxxic/images/Frente buso Caquita.jpg",
    imagenTrasera: "/Toxxic/images/Atras buso Caquita.jpg",
    talla: "L",
  },
  {
    idProductos: 6,
    nombre: "Camisa Estatuaxx",
    precio: 45000,
    disponibilidad: 1,
    imagen: "/Toxxic/images/Frente camisa Azul.jpg",
    imagenTrasera: "/Toxxic/images/Atras camisa Azul.jpg",
    talla: "S",
  },
  {
    idProductos: 7,
    nombre: "Camisa Rompe Reglaxx",
    precio: 45000,
    disponibilidad: 1,
    imagen: "/Toxxic/images/Frente camisa Begie.jpg",
    imagenTrasera: "/Toxxic/images/Atras camisa Begie.jpg",
    talla: "M",
  },
  {
    idProductos: 8,
    nombre: "Buso Crazy Worldxx",
    precio: 60000,
    disponibilidad: 1,
    imagen: "/Toxxic/images/Frente buso Rosita.jpg",
    imagenTrasera: "/Toxxic/images/Atras buso Rosita.jpg",
    talla: "L",
  },
  {
    idProductos: 9,
    nombre: "Buso Animexx",
    precio: 60000,
    disponibilidad: 1,
    imagen: "/Toxxic/images/Frente buso Verde.jpg",
    imagenTrasera: "/Toxxic/images/Atras buso Verde.jpg",
    talla: "M",
  },
  {
    idProductos: 10,
    nombre: "Camisa Samuraixx",
    precio: 45000,
    disponibilidad: 1,
    imagen: "/Toxxic/images/Frente camisa Blanca.jpg",
    imagenTrasera: "/Toxxic/images/Atras camisa Blanca.jpg",
    talla: "L",
  },
  {
    idProductos: 11,
    nombre: "Camisa Toxxic",
    precio: 45000,
    disponibilidad: 1,
    imagen: "/Toxxic/images/Frente camisa Cafe.jpg",
    imagenTrasera: "/Toxxic/images/Atras camisa Cafe.jpg",
    talla: "M",
  },
  {
    idProductos: 12,
    nombre: "Buso Japonexx",
    precio: 60000,
    disponibilidad: 1,
    imagen: "/Toxxic/images/Frente camisaVm Violeta.jpg",
    imagenTrasera: "/Toxxic/images/Atras camisa Violeta.jpg",
    talla: "XL",
  },
];

// Datos de prueba para Contactos
export const contactosData: Contacto[] = [
  {
    idContactos: 1,
    nombre: "Valentina López",
    email: "valentina.lopez@example.com",
    telefono: "3154445566",
    mensaje: "Me encanta la tienda, ¿tienen disponibles los busos en talla S?",
  },
  {
    idContactos: 2,
    nombre: "Jhony Vidal",
    email: "jhony.vidal@example.com",
    telefono: "3207788990",
    mensaje: "¿Cuál es el tiempo de entrega para Medellín?",
  },
  {
    idContactos: 3,
    nombre: "Emma González",
    email: "emma.gonzalez@example.com",
    telefono: "3501122334",
    mensaje: "Quisiera hacer un pedido por mayor, ¿tienen precios especiales?",
  },
  {
    idContactos: 4,
    nombre: "David Rodríguez",
    email: "david.r@example.com",
    telefono: "3215566778",
    mensaje: "¿Hacen envíos a otras ciudades del país?",
  },
  {
    idContactos: 5,
    nombre: "Sofía Martínez",
    email: "sofia.m@example.com",
    telefono: "3189988776",
    mensaje: "Los productos son de excelente calidad, muy recomendados.",
  },
];

// Funciones auxiliares para simular CRUD
export const getUsuarios = () => Promise.resolve(usuariosData);
export const getUsuarioById = (id: number) =>
  Promise.resolve(usuariosData.find((u) => u.idUsuario === id));
export const getProductos = () => Promise.resolve(productosData);
export const getProductoById = (id: number) =>
  Promise.resolve(productosData.find((p) => p.idProductos === id));
export const getContactos = () => Promise.resolve(contactosData);
export const getContactoById = (id: number) =>
  Promise.resolve(contactosData.find((c) => c.idContactos === id));

// Usuario por defecto para login
export const defaultAdmin = {
  usuario: "admin",
  clave: "admin123",
  nombres: "Administrador",
  apellidos: "Sistema",
  idRol: 1,
  rolDescripcion: "Administrador",
};
