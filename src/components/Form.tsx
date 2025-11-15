import { useState, useEffect } from "react"
import type { ChangeEvent, FormEvent } from "react"
import { v4 as uuidv4 } from 'uuid'
import { categories } from "../data/categories"
import type { Activity } from "../types"
import { useActivity } from "../hooks/useActivity"


const initialState : Activity = {
    id: uuidv4(),
    category: 1,
    name: '',
    calories: 0
}

export default function Form() {

    const { state, dispatch } = useActivity()
    const [ activity, setActivity ] = useState<Activity>(initialState)

    useEffect(() => {
        if(state.activeId) {
            const selectActivity = state.activities.filter( stateActivity => stateActivity.id === state.activeId)[0]
            setActivity(selectActivity)
        }
    }, [state.activeId, state.activities])

    const handleChange = (e : ChangeEvent<HTMLSelectElement> | React.ChangeEvent<HTMLInputElement>) => {
        const isNumberField = ['category', 'calories'].includes(e.target.id)

        setActivity({
            ...activity,
            [e.target.id]: isNumberField ? +e.target.value : e.target.value
        })
    }

    const isValidActivity = () => {
        const { name, calories} = activity
        return name.trim() !== '' && calories > 0
    }

    const handleSubmit = (e : FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        dispatch({type: 'save-activity', payload: {newActivity: activity}})

        setActivity({
            ...initialState,
            id: uuidv4(),
        })
    }

  return (
    <form 
        className=" space-y-5 bg-white shadow p-10 rounded-lg"
        onSubmit={handleSubmit}
    >
        <div className=" grid grid-cols-1 gap-3">
            <label className="font-bold" htmlFor="category">Categoria:</label>
            <select 
                id="category"
                className=" border border-slate-300 p-2 rounded-lg w-full bg-white"
                value={activity.category}
                onChange={handleChange}
            >
                {categories.map(category => (
                    <option
                        key={category.id}
                        value={category.id}
                    >
                        {category.name}
                    </option>
                ))}
            </select>
        </div>

        <div className=" grid grid-cols-1 gap-3">
            <label className="font-bold" htmlFor="name">Actividad:</label>

            <input 
                id="name" 
                type="text"
                className=" border border-slate-300 p-2 rounded-lg"
                placeholder="Ej. Comida, Jugo de Naranja, Ensalada, Ejercicio, Pesas, Bicicleta"
                value={activity.name}
                onChange={handleChange}
            />

        </div>

        <div className=" grid grid-cols-1 gap-3">
            <label className="font-bold" htmlFor="calories">Calorias:</label>

            <input 
                id="calories" 
                type="number" inputMode="numeric" pattern="[0-9]*"
                className=" border border-slate-300 p-2 rounded-lg"
                placeholder="Ej. 300 o 500"
                value={activity.calories === 0 ? '' : activity.calories}
                onChange={(e) => {
                    const v = e.target.value;
                    setActivity(prev => ({ ...prev, calories: v === '' ? 0 : +v }));
                }}
                onBlur={(e) => {
                    const v = e.target.value;
                    setActivity(prev => ({ ...prev, calories: v === '' ? 0 : +v }));
                }}
                min={0}
            />

        </div>

        <input 
            type="submit" 
            className=" text-center bg-gray-800 hover:bg-gray-900 w-full p-2 font-bold uppercase text-white cursor-pointer disabled:opacity-35"
            value={activity.category === 1 ? 'Guardar Comida' : 'Guardar Ejercicio'}
            disabled={!isValidActivity()}
        />
    </form>
  )
}
