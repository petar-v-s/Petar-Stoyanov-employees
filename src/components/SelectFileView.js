export const SelectFileView = ({ onFileSelect, topOverlapPair, hasParsedFile, onButtonClick }) => {
  return (
    <div style={{ padding: '80px 0 0' }}>
      <button onClick={onButtonClick}
              style={{  padding: '20px', background: '#1e90ff', color: '#fff', 'font-size': '20px', border: 'none', cursor: 'pointer' }}>
                Select CSV File</button>

      <input
        type="file"
        accept=".csv"
        style={{ display: 'none' }}
        onChange={onFileSelect}
        id="file-input"
      />

      <div style={{ marginTop: '2rem' }}>
        <h3>Top Overlapping Employee Pair</h3>

        {topOverlapPair ? (
          <table border="1" cellPadding="6" style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
            <thead>
              <tr>
                <th>Project ID</th>
                <th>Employee #1</th>
                <th>Employee #2</th>
                <th>Days Worked Together</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{topOverlapPair.ProjectID}</td>
                <td>{topOverlapPair.EmpID1}</td>
                <td>{topOverlapPair.EmpID2}</td>
                <td>{topOverlapPair.DaysWorked}</td>
              </tr>
            </tbody>
          </table>
        ) : (
          hasParsedFile && <p>No overlapping employees.</p>
        )}
      </div>
    </div>
  )
}
