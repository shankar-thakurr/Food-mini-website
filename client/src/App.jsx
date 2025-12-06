import { createBrowserRouter, RouterProvider, useLoaderData, useRouteError } from 'react-router-dom'
import Home from './pages/Home'
import AddFoodRecipe from './pages/AddFoodRecipe'
import EditRecipe from './pages/EditRecipe'
import RecipeDetails from './pages/RecipeDetails'
import Favorites from './pages/Favorites'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import './App.css'
import axios from 'axios'

// Error boundary component
function ErrorBoundary() {
  let error = useRouteError();
  console.error(error);
  
  return (
    <div>
      <h1>Oops!</h1>
      <p>Sorry, an unexpected error has occurred.</p>
      <p>
        <i>{error.statusText || error.message}</i>
      </p>
    </div>
  );
}

// Loader for recipe details
const recipeLoader = async ({ params }) => {
  const response = await axios.get(`http://localhost:5000/recipe/${params.id}`)
  return response.data
}

// Loader for home page recipes
const homeLoader = async () => {
  const response = await axios.get('http://localhost:5000/recipe')
  return response.data
}

// Loader for favorites page
const favoritesLoader = async () => {
  // Return empty data since Favorites component loads from localStorage
  return null;
}

// Create a layout component to wrap routes with Navbar and Footer
function Layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  )
}

// Create wrapper components that use loader data
function HomeWrapper() {
  const recipes = useLoaderData()
  return <Home recipes={recipes} />;
}

function RecipeDetailsWrapper() {
  const recipe = useLoaderData()
  return <RecipeDetails recipe={recipe} />;
}

// Define the router with loaders
const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Layout>
        <HomeWrapper />
      </Layout>
    ),
    loader: homeLoader,
    errorElement: <ErrorBoundary />
  },
  {
    path: "/addRecipe",
    element: (
      <Layout>
        <AddFoodRecipe />
      </Layout>
    ),
    errorElement: <ErrorBoundary />
  },
  {
    path: "/edit/:id",
    element: (
      <Layout>
        <EditRecipe />
      </Layout>
    ),
    errorElement: <ErrorBoundary />
  },
  {
    path: "/recipe/:id",
    element: (
      <Layout>
        <RecipeDetailsWrapper />
      </Layout>
    ),
    loader: recipeLoader,
    errorElement: <ErrorBoundary />
  },
  {
    path: "/favRecipe",
    element: (
      <Layout>
        <Favorites />
      </Layout>
    ),
    loader: favoritesLoader,
    errorElement: <ErrorBoundary />
  },
]);

function App() {
  return <RouterProvider router={router} />
}

export default App