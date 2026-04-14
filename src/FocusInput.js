import { useRef } from 'react';

function FocusInput() {
  const inputRef = useRef(null);

  const mettreFocus = () => {
    inputRef.current.focus();
  };

  return (
    <div className="input-row">
      <input ref={inputRef} type="text" placeholder="Tapez ici..." />
      <button onClick={mettreFocus}>Mettre le focus</button>
    </div>
  );
}

export default FocusInput;