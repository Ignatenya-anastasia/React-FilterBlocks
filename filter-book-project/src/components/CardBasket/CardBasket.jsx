import style from './CardBasket.module.scss'
import { Link } from "react-router-dom";
import map from '../../image/mapImgCardList.svg';
import star from '../../image/activeStar.svg';

function CardBasket({id, title, salary, schedule, location, responsibilities, requirements,   conditions}){

    const removeFromBasket = () => {
        const arr = JSON.parse(localStorage.getItem('star')) || [];
        const filterCard = arr.filter((el) => el.id !== id);
        //отфильтровать по id и перещзаписать
        
        localStorage.setItem('star', JSON.stringify(filterCard));
        
    }
    return(
        <>
        <div className={style.container}>
            <Link to={`/vacancy/${id}`}>
            <div className={style.info}>
            <h2>{title}</h2>
            <div className={style['first-level']}>
                <p>з/п {salary}</p>
                <ul className={style['style-list']}>
                    <li>{schedule}</li>
                </ul>
            </div>
            <div className={style['second-level']}>
                <img src={map} alt="" />
                <p>{location}</p>
            </div>
            </div>
            </Link>
            <img src={star} className={style.star} onClick={() => removeFromBasket()}/>
        </div>
        </>
    )
}
export default CardBasket;