import { db } from "../database/connection";

export class PhotoRepository {
  async create(image_url: string, user_id?: number) {
    const [photo] = await db("photos")
      .insert({
        image_url,
        user_id,
      })
      .returning("*");

    return photo;
  }

  async findWithFilters({
    startDate,
    endDate,
    page = 1,
    limit = 10,
  }: {
    startDate?: string;
    endDate?: string;
    page?: number;
    limit?: number;
  }) {
    // Total geral (sem filtro)
    const totalGeralResult = await db("photos").count("* as count").first();

    const totalGeral = Number(totalGeralResult?.count);

    // Query base com filtros
    const query = db("photos");

    if (startDate) {
      query.where("created_at", ">=", startDate);
    }

    if (endDate) {
      query.where("created_at", "<=", endDate);
    }

    // Total filtrado
    const totalFiltradoResult = await query.clone().count("* as count").first();

    const totalFiltrado = Number(totalFiltradoResult?.count);

    // Dados paginados
    const data = await query
      .orderBy("created_at", "desc")
      .limit(limit)
      .offset((page - 1) * limit);

    return {
      totalGeral,
      totalFiltrado,
      page,
      limit,
      data,
    };
  }

  async findById(id: number) {
    return await db("photos").where({ id }).first();
  }
}
