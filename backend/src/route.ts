import express, { Request, Response } from "express";
import { AppDataSource } from "./data-source";
import { Monaco } from "./models/Monaco";
import { sendError, sendSuccess } from "./utils/sendResponse";
import { MonacoType } from "./types/monaco";

const router = express.Router();

router.get("/list", async (req: Request, res: Response) => {
  const monacoRepo = AppDataSource.getRepository(Monaco);
  const [monacoData, total] = await monacoRepo.findAndCount({
    take: 10,
    select: ["id", "code", "language", "theme"],
    where: {
      del_flg: 0,
    },
  });

  return res.status(200).send({
    code: 200,
    success: true,
    message: "Get List Code Success!",
    monacoData,
    total,
  });
});

router.post("/save-code", async (req: Request, res: Response) => {
  const ip = req.ip;
  const userAgent = req.headers["user-agent"];

  const { code, theme, language } = req.body;

  if (!code || !theme || !language) {
    return res.status(400).send({
      code: 400,
      success: false,
      message: "Request params is not enough",
    });
  }

  if (!code || code.length < 1) {
    return res.status(400).send({
      code: 400,
      success: false,
      message: "Code is required",
    });
  }

  const monacoRepo = AppDataSource.getRepository(Monaco);
  const newMonaco = monacoRepo.create({
    code,
    ip,
    theme,
    language,
    userAgent,
    del_flg: 0,
  });

  const saveFlg = await monacoRepo.save(newMonaco);

  return res.status(201).send({
    code: 201,
    success: true,
    message: "Code is saved!",
    id: saveFlg.id,
  });
});

router.put("/monaco/:serial", async (req: Request, res: Response) => {
  try {
    const id = req.params.serial;
    if (!id || Number.isNaN(id)) {
      sendError(res, 400, "Id is not valid!");

      return;
    }

    const { code, theme, language } = req.body;

    const updateObject: MonacoType = {};

    if (code && code.length > 1) {
      updateObject["code"] = code;
    }
    if (theme && theme.length > 1) {
      updateObject["theme"] = theme;
    }
    if (language && language.length > 1) {
      updateObject["language"] = language;
    }

    const monacoRepo = AppDataSource.getRepository(Monaco);
    const updateFlg = await monacoRepo.update({ id: +id }, updateObject);

    return sendSuccess(res, 200, "Update Success!", updateObject);
  } catch (error) {
    console.log({ error });
    sendError(res, 500, "System Error");
    return;
  }
});

router.delete("/monaco/:serial", async (req: Request, res: Response) => {
  try {
    const id = req.params.serial;
    if (!id || Number.isNaN(id)) {
      sendError(res, 400, "Id is not valid!");

      return;
    }

    const monacoRepo = AppDataSource.getRepository(Monaco);
    const deleteFlg = await monacoRepo.update({ id: +id }, { del_flg: 1 });

    return sendSuccess(res, 200, "Update Success!", deleteFlg);
  } catch (error) {
    console.log({ error });
    sendError(res, 500, "System Error");
    return;
  }
});

router.get("/monaco/:serial", async (req: Request, res: Response) => {
  const { serial } = req.params;

  if (!serial || Number.isNaN(serial)) {
    return res.status(400).send({
      code: 400,
      success: false,
      message: "serial is required",
    });
  }

  const monacoRepo = AppDataSource.getRepository(Monaco);
  const monacoData = await monacoRepo.findOne({
    where: {
      id: +serial,
      del_flg: 0,
    },
    select: ["id", "code", "language", "theme"],
  });

  if (!monacoData) {
    return res.status(400).send({
      code: 400,
      success: false,
      message: "Can't not find data with this serial",
    });
  }

  return res.status(200).send({
    code: 200,
    success: true,
    message: "Get Data Success",
    monacoData,
  });
});

export default router;
