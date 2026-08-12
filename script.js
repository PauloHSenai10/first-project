const formulario = document.getElementById('loginForm');
const mensagem = document.getElementById('mensagem');

formulario.addEventListener('submit', function(event) {
    event.preventDefault();

    const usuario = document.getElementById('usuario').value;
    const senha = document.getElementById('senha').value;

    if (usuario === 'admin' && senha === '1234') {
        mensagem.alert = 'Login bem-sucedido!';
       
    } else {
        mensagem.alert = 'Usuário ou senha incorretos.';
    
    }     

});