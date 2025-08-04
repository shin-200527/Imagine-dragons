import "../../index.css";
import logo from './logo.png';

export const Footer = () => {
    return (
        <footer className="bg-black text-roboto_mono">
            <div className="flex justify-center items-center pt-6">
                <img src={logo} alt="logo" className="h-10" /><br />
            </div>
            <div className="flex justify-center items-center">
                <p className="capitalize text-10 text-white pt-3 pb-6">
                    <span className="pe-10">2025. все права защищены</span>
                    <span className="ps-10"> пользовательское соглашение</span>
                </p>
            </div>
        </footer>
    );
};
