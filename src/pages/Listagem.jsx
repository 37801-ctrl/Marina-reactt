import styles from './Listagem.module.css'

function Listagem() {
  return (
   <body>
    <main> 
        <table border="1">
            <tr>
                <td>Nome</td>
                <td>Login</td>
                <td>Senha</td>
               
            </tr>
            
            <tr>
                <td>Marina</td>
                <td>Marina.Macedo@gmail.com</td>
                <td>061208</td>
            </tr>

            <tr>
                <td>Elma</td>
                <td>Elma.mac@gmail.com</td>
                <td>197713</td>
            </tr>

            <tr>
                <td>Welton</td>
                <td>Welton.mac@gmail.com</td>
                <td>1975005</td>
               
            </tr>
        </table>
    </main>
    
</body>
  )
}

export default Listagem
