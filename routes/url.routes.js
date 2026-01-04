import express from 'express';
import { createShortURL, redirectToOriginalURL } from '../contoller/url.controller.js';

const urlRouter = express.Router();

urlRouter.post('/', createShortURL);
urlRouter.get('/:code', redirectToOriginalURL);

export default urlRouter;