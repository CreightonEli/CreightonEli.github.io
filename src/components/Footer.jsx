// Footer for the website
import { Link } from 'react-router-dom';
import { HeartIcon, MoonStarsIcon } from '@phosphor-icons/react';

function Footer() {
    return (
        <footer>
            <div className='footer-top'>
                <div className='text-group'>
                    <span>
                        <MoonStarsIcon weight='bold' /> Elijah Creighton
                    </span>
                    <p>Building thoughtful digital products, useful tools, and some well-crafted fun.</p>

                </div>
                <div className='link-group'>
                    <div className='link-top'>
                        <ul>
                            <li><Link to={"/"}>Home</Link></li>
                            <li><Link to={"/projects"}>Projects</Link></li>
                            <li><Link to={"/resume"}>Resume</Link></li>
                            <li><Link to={"/contact"}>Contact</Link></li>
                        </ul>
                    </div>
                    <div className='link-bottom'>
                        <ul>
                            <li><a href="https://github.com/CreightonEli" target='_blank' >GitHub</a></li>
                            <li><a href="https://linkedin.com/in/creightone" target='_blank' >LinkedIn</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className='footer-bottom'>
                <span className='text-left'>© 2026 ELIJAH CREIGHTON</span>
                <span className='text-right'>DESIGNED WITH <HeartIcon weight='fill'/></span>
            </div>
        </footer>
    )
}

export default Footer