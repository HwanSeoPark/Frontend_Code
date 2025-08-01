import React from 'react'

function Footer({ copyright }) {
  return (
    <footer style={{ backgroundColor: '#F9F9F9', padding: '10px', marginTop: '20px' }}>
      <p>{copyright}</p>
    </footer>
  )
}

export default Footer