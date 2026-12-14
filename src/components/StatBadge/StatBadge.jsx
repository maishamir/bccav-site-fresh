import React from 'react'
import "./StatBadge.scss";

function StatBadge({value = "2016", label= "Community Since"}) {
  return (
    <div className='stat-badge'>
        <p className="stat-badge__value">{value}</p>
        <p className="stat-badge__label">{label}</p>
    </div>
  )
}

export default StatBadge