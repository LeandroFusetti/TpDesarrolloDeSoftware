import "./banner.css";

export const Banner = () => {
    return (
        <div className="promotional-banner">
            <div className="banner-content">
                <div className="banner-left">
                    <div className="banner-icon">
                        <div className="icon-circle">
                            <div className="icon-shape"></div>
                        </div>
                    </div>
                    <div className="banner-text">
                        Los socios ahorran desde un 10% en más de 100.000 hoteles en el mundo al iniciar sesión.
                    </div>
                </div>
                <div className="banner-right">
                    <button className="login-button">Iniciar sesión</button>
                </div>
            </div>
        </div>
    );
}