import React from "react";

function Hero() {
    return (
        <div className="container p-5 mb-5 text-center">
            <div className="row justify-content-center">
                <img
                     src="/media/PROJECT-1/homeHero.png"
                    alt="Hero"
                    className="mb-5"
                    style={{ maxWidth: "100%", height: "auto" }}
                />
            </div>
            <h1 className="mt-5">Invest in everything</h1>
            <p>
                Online platform to invest in stocks, derivatives, mutual funds, and more
            </p>
            <div className="text-center">
                <button
                    className="p-2 btn btn-primary fs-5 mb-5"
                    style={{ width: "200px" }}
                >
                    Explore
                </button>
            </div>
        </div>
    );
}

export default Hero;
