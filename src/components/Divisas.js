import React, { useEffect, useState } from 'react'

export const Divisas = () => {
  const [divisas, setDivisas] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect para cargar las divisas al montar el componente
  useEffect(() => { 
    const fetchDivisas = async () => {  // Función asíncrona para obtener las divisas
      try {
        const res = await fetch('https://mindicador.cl/api'); // Llamada a la API
        const data = await res.json(); // Parseo de la respuesta JSON
        // Filtra solo los indicadores que son objetos y tienen nombre
        const disponibles = Object.keys(data)
          .filter(key => typeof data[key] === 'object' && data[key].nombre) // Filtrado
          .map(key => ({ // Mapeo a un nuevo formato
            codigo: key, // Usa la clave como código
            nombre: data[key].nombre, // Usa el nombre del indicador
            unidad: data[key].unidad_medida // Unidad de medida
          }));
        setDivisas(disponibles);
      } catch (error) {
        setDivisas([]);
      }
      setLoading(false);
    };
    fetchDivisas();
  }, []);

  return (
    <div>
      <h1>Divisas disponibles</h1>

      {loading ? (
          <p>Cargando...</p>
      ) : (
          divisas.map(divisa => (
              <p key={divisa.codigo} className='border p-2 my-2 bg-light'>
                {divisa.nombre}
                </p>
            ))
        )
      }
    </div>
  )
}