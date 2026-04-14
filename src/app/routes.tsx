import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { Home } from "./pages/Home";
import { Courses } from "./pages/Courses";
import { PointOfView } from "./pages/PointOfView";
import { MatrixMembership } from "./pages/MatrixMembership";
import { Documentaries } from "./pages/Documentaries";
import { Merch } from "./pages/Merch";
import { Cart } from "./pages/Cart";
import { PaymentMethod } from "./pages/PaymentMethod";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "courses", Component: Courses },
      { path: "point-of-view", Component: PointOfView },
      { path: "matrix-membership", Component: MatrixMembership },
      { path: "documentaries", Component: Documentaries },
      { path: "merch", Component: Merch },
      { path: "cart", Component: Cart },
      { path: "payment", Component: PaymentMethod },
      { path: "login", Component: Login },
      { path: "signup", Component: Signup },
    ],
  },
]);
