
export const parseDate = (dateString) => {
  if (!dateString || dateString.toUpperCase() === 'NULL') return new Date()

  const formats = [
    'YYYY-MM-DD',
    'MM/DD/YYYY',
    'DD.MM.YYYY',
    'YYYY/MM/DD',
    'DD-MM-YYYY',
  ]

  const parts = dateString.match(/\d+/g)
  if (!parts) return new Date(dateString)

  for (let format of formats) {
    let [year, month, day] = [null, null, null]

    switch (format) {
      case 'YYYY-MM-DD':
      case 'YYYY/MM/DD':
        [year, month, day] = parts
        break
      case 'MM/DD/YYYY':
        [month, day, year] = parts
        break
      case 'DD.MM.YYYY':
      case 'DD-MM-YYYY':
        [day, month, year] = parts
        break
    }

    const date = new Date(`${year}-${month}-${day}`)
    if (!isNaN(date)) return date
  }

  return new Date(dateString)
}