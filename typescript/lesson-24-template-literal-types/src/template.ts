type Page = "home" | "about";
type Route = `/${Page}`;

function go(route: Route): string {
  return `Going to ${route}`;
}

console.log(go("/home"));

go("about");
