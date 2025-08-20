export const getTopOverlappingPair = (projectMap) => {
  let topPair = null

  for (const [projectId, employees] of projectMap.entries()) {
    for (let i = 0; i < employees.length; i++) {
      for (let j = i + 1; j < employees.length; j++) {
        const emp1 = employees[i]
        const emp2 = employees[j]

        const overlapStart = new Date(Math.max(emp1.DateFrom, emp2.DateFrom))
        const overlapEnd = new Date(Math.min(emp1.DateTo, emp2.DateTo))

        if (overlapStart <= overlapEnd) {
          const daysWorked = Math.ceil((overlapEnd - overlapStart) / (1000 * 60 * 60 * 24)) + 1

          if (!topPair || daysWorked > topPair.DaysWorked) {
            topPair = {
              ProjectID: projectId,
              EmpID1: emp1.EmpID,
              EmpID2: emp2.EmpID,
              DaysWorked: daysWorked,
            }
          }
        }
      }
    }
  }

  return topPair
}
