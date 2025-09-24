import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../../Context/AppContext'

const Doctors = () => {

  const {speciality} = useParams()
const [filterDoc,setFilterDoc] = useState([])
const [showFilter,setShowFilter] = useState(false)

const navigate = useNavigate()

const {doctors} = useContext(AppContext)


const applyFilter = () => {
  if (speciality) {
    setFilterDoc(doctors.filter( doc => doc.speciality === speciality))
    
  } else {
    setFilterDoc(doctors)
  }
}


useEffect(() =>{
applyFilter()
},[doctors,speciality])





  return (
    <div>
      <p className='text-gray-600'>Browse through the doctors specialist.</p>
      <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>
       <button
  className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${
    showFilter ? 'bg-purple-500 text-white' : ''
  }`}
  onClick={() => setShowFilter((prev) => !prev)}
>
  Filters
</button>

      <div
  className={`flex-col gap-4 text-sm text-gray-600 ${
    showFilter ? "flex" : "hidden sm:flex"
  }`}
>
  {/* Your content goes here */}
          <p onClick={ () => speciality === 'General Physician' ? navigate('/doctors') : navigate('/doctors/General Physician')}  className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality ===  "General Physician" ? "bg-indigo-100 text-black"  : ""}`}>General Physician</p>
          <p  onClick={ () => speciality === 'Gynecologist' ? navigate('/doctors') : navigate('/doctors/Gynecologist')}  className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality ===  "Gynecologist" ? "bg-indigo-100 text-black"  : ""}`}> Gynecologist</p>
          <p  onClick={ () => speciality === 'Dermatologist' ? navigate('/doctors') : navigate('/doctors/Dermatologist')}  className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer   ${speciality ===  "Dermatologist" ? "bg-indigo-100 text-black"  : ""}`}>Dermatologist</p>
          <p  onClick={ () => speciality === 'Neurologist' ? navigate('/doctors') : navigate('/doctors/Neurologist')}   className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer    ${speciality ===  "Neurologist" ? "bg-indigo-100 text-black"  : ""}`}>Neurologist</p>
          <p  onClick={ () => speciality === 'Gastroenterologist' ? navigate('/doctors') : navigate('/doctors/Gastroenterologist')}  className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer     ${speciality ===  "Gastroenterologist" ? "bg-indigo-100 text-black"  : ""}`}>Gastroenterologist</p>
        </div>
        <div className="w-full flex flex-wrap gap-4">
          {
            filterDoc.map(
              (item, index) => (
          <div
            key={index}
            className="border border-blue-200 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-md hover:-translate-y-2 transition-all duration-300 bg-white w-[150px] sm:w-[180px]"
          >
            {/* Image Section */}
            <div
              onClick={() => navigate(`/appointment/${item._id}`)}
              className="bg-blue-50 flex justify-center items-center p-3"
            >
              <img className="h-28 object-cover" src={item.image} alt={item.name} />
            </div>

            {/* Text Section */}
            <div className="p-4 space-y-1">
              <div className="flex items-center gap-2 text-sm text-green-500">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>Available</span>
              </div>
              <p className="text-gray-900 text-lg font-medium">{item.name}</p>
              <p className="text-gray-600 text-sm">{item.speciality}</p>
            </div>
          </div>
        )
            )
          }
        </div>
      </div>

    </div>
  )
}

export default Doctors
