import { Usuario } from "../../../birbnb/models/entities/Usuario.js";

describe('Usuario', () => {
    it('debería crearse con los valores correctos', () => {
        const nombre = 'Juan';
        const email = 'juan@mail.com';
        const tipoUsuario = 'HUESPED';

        const usuario = new Usuario(nombre, email, tipoUsuario);

        expect(usuario.nombre).toBe(nombre);
        expect(usuario.email).toBe(email);
        expect(usuario.tipoUsuario).toBe(tipoUsuario);
    });

    it('debería tener id indefinido al crear', () => {
        const usuario = new Usuario('Ana', 'ana@mail.com', 'ANFITRION');
        expect(usuario.id).toBeUndefined();
    });
});