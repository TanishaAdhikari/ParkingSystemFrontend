import React from "react";
function Button({

    children,

    onClick,

    color = "blue",

    type = "button",

}) {

    const colors = {

        blue: "bg-blue-600 hover:bg-blue-700",

        red: "bg-red-600 hover:bg-red-700",

        green: "bg-green-600 hover:bg-green-700",

    };

    return (

        <button

            type={type}

            onClick={onClick}

            className={`w-full text-white py-2 rounded-lg ${colors[color]}`}

        >

            {children}

        </button>

    );

}

export default Button;