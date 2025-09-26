export default defineNuxtRouteMiddleware((to, from) => {
  const { user } = useAuth();
  const excludedRoutes = ["/", "/new"];
  const studentRoles = ["student", "user"];

  // Skip middleware for excluded routes
  if (excludedRoutes.includes(to.path)) return;

  // 1. Not logged in
  if (!user || Object.keys(user).length === 0) {
    if (to.path.startsWith("/auth")) return; // allow auth pages
    return navigateTo("/auth/login");       // redirect otherwise
  }

  const role = user?.role || "user";
  console.log("to.path", to.path, "role", role);

  // 2. Logged-in users: redirect /auth pages
  if (to.path.startsWith("/auth")) {
    return navigateTo(studentRoles.includes(role) ? "/student" : "/admin");
  }

  // 3. Role-based route access
  if (to.path.startsWith("/admin") && studentRoles.includes(role)) {
    return navigateTo("/student");
  }

  if (to.path.startsWith("/student") && !studentRoles.includes(role)) {
    return navigateTo("/admin");
  }

  console.log("User is logged in:", user);
});
