import { BrowserRouter, Routes, Route } from "react-router";

import Home from "../Component/Home";
import App from "../Component/App";
import Top from "../Component/Top-Rated";
import Upcoming from "../Component/Upcoming-Movie";
import Popular from "../Component/Popular";
import SearchMovie from "../Component/SearchMovie";
import Pagenotfound from "../Component/Pagenotfound";
import Singlemovie from "../Component/Singlemovie";
import Parent from "../Component/Parent";
import Parent1 from "../Component/Parent1";

export const routeinfo = (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<Home />} />
        <Route path="popular" element={<Popular />} />
        <Route path="top" element={<Top />} />
        <Route path="upcoming" element={<Upcoming />} />
        <Route path="search/:moviename" element={<SearchMovie />} />
        <Route path="single-movie/:movieid" element={<Singlemovie />} />
        <Route path="parent" element={<Parent />} />
        <Route path="parent1" element={<Parent1 />} />

        <Route path="*" element={<Pagenotfound />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
