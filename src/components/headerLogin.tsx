import { useLocation } from "react-router";
import Header from "./header";
import ButtonNav from "./link";

export default function HeaderLogin() {

    const location = useLocation();

    return (
        
        <Header>
            <svg className="max-w-45" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 80" width="100%" height="100%">
                <g transform="translate(15, 24)">
                    <rect x="15" y="0" width="28" height="28" transform="rotate(45 29 14)" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                    
                    <path d="M 21 16 L 29 8 L 37 16" fill="none" stroke="#6366f1" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M 21 24 L 29 16 L 37 24" fill="none" stroke="#6366f1" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                </g>

                <text x="85" y="48" font-family="'Inter', 'SF Pro Display', 'Helvetica Neue', sans-serif" font-size="28" font-weight="800" fill="currentColor" letter-spacing="-1">
                    Gamer<tspan font-weight="300" opacity="0.6">Rank</tspan>
                </text>
            </svg>

            <nav className="flex justify-end gap-3.5">

                {
                    location.pathname === '/login' 
                    ?  (
                        <ButtonNav name="signin" to={{
                            pathname: 'signin'
                        }}>
                            Cadastrar
                        </ButtonNav>
                    ) : (
                        
                        <ButtonNav name="/login" to={{
                            pathname: '/login'
                        }}>
                            Login
                        </ButtonNav>
                    )
                }

            </nav>
        </Header>
    )
}