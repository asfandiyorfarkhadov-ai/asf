import type { RequestHandler } from 'express';
import * as service from './auth.service.js';
import { UnauthorizedError } from '../../utils/errors.js';

export const registerHandler: RequestHandler = async (req, res, next) => {
  try {
    const result = await service.register(req.body);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

export const loginHandler: RequestHandler = async (req, res, next) => {
  try {
    const result = await service.login(req.body);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

export const refreshHandler: RequestHandler = async (req, res, next) => {
  try {
    const result = await service.refresh(req.body.refreshToken);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

export const logoutHandler: RequestHandler = async (req, res, next) => {
  try {
    const token: string | undefined = req.body?.refreshToken;
    if (token) await service.logout(token);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

export const meHandler: RequestHandler = async (req, res, next) => {
  try {
    if (!req.auth) throw new UnauthorizedError();
    const user = await service.me(req.auth.sub);
    res.json(user);
  } catch (err) {
    next(err);
  }
};
