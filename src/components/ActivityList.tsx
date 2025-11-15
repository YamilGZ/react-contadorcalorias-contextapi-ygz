import { PencilSquareIcon, XCircleIcon } from "@heroicons/react/24/outline"
import { useActivity } from "../hooks/useActivity"

export default function ActivityList() {

    const { state, dispatch, categoryName, isEmptyActivities } = useActivity()
 
  return (
    <>
        <h2 className=" text-4xl font-bold text-slate-600 text-center">
            Comida y Actividades
        </h2>

        {isEmptyActivities ? <p className="font-medium text-center my-5">No hay actividades aún...</p> :
        
        state.activities.map( activity => ( 
            <div key={activity.id} className=" px-5 py-10 bg-gray-200 mt-5 flex flex-col md:flex-row justify-between items-center md:items-center rounded-lg shadow">
                <div className=" space-y-2 text-center">
                    <p className={`inline-block rounded-lg px-10 py-2 text-white uppercase font-bold ${activity.category === 1 ? 'bg-lime-500' : 'bg-orange-500'}`}>
                        {categoryName(+activity.category)}
                    </p>
                    <p className=" text-2xl font-bold pt-5">
                        {activity.name}
                    </p>
                    <p className={`font-black text-4xl ${activity.category === 1 ? 'text-lime-500' : 'text-orange-500'}`}>
                        {activity.calories} {' '}
                        <span>Calorias</span>
                    </p>
                </div>

                <div className=" flex gap-5 items-center mt-5 md:mt-0">
                    <button
                        onClick={() => dispatch({type: 'set-activeId', payload: {id: activity.id}})}
                        className="flex items-center gap-2"
                    >
                        <PencilSquareIcon className=" h-8 w-8 text-gray-800 cursor-pointer"/>
                        <span className="text-gray-800 font-medium md:hidden">Editar</span>
                    </button>

                    <button
                        onClick={() => dispatch({type: 'delete-activeId', payload: {id: activity.id}})}
                        className="flex items-center gap-2"
                    >
                        <XCircleIcon className=" h-8 w-8 text-red-500 cursor-pointer"/>
                        <span className="text-red-500 font-medium md:hidden">Eliminar</span>
                    </button>
                </div>
            </div>
        ))}
    </>
  )
}
