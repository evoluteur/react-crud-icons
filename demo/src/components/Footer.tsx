// import { Link } from "react-router-dom";
import pkg from "../../package.json";

import "./Footer.scss";

const Footer = () => (
  <div className="Footer" role="contentinfo">
    <div>
      <a
        className="copyright"
        target="ui"
        rel="noopener noreferrer"
        href="https://github.com/evoluteur/react-crud-icons"
      >
        React-CRUD-Icons
      </a>
      &nbsp; is made in California with <div className="heart">♥</div>
    </div>
    <div>
      <a
        className="sponsor"
        href="https://github.com/sponsors/evoluteur"
        target="_blank"
        rel="noopener noreferrer"
      >
        Sponsor me on GitHub
      </a>
    </div>
    <div>
      &copy; {pkg?.copyright?.substring(4, 9)}
      <a href="https://evoluteur.github.io/" target="og">
        Olivier Giulieri
      </a>
    </div>
  </div>
);
/*
            <div className="Footer-links">
            	Evolutility{' = '}
            	<a target="m" rel="noopener noreferrer" href="https://github.com/evoluteur/evolutility-models">Models</a>
                {' + '}
            	<a target="ui" rel="noopener noreferrer" href="https://github.com/evoluteur/evolutility-ui-react">UI</a>
                {' + '}
            	<a target="db" rel="noopener noreferrer" href="https://github.com/evoluteur/evolutility-server-node">Server</a>
            </div>

    */

export default Footer;
