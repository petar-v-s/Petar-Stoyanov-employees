import { useRef, useState } from 'react'
import { parseCSV } from '../utils/csvParser'
import { getTopOverlappingPair } from '../utils/overlapCalculator'
import { SelectFileView } from './SelectFileView'

export const SelectFile = () => {
  const fileInputRef = useRef(null)
  const [topOverlapPair, setTopOverlapPair] = useState(null)
  const [hasParsedFile, setHasParsedFile] = useState(false)

  const handleButtonClick = () => {
    fileInputRef.current.click()
  }

  const handleFileChange = (event) => {
    const file = event.target.files[0]
    if (!file) return

    if (!file.name.toLowerCase().endsWith('.csv')) {
      alert('Invalid file type. Please select a .csv file.')
      event.target.value = ''
      return
    }

    const reader = new FileReader()

    reader.onload = (e) => {
      const csvText = e.target.result
      const projectMap = parseCSV(csvText)
      const topPair = getTopOverlappingPair(projectMap)
      setTopOverlapPair(topPair)
      setHasParsedFile(true)
    }

    reader.onerror = () => alert('Error reading file.')
    reader.readAsText(file)
  }

  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: 'none' }}
        accept=".csv"
        onChange={handleFileChange}
      />

      <SelectFileView
        onFileSelect={handleFileChange}
        onButtonClick={handleButtonClick}
        topOverlapPair={topOverlapPair}
        hasParsedFile={hasParsedFile}
      />
    </>
  )
}
