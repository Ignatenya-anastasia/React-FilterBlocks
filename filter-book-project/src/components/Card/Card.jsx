import style from '../Card/Card.module.scss';
import { Link } from "react-router-dom";
import map from '../../image/mapImgCardList.svg';
import star from '../../image/starImgCardList.svg';

function Card({id, title, salary, schedule, location, responsibilities, requirements,   conditions}){
    const addToBasket = () => {
        const arr = JSON.parse(localStorage.getItem('star')) || [];
        const obj = {id: id, title: title, salary: salary, schedule: schedule, location: location, responsibilities: responsibilities, requirements: requirements, conditions: conditions };
        const result = arr.filter((el) => el.title === title && el.id === id)
        if(!result.length){
            arr.push(obj);
        localStorage.setItem('star', JSON.stringify(arr));
        }
        
    }

    return(

        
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
            <img src={star} className={style.star} onClick={() => addToBasket()}/>
        </div>
        
    )
}
export default Card;