import "./banner.css";
import { Tag, Tickets, BookmarkCheck } from "lucide-react";
import { Link } from "react-router-dom";

export const Banner = () => {
    return (
        <div className="promotional-banner">
            <div className="banner-content">
                <div className="banner-left">
                    <div className="banner-icon">
                        <div className="icon-circle">
                            <BookmarkCheck size={27} color="#ff375f" strokeWidth={2.2} />
                        </div>
                    </div>
                    <div className="banner-text">
                        Los socios ahorran desde un 10% en más de 100.000 hoteles en el mundo al iniciar sesión.
                    </div>
                </div>

                {/* 
                <div className="banner-right">
                    <Link to="/building">
                        <button className="login-button">Iniciar sesión</button>
                    </Link>
                </div>
                */}
                
            </div>
        </div>
    );
}