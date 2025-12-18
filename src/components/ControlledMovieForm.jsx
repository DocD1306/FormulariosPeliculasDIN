import { useState } from "react";

export default function ControlledMovieForm(){

    const [formData, setFormData] = useState({
        name: "",
        director: "",
        clasification: "",
        income: "",
        grade: "",
        photo: ""
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        
        const { id, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [id]: value
        }));

        if(errors[id]){
            setErrors((prev) => {
                const newErrors={...prev};
                delete newErrors[id];
                return newErrors;
            })
        }
        
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const newErrors = {};

        if(formData.name.length < 5){
            newErrors.name = "El nombre debe contener al menos 5 caracteres";
        }

        if(formData.director.length < 5){
            newErrors.director = "El director debe contener al menos 5 caracteres";
        }

        if(formData.clasification === ""){
            newErrors.clasification = "Debes añadir una clasificación"
        }

        if(formData.grade < 1 || formData.grade > 10){
            newErrors.grade = "La nota debe tener un valor de entre 1 a 10";
        }

        if(!/^http.*$/.test(formData.photo)){
            newErrors.photo = "La url de la foto debe empezar por htttp";
        }
        
        setErrors(newErrors)

        if(Object.keys(errors).length > 0){
            return;
        }

        console.log("Datos enviados: " , formData); 
    }

    return(
    <>
        <form 
            noValidate
            onSubmit={handleSubmit}
            className="w-full max-w-lg mx-auto bg-white shadow-xl rounded-lg px-8 pt-6 pb-8 mb-4 mt-10 border border-gray-100"
        >
        
            <div className="mb-4">
                <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">
                    Nombre
                </label>
                <input
                    id="name" 
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200 ${errors.name ? "border-red-500 ring-2 ring-red-200" : "border-gray-300"}`}
                    required
                    aria-describedby={errors.name ? "error-name" : undefined}
                    aria-invalid={!!errors.name}
                />
                {errors.name &&
                    <p
                        id="error-name"
                        className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2"
                    >
                        {errors.name}
                    </p>
                }
            </div>

            <div className="mb-4">
                <label htmlFor="director" className="block text-gray-700 text-sm font-bold mb-2">
                    Director
                </label>
                <input
                    id="director" 
                    type="text"
                    value={formData.director}
                    onChange={handleChange}
                    className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200 ${errors.director ? "border-red-500 ring-2 ring-red-200" : "border-gray-300"}`}
                    required
                    aria-describedby={errors.director ? "error-director" : undefined}
                    aria-invalid={!!errors.director}
                />
                {errors.director &&
                    <p
                        id="error-director"
                        className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2"
                    >
                        {errors.director}
                    </p>
                }
            </div>
            
            <div className="mb-4">
                <label htmlFor="clasification" className="block text-gray-700 text-sm font-bold mb-2">
                    Clasificación
                </label>
                <input
                    id="clasification" 
                    type="text"
                    value={formData.clasification}
                    onChange={handleChange}
                    className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200 ${errors.clasification ? "border-red-500 ring-2 ring-red-200" : "border-gray-300"}`}
                    aria-describedby={errors.clasification ? "error-clasification" : undefined}
                    aria-invalid={!!errors.clasification}
                />
                {errors.clasification &&
                    <p
                        id="error-clasification"
                        className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2"
                    >
                        {errors.clasification}
                    </p>
                }
            </div>

             <div className="mb-4">
                <label htmlFor="income" className="block text-gray-700 text-sm font-bold mb-2">
                    Recaudación
                </label>
                <input
                    id="income" 
                    type="text"
                    value={formData.income}
                    onChange={handleChange}
                    className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
                />
            </div>

             <div className="mb-4">
                <label htmlFor="grade" className="block text-gray-700 text-sm font-bold mb-2">
                    Nota
                </label>
                <input
                    id="grade" 
                    type="number"
                    value={formData.grade}
                    onChange={handleChange}
                    className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200 ${errors.grade ? "border-red-500 ring-2 ring-red-200" : "border-gray-300"}`}
                    required
                    aria-describedby={errors.grade ? "error-grade" : undefined}
                    aria-invalid={!!errors.grade}
                />
                {errors.grade &&
                    <p
                        id="error-grade"
                        className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2"
                    >
                        {errors.grade}
                    </p>
                }
            </div>

            <div className="mb-6">
                <label htmlFor="photo" className="block text-gray-700 text-sm font-bold mb-2">
                    Cartelera (URL)
                </label>
                <input
                    id="photo" 
                    type="text"
                    value={formData.photo}
                    onChange={handleChange}
                    className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200 ${errors.photo ? "border-red-500 ring-2 ring-red-200" : "border-gray-300"}`}
                    required
                    aria-describedby={errors.photo ? "error-photo" : undefined}
                    aria-invalid={!!errors.photo}
                />
                {errors.photo &&
                    <p
                        id="error-photo"
                        className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2"
                    >
                        {errors.photo}
                    </p>
                }
            </div>

            <button 
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50 disabled:cursor-not-allowed transition duration-150 ease-in-out"
                disabled={Object.keys(errors).length > 0}
            >
                Enviar
            </button>


        </form>
    </>
   ); 
}