import { useState } from "react";
import ControlledMovieForm from "../components/ControlledMovieForm";
import UncontrolledMovieForm from "../components/UncontrolledMovieForm";
import InterpreterForm from "../components/InterpreterForm";

/**
 * Component that renders the administration dashboard welcome page.
 * * It displays a welcome message and title specific to the admin area.
 * * @component
 * @returns {JSX.Element} JSX element containing the admin welcome title and message.
 */
function AdminPage() {

    const [activeForm, setActiveForm] = useState(1);

    return (
        <>
            <div className="flex flex-wrap justify-center gap-4 p-6 bg-white border-b border-gray-200 shadow-sm">
                <button
                    onClick={() => setActiveForm(1)}
                    className="px-5 py-2.5 text-sm font-bold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 focus:ring-4 focus:outline-none focus:ring-blue-100 transition-all duration-200 shadow-sm"
                >
                    Añadir Película (Controlado)
                </button>
                <button
                    onClick={() => setActiveForm(2)}
                    className="px-5 py-2.5 text-sm font-bold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 focus:ring-4 focus:outline-none focus:ring-blue-100 transition-all duration-200 shadow-sm"
                >
                    Añadir Película (No Controlado)
                </button>
                <button
                    onClick={() => setActiveForm(3)}
                    className="px-5 py-2.5 text-sm font-bold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 focus:ring-4 focus:outline-none focus:ring-blue-100 transition-all duration-200 shadow-sm"
                >
                    Añadir Intérprete
                </button>
            </div>
            <div className="bg-gray-50 min-h-screen py-10 px-4">
                {activeForm === 1 && <ControlledMovieForm />}
                {activeForm === 2 && <UncontrolledMovieForm />} 
                {activeForm === 3 && <InterpreterForm />}
            </div>
        </>
    );
}

export default AdminPage;