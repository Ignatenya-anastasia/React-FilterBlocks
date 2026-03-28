import style from '../Header/Header.module.scss';
import logo from '../../image/logo.svg'
import { Link } from 'react-router-dom';

function Header(){
    return(
        <div className={style.background}>
        <div className={style.container}>
            <img src={logo} />
            <div className={style.nav}>
                <Link to='/'><p className={style.selected}>Поиск Вакансий</p></Link>
                <Link to='/basket'><p>Избранное</p></Link>
                
            </div>
        </div>
        </div>
    )
}
export default Header;