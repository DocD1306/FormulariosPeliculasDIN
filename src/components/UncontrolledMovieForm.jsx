import { useRef, useState } from "react";

export default function UncontrolledMovieForm(){
    
    const [error, setError] = useState("");

    const nameRef = useRef(null);
    const directorRef = useRef(null);
    const clasificationRef = useRef(null);
    const incomeRef = useRef(null);
    const gradeRef = useRef(null);
    const photoRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();


        if(nameRef.current.value.length < 5){
            setError("El nombre debe tener al menos 5 caracteres");
            return;
        }


        if(directorRef.current.value.length < 5){
            setError("El director debe tener al menos 5 caracteres");
            return;
        }

        if(gradeRef.current.value < 1 || gradeRef.current.value > 10){
            setError("La nota debe ser un número entre el 1 y el 10");
            return;
        }

        if(!/^http.*$/.test(photoRef.current.value)){
            setError("La URL de la foto debe comenzar por 'http'");
            return;
        }

        setError("");

        console.log(
            "Datos enviados: ", 
            nameRef.current.value,
            directorRef.current.value,
            clasificationRef.current.value,
            incomeRef.current.value,
            gradeRef.current.value,
            photoRef.current.value
        );
    }
    
    return(
        <>
            <form 
                noValidate
                onSubmit={handleSubmit}
                className="w-full max-w-lg mx-auto bg-white shadow-xl rounded-lg px-8 pt-6 pb-8 mb-4 mt-10 border border-gray-100"
            >
                <div className="mb-4">
                    <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">Nombre</label>
                    <input 
                        id="name"
                        type="text"
                        ref={nameRef}
                        className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200" 
                        required
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="director" className="block text-gray-700 text-sm font-bold mb-2">Director</label>
                    <input 
                        id="director"
                        type="text"
                        ref={directorRef}
                        required
                        className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200" 
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="clasification" className="block text-gray-700 text-sm font-bold mb-2">Clasificación</label>
                    <input 
                        id="clasification"
                        type="text"
                        ref={clasificationRef}
                        className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200" 
                        required
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="income" className="block text-gray-700 text-sm font-bold mb-2">Recaudación</label>
                    <input 
                        id="income"
                        type="text"
                        ref={incomeRef}
                        className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200" 
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="grade" className="block text-gray-700 text-sm font-bold mb-2">Nota</label>
                    <input 
                        id="grade"
                        type="number"
                        ref={gradeRef}
                        defaultValue={5}
                        className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200" 
                        required
                    />
                </div>
                <div className="mb-6">
                    <label htmlFor="photo" className="block text-gray-700 text-sm font-bold mb-2">Cartelera (URL)</label>
                    <input 
                        id="photo"
                        type="text"
                        ref={photoRef}
                        className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200" 
                    />
                </div>

                { error && <p className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2">{error}</p>}

                <button 
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition duration-200 shadow-md"
                >Enviar</button>

            </form>
        </>
    );
}