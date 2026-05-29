import React from 'react';

export default function Cell({ value, isInitial, onChange, row, col }) {
  const handleChange = (e) => {
    let val = e.target.value.slice(-1); // Tomar solo el último dígito ingresado
    if (val === '' || (/^[1-9]$/.test(val))) {
      onChange(row, col, val === '' ? 0 : parseInt(val));
    }
  };

  return (
    <input
      type="text"
      value={value === 0 ? '' : value}
      readOnly={isInitial}
      className={`cell ${isInitial ? 'initial-cell' : 'user-cell'}`}
      onChange={handleChange}
    />
  );
}