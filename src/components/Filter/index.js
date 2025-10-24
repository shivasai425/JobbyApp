const Filter = props => {
  const {jobType, updateEmploymentType} = props
  const {label, employmentTypeId} = jobType

  const handleCheck = event => {
    updateEmploymentType(event.target.id)
  }

  return (
    <li style={{marginBottom: '15px'}}>
      <label className="employeTypeLabel">
        <input
          id={employmentTypeId}
          type="checkbox"
          value={label}
          className="employeTypeBox"
          style={{
            transform: 'scale(1.3)',
            outline: 'none',
            marginRight: '15px',
          }}
          onChange={handleCheck}
        />
        {label}
      </label>
    </li>
  )
}

export default Filter
