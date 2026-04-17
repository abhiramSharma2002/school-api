import pool from "../config/db";
import { School } from "../types/school.types";

export const createSchool = async (data: School) => {
  const sql =
    "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)";

  const [result]: any = await pool.execute(sql, [
    data.name,
    data.address,
    data.latitude,
    data.longitude,
  ]);

  return result;
};

export const getSchools = async (): Promise<School[]> => {
  const [rows] = await pool.execute("SELECT * FROM schools");
  return rows as School[];
};