import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './view/layout/Layout.jsx';
import RequireLogin from './view/layout/RequireLogin.jsx';
import HomePage from './view/pages/HomePage.jsx';
import BioPage from './view/pages/BioPage.jsx';
import EventsPage from './view/pages/EventsPage.jsx';
import PlaceholderPage from './view/pages/PlaceholderPage.jsx';
import BlogPage from './view/pages/BlogPage.jsx';
import BlogPostPage from './view/pages/BlogPostPage.jsx';
import AddBlogPostPage from './view/pages/AddBlogPostPage.jsx';
import AddEventPage from './view/pages/AddEventPage.jsx';
import LoginPage from './view/pages/LoginPage.jsx';

/** Request mappings: the same URLs the Spring controllers served. */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="bio" element={<BioPage />} />
        <Route path="events" element={<EventsPage />} />
        <Route path="pastEvents" element={<EventsPage past />} />
        <Route path="teaching" element={<PlaceholderPage title="Teaching" />} />
        <Route path="lessons" element={<PlaceholderPage title="Lessons" />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="blogPost/:id" element={<BlogPostPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="addBlogPost" element={<RequireLogin><AddBlogPostPage /></RequireLogin>} />
        <Route path="addEvent" element={<RequireLogin><AddEventPage /></RequireLogin>} />
        {/* WebsiteErrorController: anything unknown redirects home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
