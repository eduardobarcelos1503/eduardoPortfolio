import { createBrowserRouter } from 'react-router-dom';
import DefaultLayout from '../layouts/DefaultLayout';
import Home from '../pages/Home';
import About from '../pages/About';
import Blog from '../pages/Blog';
import BlogPost from '../pages/BlogPost';
import Projects from '../pages/Projects';
import ProjectDetail from '../pages/ProjectDetail';
import Contact from '../pages/Contact';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <DefaultLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'about',
        element: <About />,
      },
           {
        path: 'blog',
        element: <Blog />,
      },
      {
        path: 'blog/:slug',
        element: <BlogPost />,
      },
       {
        path: 'projects',
        element: <Projects />,
      },
      {
        path: 'projects/:slug',
        element: <ProjectDetail />,
      },
         {
        path: 'contact',
        element: <Contact />,
      },
    ],
  },
]);

