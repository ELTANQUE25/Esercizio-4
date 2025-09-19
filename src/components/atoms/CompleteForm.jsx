import React, { useState } from 'react';

function CompleteForm() {
  const [datiModulo, setDatiModulo] = useState({
    username: '',
    email: '',
    password: '',
  });

  const [errori, setErrori] = useState({});

  const aggiornaCampo = (campo, valore) => {
    setDatiModulo(prev => ({ ...prev, [campo]: valore }));
    if (errori[campo]) {
      setErrori(prev => ({ ...prev, [campo]: '' })); // Rimuove l'errore quando l'utente inizia a digitare
    }
  };

  const validaModulo = () => {
    const nuoviErrori = {};
    if (!datiModulo.username.trim()) {
      nuoviErrori.username = 'Username obbligatorio';
    } else if (datiModulo.username.length < 3) {
      nuoviErrori.username = 'Username deve essere almeno di 3 caratteri';
    }

    if (!datiModulo.email.trim()) {
      nuoviErrori.email = 'Email obbligatoria';
    } else if (!datiModulo.email.includes('@')) {
      nuoviErrori.email = 'Email non valida';
    }

    if (!datiModulo.password) {
      nuoviErrori.password = 'Password obbligatoria';
    } else if (datiModulo.password.length < 6) {
      nuoviErrori.password = 'Password deve essere almeno di 6 caratteri';
    }

    setErrori(nuoviErrori);
    return Object.keys(nuoviErrori).length === 0; // Ritorna true se non ci sono errori
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validaModulo()) {
      console.log('Modulo inviato:', datiModulo);
      alert('Modulo valido!');
    } else {
      alert('Per favore, correggi gli errori');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Username:</label>
        <input
          type="text"
          value={datiModulo.username}
          onChange={(e) => aggiornaCampo('username', e.target.value)}
        />
        {errori.username && <div style={{ color: 'red' }}>{errori.username}</div>}
      </div>

      <div>
        <label>Email:</label>
        <input
          type="email"
          value={datiModulo.email}
          onChange={(e) => aggiornaCampo('email', e.target.value)}
        />
        {errori.email && <div style={{ color: 'red' }}>{errori.email}</div>}
      </div>

      <div>
        <label>Password:</label>
        <input
          type="password"
          value={datiModulo.password}
          onChange={(e) => aggiornaCampo('password', e.target.value)}
        />
        {errori.password && <div style={{ color: 'red' }}>{errori.password}</div>}
      </div>

      <button type="submit">Invia</button>
    </form>
  );
}

export default CompleteForm;
