import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getAllHosts = async () => {
  return prisma.host.findMany({
    select: {
      id: true,
      username: true,
      email: true,
      password: false,
      listings: true,
    },
  });
};

export const getHostById = async (id) => {
  return prisma.host.findUnique({
    where: { id },
    select: {
      id: true,
      username: true,
      email: true,
      password: false,
      listings: true,
    },
  });
};

export const createHost = async (hostData) => {
  return prisma.host.create({
    data: hostData,
    select: {
      id: true,
      username: true,
      email: true,
      password: false,
    },
  });
};

export const updateHost = async (id, hostData) => {
  return prisma.host.update({
    where: { id },
    data: hostData,
    select: {
      id: true,
      username: true,
      email: true,
      password: false,
    },
  });
};

export const deleteHost = async (id) => {
  return prisma.host.delete({
    where: { id },
  });
};
