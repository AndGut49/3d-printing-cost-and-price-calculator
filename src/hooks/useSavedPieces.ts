import type { QuotedPiece, PieceInput } from '../types'
import { useLocalStorage } from './useLocalStorage'

const STORAGE_KEY = 'calculadora-3d-quoted-pieces'

export function useSavedPieces() {
  const [pieces, setPieces] = useLocalStorage<QuotedPiece[]>(STORAGE_KEY, [])

  const savePiece = (input: PieceInput, salePrice: number, customName?: string) => {
    const newPiece: QuotedPiece = {
      ...input,
      id: Date.now().toString(),
      savedName: customName || input.projectName || `Pieza ${new Date().toLocaleDateString()}`,
      timestamp: Date.now(),
      salePrice,
    }
    setPieces([newPiece, ...pieces])
    return newPiece.id
  }

  const loadPiece = (id: string): QuotedPiece | undefined => {
    return pieces.find((p) => p.id === id)
  }

  const deletePiece = (id: string) => {
    setPieces(pieces.filter((p) => p.id !== id))
  }

  const getAllPieces = () => pieces

  return {
    pieces,
    savePiece,
    loadPiece,
    deletePiece,
    getAllPieces,
  }
}
