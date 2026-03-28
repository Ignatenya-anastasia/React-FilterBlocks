import Card from "../components/Card/Card";
import FilterForm from "../components/FilterForm/FilterForm";
import Header from "../components/Header/Header";
import style from '../pages/Home.module.scss';
import vacansies from '../storage'

function Home() {
    return (
        <div className={style.background}>
            <Header></Header>
            <main>
                <div className={style['main-sections']}>
                <FilterForm></FilterForm>

                <div className={style['card-list']}>
                    <div className={style['card-list-search']}>
                        <input type="text" placeholder="Введите название вакансии"/>
                        <button>Поиск</button>
                    </div>
                    <div className={style['card-list-blocks']}>
                    {vacansies.map((el) => <Card id={el.id} title={el.title} salary={el.salary} schedule={el.schedule} location={el.location} responsibilities={el.responsibilities} requirements={el.requirements} conditions={el.conditions} />)}
                    </div>
                    <div className={style['pagination-container']}>
                        <button>&#60;</button>
                        <button>1</button>
                        <button>2</button>
                        <button>3</button>
                        <button>&gt;</button>
                    </div>
                </div>
                </div>
            </main>
        </div>
    )
}
export default Home;