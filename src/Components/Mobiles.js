import React, { Component } from "react";
import MobilesEx from "./MobileEx";

classname Mobiles extends Component {
    render(){
        return(
            <div className="mobiles">
               <MobilesEx tittle='iphone 16 Pro Max' price='144900' path='https://m.media-amazon.com/images/I/61xJlx-3KDL._SL1500_.jpg' />
               <MobilesEx tittle='iphone 16 Pro' price='125999' path='https://m.media-amazon.com/images/I/61xJlx-3KDL._SL1500_.jpg' />
               <MobilesEx tittle='iphone 16 plus' price='89999' path='https://m.media-amazon.com/images/I/61xJlx-3KDL._SL1500_.jpg' />
               <MobilesEx tittle='iphone 16 ' price='79999' path='https://m.media-amazon.com/images/I/61xJlx-3KDL._SL1500_.jpg' />

              

            </div>
        )
    }
}

export default Mobiles