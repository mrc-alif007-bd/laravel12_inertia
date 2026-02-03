import React from 'react'
import { Link } from '@inertiajs/react'

function navbar() {
    return (
        <>
            <nav className="navbar navbar-expand-sm bg-dark navbar-dark">
                <div className="container-fluid">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <a  className="nav-link active" href="#">Active</a>
                        </li>
                        <li className="nav-item">
                            <Link  className="nav-link" href="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link  className="nav-link" href="/about">About</Link>
                        </li>
                        <li className="nav-item">
                            <Link  className="nav-link" href="/contact">Contact</Link>
                        </li>
                        <li className="nav-item">
                            <Link  className="nav-link disabled" href="#">Disabled</Link>
                        </li>
                    </ul>
                </div>
            </nav>
        </>
    )
}

export default navbar