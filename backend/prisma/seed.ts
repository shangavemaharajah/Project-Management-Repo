import { PrismaClient, RoleName } from "@prisma/client";
import bcrypt from "bcrypt";


const prisma = new PrismaClient();


async function main() {


  console.log("Starting database seed...");


  // Create roles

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



  // Hash password

  const hashedPassword = await bcrypt.hash(
    "Admin@123",
    12
  );



  // Create admin user


  const adminUser = await prisma.user.upsert({

    where: {
      email: "admin@company.com",
    },


    update: {},


    create: {

      name: "System Administrator",

      email: "admin@company.com",

      password: hashedPassword,

      roleId: adminRole.id,

    },

  });



  console.log(
    "Admin created:",
    adminUser.email
  );


}



main()

.catch((error)=>{

  console.error(error);

  process.exit(1);

})


.finally(async()=>{

  await prisma.$disconnect();

});