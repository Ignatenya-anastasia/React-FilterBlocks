import style from '../FilterForm/FilterForm.module.scss';
import closeBtn from '../../image/filterFormBtnClose.svg';

function FilterForm(){
    return(
        <div className={style.container}>
            <div className={style['fil-form-header']}>
                <h2>Фильтры</h2>
            <button>Сбросить все <img src={closeBtn} alt="" /></button>
            </div>
            <div className={style['first-form']}>
                <p>Отрасль</p>
                <input type="text" placeholder='Выберете отрасль'/>
            </div>
            <div className={style['sec-form']}>
                <p>Оклад</p>
                <input type="text" placeholder='От'/>
                <input type="text" placeholder='До'/>
            </div>
            <button>Применить</button>
        </div>
    )
}

export default FilterForm;