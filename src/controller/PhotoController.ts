import { Request, Response } from "express";
import QRCode from "qrcode";
import { PhotoRepository } from "../repository/PhotoRepository";

const photoRepository = new PhotoRepository();

export class PhotoController {
  async upload(req: Request, res: Response) {
    try {
      if (!req.file) {
        return res.status(400).json({
          message: "Imagem não enviada",
        });
      }

      const user = (req as any).user;

      const photo = await photoRepository.create(req.file.filename, user?.id);

      const imageUrl = `http://localhost:3000/uploads/${photo.image_url}`;

      const qrCode = await QRCode.toDataURL(imageUrl);

      return res.status(201).json({
        photo,
        imageUrl,
        qrCode,
      });
    } catch (error) {
      return res.status(500).json({
        message: "Erro ao salvar foto",
      });
    }
  }

  async list(req: Request, res: Response) {
    const { startDate, endDate, page, limit } = req.query;

    const photos = await photoRepository.findWithFilters({
      startDate: startDate as string,
      endDate: endDate as string,
      page: Number(page) || 1,
      limit: Number(limit) || 10,
    });

    return res.json(photos);
  }

  async generateQrCode(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const photo = await photoRepository.findById(Number(id));

      if (!photo) {
        return res.status(404).json({
          message: "Foto não encontrada",
        });
      }

      const imageUrl = `http://localhost:3000/uploads/${photo.image_url}`;

      const qrCode = await QRCode.toDataURL(imageUrl);

      return res.json({
        qrCode,
        imageUrl,
      });
    } catch (error) {
      return res.status(500).json({
        message: "Erro ao gerar QR Code",
      });
    }
  }
}
