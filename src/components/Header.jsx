import React from 'react'

function Header() {
    return (
        <>
            <nav class="navbar bg-body-tertiary">
                <div class="container-fluid">
                    <a class="navbar-brand">Navbar</a>
                    <form class="d-flex" role="search">
                            <button class="btn btn-primary" type="submit">Search</button>
                    </form>
                </div>
            </nav>
        </>
    )
}

export default Header
