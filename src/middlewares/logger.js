import fs from 'fs';
import path from 'path';
import morgan from 'morgan';
import * as rfs from 'rotating-file-stream';

const logDirectory = path.join(process.cwd(), 'logs');
fs.existsSync(logDirectory) || fs.mkdirSync(logDirectory);

const accessLogStream = rfs.createStream('access.log', {
  interval: '1d',
  path: logDirectory,
});

morgan.token('remote-ip', (req) => {
  return req.ip || req.socket.remoteAddress;
});

const format = '[:date[iso]] :remote-ip :method :url :status - :response-time ms';

const loggerMiddleware = morgan(format, { stream: accessLogStream });

export default loggerMiddleware;
