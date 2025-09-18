import React from 'react'

// Componente para mostrar el resultado de la conversión
export const Resultado = ({ resultado }) => {
  return (
    <div className='border p-3 my-5'>
        <h2>Componente Resultado</h2>
        <p className='fw-bold'>El resultado de la conversión es: <strong className='text-primary'>{resultado}</strong></p>
    </div>
  )
}
