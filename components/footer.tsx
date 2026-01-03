import { APP_NAME } from "@/lib/constants";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t p-5 flex justify-center items-center">
      <div className="p-5 flex-center">{currentYear} {APP_NAME}. Derechos reservados.</div>
    </footer>
  );
};

export default Footer;
