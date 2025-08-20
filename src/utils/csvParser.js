import { parseDate } from './dateParser'

export const parseCSV = (csvText) => {
  const lines = csvText.trim().split('\n')
  const dataLines = lines.slice(1)
  const groupedByProject = new Map()

  dataLines.forEach((line) => {
    if (!line.trim()) return

    const [EmpID, ProjectID, DateFrom, DateTo] = line.split(';').map(cell => cell.trim())

    if (!ProjectID) return

    const entry = {
      EmpID,
      DateFrom: parseDate(DateFrom),
      DateTo: parseDate(DateTo),
    }

    if (!groupedByProject.has(ProjectID)) {
      groupedByProject.set(ProjectID, [])
    }

    groupedByProject.get(ProjectID).push(entry)
  })

  return groupedByProject
}
