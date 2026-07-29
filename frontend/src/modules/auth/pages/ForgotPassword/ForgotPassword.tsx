import { Link } from "react-router-dom";
import { AuthPage } from "../../components/AuthPage/AuthPage";
import { AuthLinks } from "../../components/AuthLinks/AuthLinks";

export function ForgotPassword() {
  return (
    <AuthPage
      title="Recuperar contraseña" 
      informationTitle="Flux Notes" 
      informationDescription="
        Recupera la contrseña si la has perdido.
      " 
      informationAction={
        <AuthLinks currentPage="forgot-password" />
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
