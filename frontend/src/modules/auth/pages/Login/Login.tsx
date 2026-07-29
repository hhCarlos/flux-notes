import { Link } from "react-router-dom";
import { AuthPage } from "../../components/AuthPage/AuthPage";
import { AuthLinks } from "../../components/AuthLinks/AuthLinks";

export function Login() {
  return (
    <AuthPage 
      title="Flux notes"
      informationTitle="Flux Notes"
      informationDescription="
        Flux Notes te permite crear, editar, consultar y eliminar notas personales de forma segura. 
        Inicia sesión para acceder a tu información.
      "
      informationAction={
        <AuthLinks currentPage="login" />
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
