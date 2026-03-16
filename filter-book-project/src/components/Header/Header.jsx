import style from '../Header/Header.module.scss';
import logo from '../../image/logo.svg'

function Header(){
    return(
        <div className={style.background}>
        <div className={style.container}>
            <img src={logo} />
            <div className={style.nav}>
                <p className={style.selected}>Поиск Вакансий</p>
                <p>Избранное</p>
            </div>
        </div>
        </div>
    )
}
export default Header;