import { Response } from "express";

export const sendSuccess = (
  res: Response,
  code: number,
  message: string,
  data?: unknown
) => {
  return res.status(code).send({
    code: code,
    success: true,
    message: message,
    data: data ?? {},
  });
};

export const sendError = (
  res: Response,
  code: number,
  message: string,
  error?: unknown
) => {
  return res.status(code).send({
    code: code,
    success: true,
    message: message,
    error: error ?? {},
  });
};
