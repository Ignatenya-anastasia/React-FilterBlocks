import { useEffect, useState } from "react";
import Header from "../../components/Header/Header";
import Card from "../../components/Card/Card";
import style from '../Basket/Basket.module.scss';
import defaultImg from '../../assets/defaultImg.svg'
import { Link } from "react-router-dom";
import CardBasket from "../../components/CardBasket/CardBasket";

function Basket(){
    const [item, setItem] = useState([]);

    const getDataFRomStorage = () => {
        const result =  localStorage.getItem('star');
        const data = JSON.parse(result) || [];
        console.log(data);
        setItem(data);
        
    }
    useEffect(() => {
        getDataFRomStorage();
    }, [])
    return(
        <>
        <Header></Header>
        <div className={style['basket-container']}>
            {item.map((el) => <CardBasket id={el.id} title={el.title} salary={el.salary} schedule={el.schedule} location={el.location} responsibilities={el.responsibilities} requirements={el.requirements} conditions={el.conditions} />)}
            <div className={style['def-compon']} style={{display: item.length === 0 ? 'block' : 'none'}}>
            <img src={defaultImg}></img>
            <p>Упс, здесь еще ничего нет!</p>
            <Link to='/'><button>Поиск Вакансий</button></Link>
            </div>
            
        </div>
        </>
    )
}
export default Basket;