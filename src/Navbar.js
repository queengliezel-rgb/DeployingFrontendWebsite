import React from "react";

function Navbar() {
    return (
        <nav style={{padding: '10px', backgroundColor: '#333', color: 'white'           
        }}>
            <ul style={{display:'flex', liststyle: 'none', gap: '20px'}}>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
                </ul>
                </nav>          
    );
}

export default Navbar;
