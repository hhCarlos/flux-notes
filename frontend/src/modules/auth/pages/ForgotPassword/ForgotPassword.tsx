import { Link } from "react-router-dom";
import { AuthPage } from "../../components/AuthPage/AuthPage";

export function ForgotPassword() {
  return (
    <AuthPage
      title="Recuperar contraseña" 
      informationTitle="Flux Notes" 
      informationDescription="
        Recupera la contrseña si la has perdido.
      " 
      informationAction={
        <>
          <Link to="/login">
            Inicia sesion
          </Link>
          <Link to="/register">
            ¿Aun no tienes cuenta? Registrate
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
