import ReactLogo from '../assets/react.svg';


export default function Header() {
    return (
        <header className="header-part">
             <div className="header-container">
                  <div>
                       <img src={ReactLogo} alt="github logo" width="50px" />
                  </div>
                  <div className='header-subpart'>
                    <div>
                        Home
                    </div>
                    <div>About</div>
                    <div>
                        <a href="https://www.linkedin.com/in/nelli-hari-736696257/" target="_blank" rel="noopener noreferrer">Contact</a>
                    </div>
                  </div>  
             </div>
        </header>
    );
}