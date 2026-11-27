import Link from 'react-router-dom'
export default function Header() {

    return (
        <header>
            <h1>Site de teste</h1>
            <nav>

                <Link to = {'/'}></Link>
                <a href="">Página Inicial</a>
                <a href="">Página 2</a>
                <a href="">Página 3</a>
                <a href="">Página 4</a>
            </nav>
        </header>
    )
}
