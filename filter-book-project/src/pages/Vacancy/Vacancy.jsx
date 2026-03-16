import { useParams } from "react-router-dom";
import vacancies from "../../storage";
import style from '../Vacancy/Vacancy.module.scss';
import Header from "../../components/Header/Header";
import map from '../../image/mapImgCardList.svg';



function Vacancy(){
    const {id} = useParams();
    const res = vacancies.filter((el) => el.id == id)
    return(
        <div className={style.background}>
            <Header/>
            <main>
                <div className={style['main-section']}>
                    <div className={style['main-form']}>
                        <div className={style.container}>
                                    <div className={style.info}>
                                    <h2>{res[0].title}</h2>
                                    <div className={style['first-level']}>
                                        <p>з/п {res[0].salary}</p>
                                        <ul className={style['style-list']}>
                                            <li>{res[0].schedule}</li>
                                        </ul>
                                    </div>
                                    <div className={style['second-level']}>
                                        <img src={map} alt="" />
                                        <p>{res[0].location}</p>
                                    </div>
                                    </div>
                                </div>
                    </div>

                    <div className={style['form-blocks-info']}>
                        <div className={style.container}>
                        <div>
                        <h2>Обязанности:</h2>
                        <ul>
                            {res[0].responsibilities.map((el) => <li>{el}</li>)}
                        </ul>
                        </div>

                        <div>
                        <h2>Требования:</h2>
                        <ul>
                            {res[0].requirements.map((el) => <li>{el}</li>)}
                        </ul>
                        </div>

                        <div>
                        <h2>Условия:</h2>
                        <ul>
                            {res[0].conditions.map((el) => <li>{el}</li>)}
                        </ul>
                        </div>
                    </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
export default Vacancy;