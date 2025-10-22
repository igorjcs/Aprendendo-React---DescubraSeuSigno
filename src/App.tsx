import { useState } from 'react'
import './App.css'

function App() {
  const [inputName, setInputName] = useState('')
  const [inputDataNascimento, setInputDataNascimento] = useState('')
  const [nome, setNome] = useState('')
  const [signo, setSigno] = useState('')

  function descobrirSigno(event: React.FormEvent) {
    event.preventDefault();
    if (!inputDataNascimento) return;

    const data = new Date(inputDataNascimento)
    const dia = data.getDate()
    const mes = data.getMonth() + 1 // Janeiro é 0

    let signoCalculado = '';

    if ((dia >= 21 && mes === 3) || (dia <= 20 && mes === 4)) signoCalculado = "Áries ♈";
    else if ((dia >= 21 && mes === 4) || (dia <= 20 && mes === 5)) signoCalculado = "Touro ♉";
    else if ((dia >= 21 && mes === 5) || (dia <= 20 && mes === 6)) signoCalculado = "Gêmeos ♊";
    else if ((dia >= 21 && mes === 6) || (dia <= 22 && mes === 7)) signoCalculado = "Câncer ♋";
    else if ((dia >= 23 && mes === 7) || (dia <= 22 && mes === 8)) signoCalculado = "Leão ♌";
    else if ((dia >= 23 && mes === 8) || (dia <= 22 && mes === 9)) signoCalculado = "Virgem ♍";
    else if ((dia >= 23 && mes === 9) || (dia <= 22 && mes === 10)) signoCalculado = "Libra ♎";
    else if ((dia >= 23 && mes === 10) || (dia <= 21 && mes === 11)) signoCalculado = "Escorpião ♏";
    else if ((dia >= 22 && mes === 11) || (dia <= 21 && mes === 12)) signoCalculado = "Sagitário ♐";
    else if ((dia >= 22 && mes === 12) || (dia <= 19 && mes === 1)) signoCalculado = "Capricórnio ♑";
    else if ((dia >= 20 && mes === 1) || (dia <= 18 && mes === 2)) signoCalculado = "Aquário ♒";
    else if ((dia >= 19 && mes === 2) || (dia <= 20 && mes === 3)) signoCalculado = "Peixes ♓";

    setSigno(signoCalculado);
    setNome(inputName);
    setInputName('');
    setInputDataNascimento('');
  }

  return (
      <div className='container'>
        <h1 className='title'>Descubra o seu signo!</h1>

        <form className='form' onSubmit={descobrirSigno}>

          <label className='label'>Nome: </label>
          <input 
          type="text"
          className='input'
          value={inputName}
          onChange={(e) => setInputName(e.target.value)}
          placeholder='Digite o seu nome'
          required
          />

          <label className='label'>Data de nascimento: </label>
          <input 
          type="date" 
          className='input'
          value={inputDataNascimento}
          onChange={ (e) => setInputDataNascimento(e.target.value)}
          required
          />

          <input type="submit" className='button' value='Enviar'/>

        </form>

        {signo && (
          <div className='result'>
            <h2>Olá, {nome}!</h2>
            <p>Seu signo é: {signo}</p>
          </div>
        )}

      </div>
  )
}

export default App
