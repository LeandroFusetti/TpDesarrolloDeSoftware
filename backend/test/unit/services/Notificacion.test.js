// notificacionService.test.js
import { NotificacionService } from "../../../birbnb/services/NotificacionService.js";
import jest from 'jest-mock';

describe('NotificacionService', () => {
    it('marca una notificación como leída', async () => {
        const mockNoti = { marcarComoLeida: jest.fn(), leida: false };
        const repo = {
            findById: jest.fn().mockResolvedValue(mockNoti),
            update: jest.fn().mockResolvedValue(mockNoti),
            save: jest.fn().mockResolvedValue(mockNoti)
        };
        const service = new NotificacionService(repo);

        const result = await service.marcarComoLeida('id123');

        expect(repo.findById).toHaveBeenCalledWith('id123');
        expect(mockNoti.marcarComoLeida).toHaveBeenCalled();
        expect(repo.update).toHaveBeenCalledWith(mockNoti);
        expect(result).toBe(mockNoti);
    });

    it('lanza error si la notificación no existe', async () => {
        const repo = {
            findById: jest.fn().mockResolvedValue(null),
            save: jest.fn()
        };
        const service = new NotificacionService(repo);

        await expect(service.marcarComoLeida('id123')).rejects.toThrow('Notificación con id  id123 no encontrada');
    });
});