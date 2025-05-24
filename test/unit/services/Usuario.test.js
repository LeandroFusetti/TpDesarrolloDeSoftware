import { UsuarioService } from "../../../birbnb/services/UsuarioService.js"
import jest from 'jest-mock'
import { NotFoundError } from '../../../src/errors/AppError.js'


describe('UsuarioService', () => {
  let userRepositoryMock
  let service

  beforeEach(() => {
    userRepositoryMock = {
      findById: jest.fn(),
    }
    service = new UsuarioService(userRepositoryMock)
  })

  test('devuelve usuario si existe', async () => {
    const usuario = { id: '1', nombre: 'Pepe' }
    userRepositoryMock.findById.mockResolvedValue(usuario)

    const result = await service.findById('1')

    expect(userRepositoryMock.findById).toHaveBeenCalledWith('1')
    expect(result).toEqual(usuario)
  })

  test('lanza error si no existe el usuario', async () => {
    userRepositoryMock.findById.mockResolvedValue(null)

    await expect(service.findById('99')).rejects.toThrow()
  })
})