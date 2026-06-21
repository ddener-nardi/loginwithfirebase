import { Outlet } from "react-router";
import HeaderLogin from "../../components/headerLogin";



export default function Login() {
    return (
        <>
            <HeaderLogin/>

            <Outlet/>
        
        </>
    );
}