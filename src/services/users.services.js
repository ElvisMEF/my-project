import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getAllUsers = async () => {
  return prisma.user.findMany({
    select: {
      id: true,
      username: true,
      email: true,
      password: false,
      bookings: true,
      reviews: true,
    },
  });
};

export const getUserById = async (id) => {
  return prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      username: true,
      email: true,
      password: false,
      bookings: true,
      reviews: true,
    },
  });
};

export const createUser = async (userData) => {
  return prisma.user.create({
    data: userData,
    select: {
      id: true,
      username: true,
      email: true,
      password: false,
    },
  });
};

export const updateUser = async (id, userData) => {
  return prisma.user.update({
    where: { id },
    data: userData,
    select: {
      id: true,
      username: true,
      email: true,
      password: false,
    },
  });
};

export const deleteUser = async (id) => {
  return prisma.user.delete({
    where: { id },
  });
};
