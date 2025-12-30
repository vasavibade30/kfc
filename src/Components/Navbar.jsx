import React from "react";
class Navbar extends React.Component {
    render() {
        return <>
        <div>
            <h id="location_heading">Allow location access for local store menu and promos</h>
            <img src="https://online.kfc.co.in/static/media/Search_Pin.e88a4d93.svg" id="location_img"></img>
            <button id="location_button">Set Location</button>
            <img src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg" id="kfc_img"></img>
           <ul id="menu_head">Menu</ul>
           <ul id="Deals_head">Deals</ul>
           <ul id="sign_head">Sign In</ul>
           <img src="https://images.ctfassets.net/wtodlh47qxpt/6bJdGLRkksNvWP4LI9ZiFF/cb89d6393492fd093e0f99980abfa39e/Account_Icon.svg?h=36&w=36&fm=webp&fit=fill" id="signin_img"></img>
           <h2 id="second_heading">LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN</h2>
           <button id="button_tag">Start Order</button>
        </div>
        </>
    }
}
export default Navbar;