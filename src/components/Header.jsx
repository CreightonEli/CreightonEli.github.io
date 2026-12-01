// Nav bar for the website
import { Link, NavLink } from 'react-router-dom';
import { SunIcon, MoonIcon, DesktopIcon, ListIcon, XIcon } from '@phosphor-icons/react';
import { useState, useEffect } from 'react';
import logoSrc from '../assets/branding/logo.gif'

const MODES = ['system', 'light', 'dark'];

const THEME_ICONS = {
  light: <SunIcon size={24} weight="bold" />,
  dark: <MoonIcon size={24} weight="bold" />,
  system: <DesktopIcon size={24} weight="bold" />,
};

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return MODES.includes(savedTheme) ? savedTheme : 'system';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') {
      root.removeAttribute('data-theme');
      localStorage.removeItem('theme');
    } else {
      root.setAttribute('data-theme', theme);
      localStorage.setItem('theme', theme);
    }
  }, [theme]);

  const cycleTheme = () => {
    const nextIndex = (MODES.indexOf(theme) + 1) % MODES.length;
    setTheme(MODES[nextIndex]);
  };
  const nextTheme = MODES[(MODES.indexOf(theme) + 1) % MODES.length];

  return (
    <header>
        <nav>
            <div className='logo'>
              <Link to={"/"}>
                {/* <svg width="50" height="52" viewBox="0 0 50 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M49.4839 16.0838C49.574 16.8525 49.3665 17.6243 48.9068 18.2293C48.4471 18.8342 47.773 19.2229 47.0328 19.3097L44.2417 19.6372L44.5817 22.5357C44.6718 23.3044 44.4643 24.0762 44.0046 24.6811C43.5449 25.2861 42.8708 25.6748 42.1306 25.7616C41.3903 25.8484 40.6446 25.6263 40.0574 25.1442C39.4702 24.662 39.0896 23.9592 38.9994 23.1905L38.6594 20.292L35.8683 20.6194C35.1281 20.7062 34.3823 20.4842 33.7951 20.002C33.2079 19.5198 32.8274 18.817 32.7372 18.0483C32.647 17.2796 32.8546 16.5078 33.3143 15.9029C33.7739 15.2979 34.448 14.9092 35.1883 14.8224L37.9794 14.495L37.6394 11.5964C37.5492 10.8277 37.7568 10.056 38.2164 9.45098C38.6761 8.846 39.3502 8.45734 40.0905 8.3705C40.8307 8.28367 41.5765 8.50577 42.1637 8.98794C42.7509 9.47012 43.1314 10.1729 43.2216 10.9416L43.5616 13.8401L46.3527 13.5127C47.093 13.4259 47.8387 13.648 48.4259 14.1301C49.0131 14.6123 49.3937 15.3151 49.4839 16.0838ZM25.2045 10.1167L26.1349 10.0076L26.2482 10.9738C26.3384 11.7425 26.719 12.4453 27.3062 12.9274C27.8934 13.4096 28.6391 13.6317 29.3794 13.5449C30.1196 13.458 30.7937 13.0694 31.2534 12.4644C31.7131 11.8594 31.9206 11.0877 31.8305 10.3189L31.7171 9.35276L32.6475 9.24362C33.3878 9.15678 34.0619 8.76812 34.5215 8.16314C34.9812 7.55816 35.1888 6.78642 35.0986 6.01768C35.0084 5.24895 34.6279 4.54619 34.0407 4.06402C33.4535 3.58184 32.7077 3.35975 31.9675 3.44658L31.0371 3.55572L30.9238 2.58955C30.8336 1.82081 30.453 1.11806 29.8658 0.635886C29.2786 0.153712 28.5329 -0.0683876 27.7926 0.0184491C27.0524 0.105286 26.3783 0.493945 25.9186 1.09892C25.4589 1.70391 25.2513 2.47565 25.3415 3.24439L25.4549 4.21056L24.5245 4.3197C23.7842 4.40653 23.1101 4.79519 22.6505 5.40017C22.1908 6.00515 21.9832 6.7769 22.0734 7.54563C22.1636 8.31437 22.5441 9.01712 23.1313 9.4993C23.7185 9.98147 24.4643 10.2036 25.2045 10.1167ZM45.3983 29.8789C45.7673 30.2308 46.0403 30.6774 46.1892 31.1729C46.338 31.6684 46.3575 32.1949 46.2454 32.6984C45.3482 36.6654 43.5003 40.3253 40.8721 43.3403C38.244 46.3554 34.9204 48.6284 31.2079 49.9498C27.4954 51.2711 23.5138 51.5981 19.6304 50.9007C15.747 50.2032 12.0869 48.5037 8.98799 45.9591C5.88905 43.4144 3.45106 40.1065 1.89902 36.3407C0.346971 32.5749 -0.269133 28.4725 0.10756 24.412C0.484253 20.3515 1.84161 16.4639 4.05436 13.1077C6.26712 9.75159 9.26399 7.03514 12.7684 5.20904C13.2128 4.97802 13.7094 4.87434 14.2074 4.90863C14.7054 4.94292 15.1868 5.11395 15.6022 5.40418C16.0176 5.69441 16.3521 6.09338 16.5713 6.56017C16.7905 7.02696 16.8866 7.54477 16.8497 8.06047C16.7564 9.39428 16.7882 10.7355 16.9445 12.0652C17.5811 17.4439 20.2463 22.3596 24.3554 25.7337C28.4645 29.1078 33.6817 30.6648 38.8624 30.0629C40.1406 29.9127 41.4006 29.6345 42.6249 29.2322C43.0988 29.0757 43.6054 29.0531 44.0927 29.1668C44.5801 29.2804 45.0307 29.5262 45.3983 29.8789ZM39.0773 35.9145C32.5627 36.5452 26.0436 34.5324 20.8872 30.2983C15.7308 26.0641 12.3375 19.9375 11.419 13.2031C9.5088 14.9968 8.00206 17.2043 7.00366 19.6719C6.00525 22.1395 5.53917 24.8079 5.63786 27.4913C5.73655 30.1748 6.39764 32.8088 7.57511 35.2099C8.75257 37.6111 10.4181 39.7218 12.4558 41.395C14.4935 43.0682 16.8543 44.2638 19.374 44.8985C21.8937 45.5332 24.5116 45.5917 27.0455 45.0701C29.5795 44.5484 31.9686 43.4591 34.0465 41.8779C36.1244 40.2967 37.8412 38.2617 39.0773 35.9145Z" fill="currentColor"/>
                </svg> */}
                <img src={logoSrc} alt="" />
                {/* EC */}
              </Link>
            </div>
            <div className='nav-menu' id='header-menu' data-open={isMenuOpen}>
              <ul>
                  <NavLink to="/" end onClick={() => setIsMenuOpen(false)}><li>Home</li></NavLink>
                  <NavLink to="/projects" onClick={() => setIsMenuOpen(false)}><li>Projects</li></NavLink>
                  <NavLink to="/resume" onClick={() => setIsMenuOpen(false)}><li>Resume</li></NavLink>
                  <NavLink to="/contact" onClick={() => setIsMenuOpen(false)}><li>Contact</li></NavLink>
              </ul>
            </div>
            <button
              className='menu-toggle'
              type='button'
              aria-expanded={isMenuOpen}
              aria-controls='header-menu'
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <XIcon size={24} weight="bold" /> : <ListIcon size={24} weight="bold" />}
            </button>
            <button
              className='dark-mode-btn'
              onClick={cycleTheme}
              aria-label={`Current theme: ${theme}. Switch to ${nextTheme} mode`}
              title={`Switch to ${nextTheme} mode`}
            >
              {THEME_ICONS[theme]}
            </button>
        </nav>
    </header>
  )
}

export default Header