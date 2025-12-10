// Funciones de registro e inicio de sesión con Supabase

async function handleRegister(event) {
  event.preventDefault();
  if (!window.supabaseClient) {
    alert('Error: Supabase no está inicializado');
    return;
  }

  const form = event.target;
  const email = form.email.value.trim();
  const password = form.password.value;
  const nombre = form.nombre.value.trim();

  if (!email || !password) {
    alert('Correo y contraseña son obligatorios');
    return;
  }

  const { data, error } = await window.supabaseClient.auth.signUp({
    email,
    password
  });

  if (error) {
    console.error(error);
    alert('Error al registrarse: ' + error.message);
    return;
  }

  const user = data.user;
  if (user) {
    const { error: profileError } = await window.supabaseClient
      .from('perfiles')
      .insert({
        id: user.id,
        nombre: nombre || null
      });

    if (profileError) {
      console.error(profileError);
    }
  }

  alert('Registro exitoso. Revisa tu correo si la confirmación está activada.');
}

async function handleLogin(event) {
  event.preventDefault();
  if (!window.supabaseClient) {
    alert('Error: Supabase no está inicializado');
    return;
  }

  const form = event.target;
  const email = form.email.value.trim();
  const password = form.password.value;

  if (!email || !password) {
    alert('Correo y contraseña son obligatorios');
    return;
  }

  const { data, error } = await window.supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    console.error(error);
    alert('Error al iniciar sesión: ' + error.message);
    return;
  }

  alert('Inicio de sesión exitoso');
  // Aquí luego podrás redirigir, por ahora solo mostramos mensaje
}
