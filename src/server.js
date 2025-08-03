const Hapi = require('@hapi/hapi');
const router = require('./router/router');

const port = process.env.PORT || 9000;
const host = process.env.NODE_ENV === 'production' ? '0.0.0.0' : 'localhost';

const init = async () => {
  const server = Hapi.Server({
    port,
    host,
  });

  server.route(router);
  await server.start();
};

init();
