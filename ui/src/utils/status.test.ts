import { describe, it, expect } from 'vitest'
import { isDoneStatus, findDoneStatusName } from './status'
import { StatusOption } from '../types'

describe('isDoneStatus', () => {
  it('recognizes English done statuses', () => {
    expect(isDoneStatus('done')).toBe(true)
    expect(isDoneStatus('completed')).toBe(true)
    expect(isDoneStatus('closed')).toBe(true)
  })

  it('recognizes PT-BR done statuses', () => {
    expect(isDoneStatus('concluído')).toBe(true)
    expect(isDoneStatus('concluido')).toBe(true)
  })

  it('recognizes ES done statuses', () => {
    expect(isDoneStatus('hecho')).toBe(true)
    expect(isDoneStatus('completado')).toBe(true)
    expect(isDoneStatus('finalizado')).toBe(true)
  })

  it('is case- and whitespace-insensitive', () => {
    expect(isDoneStatus('  DONE  ')).toBe(true)
    expect(isDoneStatus('  Completed\t')).toBe(true)
    expect(isDoneStatus(' Concluído ')).toBe(true)
    expect(isDoneStatus('FINALIZADO')).toBe(true)
  })

  it('returns false for non-done statuses and undefined/empty values', () => {
    expect(isDoneStatus('In Progress')).toBe(false)
    expect(isDoneStatus('Todo')).toBe(false)
    expect(isDoneStatus('Blocked')).toBe(false)
    expect(isDoneStatus('')).toBe(false)
    expect(isDoneStatus('   ')).toBe(false)
    expect(isDoneStatus(undefined)).toBe(false)
  })
})

describe('findDoneStatusName', () => {
  it('returns the matching done status option name', () => {
    const options: StatusOption[] = [
      { id: '1', name: 'Backlog' },
      { id: '2', name: 'In Progress' },
      { id: '3', name: 'Concluído' },
    ]
    expect(findDoneStatusName(options)).toBe('Concluído')
  })

  it('falls back to "Done" when no option matches', () => {
    const options: StatusOption[] = [
      { id: '1', name: 'Todo' },
      { id: '2', name: 'In Review' },
    ]
    expect(findDoneStatusName(options)).toBe('Done')
    expect(findDoneStatusName([])).toBe('Done')
  })
})
