const swaggerAutogen = require('swagger-autogen')();
const doc = {
    info: {
        title: 'API REST',
        description: 'Documentación de la API para la gestión de entidades.'
    },
    host: 'localhost:3000',
    basePath: "/",
    schemes: ['http', 'https'],
    tags: [
        { name: 'Socios', description: 'Operaciones de Socios' },
        { name: 'Transacciones', description: 'Operaciones de Transacciones' },
        { name: 'Empleados', description: 'Operaciones de Empleados' },
        { name: 'Publicaciones', description: 'Operaciones de Publicaciones' }
    ],
    definitions: {
        Socio: {
            nombre: 'valentin',
            apellido: 'lozano',
            foto: 'foto.jpg',
            dni: '47122713',
            numeroSocio: 6081,
            activo: true
        },
        Transaccion: {
            IdiomaOrigen: 'espaniol',
            TextoOrigen: 'holaa',
            IdiomaDestino: 'ingles',
            TextoDestino: 'hello',
            emailCliente: 'diego@gmail.com'
        },
        Empleado: {
            apellido: 'cazon',
            nombre: 'diego',
            dni: '29707935',
            email: 'ignacio@test.com'
        },
        Publicacion: {
            Titulo: 'mipublicacion',
            Contenido: 'Holamundo',
            ImagenAsociada: 'fotofoto',
            fechaPublicacion: '2026-06-15',
            vigente: true,
            empleado: { id: 1 }
        }
    }
};
const outputFile = './swagger_output.json';
const endpointsFiles = ['./index.js']; 
swaggerAutogen(outputFile, endpointsFiles, doc).then(() => {
    console.log(`Documentación generada en \${outputFile}`);
});
