import { Link, Links } from "react-router-dom"
import { RiGlobalLine } from "react-icons/ri";
import { FaRegQuestionCircle } from "react-icons/fa";
import { CiBellOn } from "react-icons/ci";




export default function Header() {
    const navLink = <>
        <li className="group">
            <Link className="flex flex-col gap-0 overflow-hidden p-0 m-0">
                <span>Home</span>
                <div className="w-full h-[2px] bg-black translate-x-[-100%] transition-transform duration-700 group-hover:translate-x-0"></div>
            </Link>
        </li>
    </>
    return (
        <div className="navbar bg-base-100 max-w-[1280px] w-full mx-auto">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {navLink}
                    </ul>
                </div>
                <a className="btn btn-ghost text-xl">daisyUI</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {navLink}
                </ul>
            </div>
            <div className="navbar-end flex items-center gap-3">
                <div className="flex items-center gap-1">
                    <RiGlobalLine />
                    <select name="language" id="">
                        <option value="english">English</option>
                        <option value="bangla">Bangla</option>
                    </select>
                </div>

                <div className="flex items-center gap-1">
                    <FaRegQuestionCircle />
                    <Link><span className="text-[16px]/[100%]">Help</span></Link>
                </div>

                <div className="w-10 h-10 border-2 flex items-center justify-center rounded-[5px] relative">
                    <CiBellOn className="text-[24px]"/>
                    <span className="absolute top-[-10px] w-4 h-4 right-[-8px] p-1 bg-amber-300 rounded-full text-[12px] flex items-center justify-center">1</span>
                </div>
            </div>
        </div>
    )
}