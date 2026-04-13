import rateLimit from "express-rate-limit";
import { RedisReply, RedisStore } from "rate-limit-redis";
import { redisClient } from "../redis/client";

export const loginRateLimiter = rateLimit({
  max: 10,
  windowMs: 15 * 60 * 1000,
  standardHeaders: true,
  legacyHeaders: false,
  message: "Too many login attempts, please try again later",
  store: new RedisStore({
    sendCommand: (...args: string[]) =>
      redisClient.call(
        ...(args as [string, ...string[]]),
      ) as Promise<RedisReply>,
    prefix: "rl:login:",
  }),
});

export const registerRateLimiter = rateLimit({
  max: 5,
  windowMs: 60 * 60 * 1000,
  standardHeaders: true,
  legacyHeaders: false,
  message: "Too many registration attempts",
  store: new RedisStore({
    sendCommand: (...args: string[]) =>
      redisClient.call(
        ...(args as [string, ...string[]]),
      ) as Promise<RedisReply>,
    prefix: "rl:register:",
  }),
});
