import mongoose from 'mongoose';
import { Usuario } from '../entities/Usuario.js';
import { TipoUsuario } from '../entities/TipoUsuario.js';

export const usuarioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    tipoUsuario: {
        type: String,
        enum: Object.values(TipoUsuario),
        default: TipoUsuario.HUESPED
    }
}, {
    timestamps: true
});

usuarioSchema.loadClass(Usuario);
export const UserModel = mongoose.model('Usuario', usuarioSchema);