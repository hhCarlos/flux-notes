import { Link } from "react-router-dom";
import { AuthPage } from "../../components/AuthPage/AuthPage";
import { AuthLinks } from "../../components/AuthLinks/AuthLinks";

export function Register() {
  return (
    <AuthPage
      title="Registro" 
      informationTitle="Bienvenido a Flux Notes" 
      informationDescription="
        Registra tu cuenta para comenzar a almacenar, editar y consultar tus notas dentro de una plataforma segura y preparada para crecer..
      " 
      informationAction={
        <AuthLinks currentPage="register" />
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
