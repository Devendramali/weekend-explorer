import { Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import ScrollToTop from '@/components/ScrollToTop';
import Loader from '@/components/Loader';

const Home = lazy(() => import('@/pages/Home'));
const Trips = lazy(() => import('@/pages/Trips'));
const TripDetails = lazy(() => import('@/pages/TripDetails'));
const ExploredPlaces = lazy(() => import('@/pages/ExploredPlaces'));
const Destinations = lazy(() => import('@/pages/Destinations'));
const DestinationDetails = lazy(() => import('@/pages/DestinationDetails'));
const Stories = lazy(() => import('@/pages/Stories'));
const StoryDetails = lazy(() => import('@/pages/StoryDetails'));
const About = lazy(() => import('@/pages/About'));
const Contact = lazy(() => import('@/pages/Contact'));
const NotFound = lazy(() => import('@/pages/NotFound'));
const ComingSoon = lazy(() => import('@/pages/ComingSoon'));

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<Loader />}>
        <Routes>
          {/* <Route path="/" element={<Home />} /> */}
          <Route path="*" element={<ComingSoon />} />
          {/* <Route path="/trips" element={<Trips />} /> */}
          {/* <Route path="/trips/:slug" element={<TripDetails />} /> */}
          {/* <Route path="/explored-places" element={<ExploredPlaces />} /> */}
          {/* <Route path="/destinations" element={<Destinations />} /> */}
          {/* <Route path="/destinations/:slug" element={<DestinationDetails />} /> */}
          {/* <Route path="/stories" element={<Stories />} /> */}
          {/* <Route path="/stories/:slug" element={<StoryDetails />} /> */}
          {/* <Route path="/about" element={<About />} /> */}
          {/* <Route path="/contact" element={<Contact />} /> */}
          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </Suspense>
    </>
  );
}
