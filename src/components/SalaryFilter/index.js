const SalaryFilter = props => {
  const {salaryType, updateSalary} = props
  const {label, salaryRangeId} = salaryType

  const handleRadio = event => {
    updateSalary(event.target.id)
  }

  return (
    <li style={{marginBottom: '15px'}}>
      <label className="employeTypeLabel">
        <input
          id={salaryRangeId}
          type="radio"
          value={label}
          className="employeTypeBox"
          style={{
            transform: 'scale(1.3)',
            outline: 'none',
            marginRight: '15px',
          }}
          onChange={handleRadio}
          name="salaryRange"
        />
        {label}
      </label>
    </li>
  )
}

export default SalaryFilter
