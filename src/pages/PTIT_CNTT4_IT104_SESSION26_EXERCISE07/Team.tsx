import React from 'react'
import { useParams } from 'react-router-dom'

export default function Team() {
    const { teamId } = useParams();
  return (
    <div>
          <h3>Team có Id = {teamId}</h3>
    </div>
  )
}
