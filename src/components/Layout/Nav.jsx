import { useState } from 'react'
import { Link } from 'react-router'
import { appReotes } from './routes'

export default function Nav() {

    const [routes, _] = useState(appReotes);


    return (
        <nav className='p-2'>
            <ul className='flex gap-3 px-4'>
                {
                    routes && routes.map((route, index) => (<li key={index}>
                        <Link to={route.to}>{route.lable}</Link>
                    </li>))
                }
            </ul>
        </nav>
    )
}
