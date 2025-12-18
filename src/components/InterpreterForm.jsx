import { useState } from "react";
import Movies from "../data/movies-interpreters";

export default function InterpreterForm(){
    
    const [formData, setFormData] = useState({
        movie: "",
        name: "",
        birthDate: "",
        biography: "",
        image: ""
    });

    const [errors, setErrors ] = useState({});

    const handleChange = (e) => {

        const { id, value } = e.target; 
    
        setFormData((prev) => ({
            ...prev,
            [id]: value
        }));

        if (errors[id]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[id];
                return newErrors;
            });
        }

    }

    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = {};

        if(formData.movie === ""){
            newErrors.movie = "Seleccione una película de la lista"
        }

        if(formData.name.length < 5){
            newErrors.name = "El nombre de tener al menos 5 letras"
        }

        if(formData.biography.length < 50){
            newErrors.biography = "La descripción debe tener al menos 50 letras"
        }

        if(!/^http.*$/.test(formData.image)){
            newErrors.image = "La dirección (URL) imagen debe empezar por http"
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return; 
        }

        console.log();
    }

    const movies = Movies.map(m => m.nombre);


    return(
        <>
        
        <div className="flex justify-center items-center min-h-screen bg-gray-50 p-6">
            <form 
                noValidate
                onSubmit={handleSubmit}
                className="w-full max-w-lg bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4"
            >
                <div className="mb-4">
                    <label htmlFor="movie" className="block text-gray-700 text-sm font-bold mb-2">Pelicula</label>
                    <div className="relative">
                        <select 
                            id="movie"
                            type="text" 
                            value={formData.movie}
                            onChange={handleChange}
                            className={`block appearance-none w-full bg-white border hover:border-gray-500 px-4 py-2 pr-8 rounded shadow leading-tight focus:outline-none focus:shadow-outline ${errors.movie ? "border-red-500" : "border-gray-200"}`}
                            required
                            aria-describedby={errors.movie ? "error-movie" : undefined}
                            aria-invalid={!!errors.movie}
                        >
                            <option value="" disabled>---Selecciona una película---</option>    
                            {movies.map(m => 
                                <option key={m} value={m}>{m}</option>
                            )}
                        </select>
                        {errors.movie && (
                                <p
                                    id="error-movie"
                                    className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2"
                                >
                                    {errors.movie}
                                </p>
                        )}
                    </div>            
                </div>

                <div className="mb-4">
                    <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">Nombre</label>
                    <input 
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        required 
                        className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors.name ? "border-red-500" : ""}`}
                        aria-describedby={errors.name ? "error-name" : undefined}
                        aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                        <p
                            id="error-name"
                            className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2"
                        >
                            {errors.name}
                        </p>
                    )}
                </div>

                <div className="mb-4">
                    <label htmlFor="birthDate" className="block text-gray-700 text-sm font-bold mb-2">Fecha de Nacimiento</label>
                    <input 
                        id="birthDate"
                        type="date"
                        value={formData.birthDate}
                        onChange={handleChange}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    />
                </div>

                <div className="mb-4">
                    <label htmlFor="biography" className="block text-gray-700 text-sm font-bold mb-2">Biografía</label>
                    <textarea 
                        id="biography"
                        rows="3"
                        value={formData.biography}
                        onChange={handleChange}
                        required 
                        className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors.biography ? "border-red-500" : ""}`}
                        aria-describedby={errors.biography ? "error-biography" : undefined}
                        aria-invalid={!!errors.biography} 
                    />
                    {errors.biography && (
                        <p 
                            id="error-biography" 
                            className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2"
                        >
                            {errors.biography}
                        </p>
                    )}
                </div>

                <div className="mb-6">
                    <label htmlFor="image" className="block text-gray-700 text-sm font-bold mb-2">Imagen</label>
                    <input 
                        id="image"
                        type="text"
                        value={formData.image}
                        onChange={handleChange}
                        required 
                        className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors.image ? "border-red-500" : ""}`}
                        aria-describedby={errors.image ? "error-image" : undefined}
                        aria-invalid={!!errors.image} 
                    />
                    {errors.image && (
                        <p 
                            id="error-image" 
                            className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2"
                        >
                            {errors.image}
                        </p>
                    )}
                </div>

                <button 
                    type="submit"
                    className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50 disabled:cursor-not-allowed transition duration-150 ease-in-out"
                    disabled={Object.keys(errors).length > 0}
                >
                    Enviar
                </button>


            </form>
        </div>

        </>
    )
}