const ROLE = {
  Admin: "admin",
  Viewer: "viewer",
} as const;

type RoleName = (typeof ROLE)[keyof typeof ROLE];

function can(role: RoleName): boolean {
  return role === ROLE.Admin;
}

console.log(can("admin"), can(ROLE.Viewer));
