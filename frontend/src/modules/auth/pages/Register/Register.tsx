import { Link } from "react-router-dom";
import { AuthPage } from "../../components/AuthPage/AuthPage";

export function Register() {
  return (
    <AuthPage
      title="Registrate" 
      informationTitle="Flux Notes" 
      informationDescription="
        Registrate en la aplicacion.
      " 
      informationAction={
        <>
         <Link to="/forgot-password">
            ¿Has olvidado tu contraseña?
          </Link>
          <Link to="/login">
            Ta tienes cuenta. Inicia sesion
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
