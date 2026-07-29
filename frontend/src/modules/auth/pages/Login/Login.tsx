import { Link } from "react-router-dom";
import { AuthPage } from "../../components/AuthPage/AuthPage";

export function Login() {
  return (
    <AuthPage 
      title="Iniciar sesion"
      informationTitle="Flux Notes"
      informationDescription="
        Crea, edita y organiza tus notas personales
        de forma segura.
      "
      informationAction={
        <>
          <Link to="/register">
            ¿Aun no tienes una cuenta? Registrate
          </Link>
          <Link to="/forgot-password">
            ¿Has olvidado tu contraseña?
          </Link>
        </>
      }
    >
      <form className="auth-form">
        <input type="text" className="" />
        <input type="text" className="" />
        <input type="text" className="" />
        <input type="text" className="" />
        <input type="text" className="" />
      </form>
    </AuthPage>
  );
}
