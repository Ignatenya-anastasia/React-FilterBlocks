import style from '../Card/Card.module.scss';
import { Link } from "react-router-dom";
import map from '../../image/mapImgCardList.svg';
import star from '../../image/starImgCardList.svg';

function Card({id, title, salary, schedule, location, responsibilities, requirements,   conditions}){
    return(
        <Link to={`/vacancy/${id}`}>
        <div className={style.container}>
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
            <img src={star} className={style.star}/>
        </div>
        </Link>
    )
}
export default Card;