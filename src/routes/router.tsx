import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Page from "./routerTitle";
import { RouterInit } from "../utils/routerInit";
import TasksPage from "../pages/tasks/page";
import NotesPage from "../pages/notes/page";

const PageRoutes = () => {
    return (
        <Router>
            <RouterInit />
            <Routes>
                <Route path="/" element={<Page title="TO DO List"><TasksPage /></Page>} />
                <Route path="/sticky-notes" element={<Page title="Sticky Notes"><NotesPage /></Page>} />
            </Routes>
        </Router>
    );
};

export default PageRoutes;