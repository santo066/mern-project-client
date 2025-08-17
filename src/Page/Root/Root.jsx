import { Outlet } from "react-router-dom";
import Header from "../Include/Header";
import Footer from "../Include/Footer";

export default function Root(){
    return(
        <div>
            <Header></Header>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    )
}