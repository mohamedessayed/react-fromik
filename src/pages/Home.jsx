import { useContext, useEffect, useState } from "react";
import Introduction from "../components/Introduction";
import QoutedByUser from "../components/QoutedByUser";
import Loading from "../components/Loading";
import { qouatData } from "../static/dummyData";
import CounterSection from "../components/CounterSection";
import { userContext } from "../context/UserContext";



const Home = () => {

    const [qoutedDummyData, setQoutedDummyData] = useState(null);
    const[counter,setCounter] = useState(1);
    const [calculatedPrice,setCalculatedPrice] = useState(0)

    const {user} = useContext(userContext)

    const btnClicked = ()=> setCounter(()=>counter + 1)

    useEffect(()=>{
        let timer = setTimeout(()=>{
            
            setQoutedDummyData(qouatData)
            
        },2000)

        console.log('first useEffect');

        return ()=>{
            clearTimeout(timer)
            
        }

    },[])

    useEffect(()=>{
        setCalculatedPrice(()=>counter * 90)
        
    },[counter])
    


    return <>

    <div className="text-center">
        Hello, {user}
    </div>

        <CounterSection price={calculatedPrice} counter={counter} btnClickEvent={btnClicked} />

        <Introduction />

        {
            qoutedDummyData === null ? <Loading /> : <>

                <div className="grid grid-cols-12 gap-3">


                    {qoutedDummyData && qoutedDummyData.map((item, index) => <QoutedByUser code={item.alphanumeric} text={item.text} userName={item.name} key={index} className={'col-span-4'} />
                    )}

                </div>
            </>
        }




    </>
}


export default Home;