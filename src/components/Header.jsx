import chefIcon from "../images/Chef claudey.png"

function Header(){



    return(
        <div className="header">
            <header>
                <img src={chefIcon} alt="robot icon" />
                <span>Chef Gemini</span>
            </header>
        </div>
    )
}

export default Header;