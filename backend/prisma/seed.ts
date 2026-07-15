import { PrismaClient, RoleName } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting database seed...");


  // Create Roles

  const adminRole = await prisma.role.upsert({
    where: {
      name: RoleName.ADMIN,
    },
    update: {},
    create: {
      name: RoleName.ADMIN,
    },
  });


  const managerRole = await prisma.role.upsert({
    where: {
      name: RoleName.PROJECT_MANAGER,
    },
    update: {},
    create: {
      name: RoleName.PROJECT_MANAGER,
    },
  });


  const memberRole = await prisma.role.upsert({
    where: {
      name: RoleName.TEAM_MEMBER,
    },
    update: {},
    create: {
      name: RoleName.TEAM_MEMBER,
    },
  });


  console.log("Roles created");


  // Password

  const password = await bcrypt.hash(
    "Admin@123",
    12
  );


  // Admin User

  const admin = await prisma.user.upsert({

    where: {
      email: "admin@company.com",
    },

    update: {},

    create: {

      name: "System Administrator",

      email: "admin@company.com",

      password,

      roleId: adminRole.id,

    },

  });



  // Project Manager

  const manager = await prisma.user.upsert({

    where: {
      email: "manager@company.com",
    },

    update: {},

    create: {

      name: "Project Manager",

      email: "manager@company.com",

      password,

      roleId: managerRole.id,

    },

  });



  // Team Member

  const member = await prisma.user.upsert({

    where: {
      email: "member@company.com",
    },

    update: {},

    create: {

      name: "Team Member",

      email: "member@company.com",

      password,

      roleId: memberRole.id,

    },

  });



  console.log("Users created:");

  console.log(admin.email);
  console.log(manager.email);
  console.log(member.email);

}



main()

.then(() => {

  console.log("Seed completed successfully");

})


.catch((error) => {

  console.error(error);

  process.exit(1);

})


.finally(async () => {

  await prisma.$disconnect();

});