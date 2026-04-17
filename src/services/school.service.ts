import * as SchoolModel from "../models/school.model";
import { calculateDistance } from "../utils/distance";
import { SchoolWithDistance } from "../types/school.types";

export const addSchool = async (data: any) => {
  return await SchoolModel.createSchool(data);
};

// export const listSchools = async (
//   userLat: number,
//   userLng: number
// ): Promise<SchoolWithDistance[]> => {
//   const schools = await SchoolModel.getSchools();

//   return schools
//     .map((school) => ({
//       ...school,
//       distance: calculateDistance(
//         userLat,
//         userLng,
//         school.latitude,
//         school.longitude
//       ),
//     }))
//     .sort((a, b) => a.distance - b.distance);
// };
export const listSchools = async (
  userLat: number,
  userLng: number
): Promise<SchoolWithDistance[]> => {
  const schools = await SchoolModel.getSchools();

  return schools
    .map((school) => {
      const distance = calculateDistance(
        userLat,
        userLng,
        school.latitude,
        school.longitude
      );

      return {
        ...school,
        distance: Number(distance.toFixed(2)), 
      };
    })
    .sort((a, b) => a.distance - b.distance);
};