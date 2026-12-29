import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from '../src/App';

export const render = path => renderToString(
  <StaticRouter location={path}><App/></StaticRouter>
);
