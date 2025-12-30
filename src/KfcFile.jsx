import React,{Component} from "react";
import Navbar from "./Components/Navbar";
import Menu from "./Components/Menu";
import Footer from "./Components/Footer";
import About from "./Components/About";
 class KfcFile extends Component {
    render () {
        return <>
        <Navbar/>
        <Menu/>
        <Footer/>
        <About/>
        </>
    }
}
export default KfcFile;