import { USE_CASES_PART_1 } from './useCasesPart1'
import { USE_CASES_PART_2 } from './useCasesPart2'
import type { UseCase } from '../types'

export const USE_CASES: UseCase[] = [...USE_CASES_PART_1, ...USE_CASES_PART_2]

export const USE_CASE_BY_ID: Record<string, UseCase> = Object.fromEntries(
  USE_CASES.map((u) => [u.id, u]),
)
