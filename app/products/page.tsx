const products = () => {
    return (
        <div>

            <div className="new-launches" style={{display:"flex"}}>
                <h1 className="text">AIRPODS <br /> MAX <br /> 2</h1>

                    <img src="airpods max 2.png" alt="AirPods Max 2" className="airpodsmax" />
                <p>$549</p>


            </div>

               <button className="learn-more">Learn More</button>
               <button className="buy">Buy</button>
           
        </div>


    );
};


export default products;