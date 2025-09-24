import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../Context/AppContext'
import { useNavigate } from 'react-router-dom'

const RelatedDoctors = ({speciality,docId}) => {





     const {doctors} = useContext(AppContext)
     const navigate = useNavigate()



     const [relDoc,setRelDocs] = useState([])



     useEffect(()=>{
    if (doctors.length > 0 && speciality) {
        const doctorsData = doctors.filter((doc)=> doc.speciality === speciality && doc._id !==docId )
        setRelDocs(doctorsData)
    } 
     },[doctors,speciality,docId])




  return (
    <div className="flex flex-col items-center gap-6 my-10">

      {/* 🏷 Heading Section */}
      <h1 className="text-3xl font-semibold text-gray-900">
        Top Doctors to Book
      </h1>
      <p className="text-gray-600 text-center max-w-md">
        Simply browse through our extensive list of trusted doctors.
      </p>

      {/* 👨‍⚕️ Doctors List */}
      <div className="w-full flex flex-wrap gap-4 pt-5 px-3 sm:px-0 justify-center">
        {relDoc.slice(0,6).map((item, index) => (
          <div
            key={index}
            className="border border-blue-200 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-md hover:-translate-y-2 transition-all duration-300 bg-white w-[150px] sm:w-[180px]"
          >
            {/* Image Section */}
            <div
              onClick={() => {navigate(`/appointment/${item._id}`); scrollTo(0,0)  }}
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
        ))}
      </div>

      {/* 🔘 Button Section */}
      <div className="mt-6">
        <button onClick={()=>{navigate('/doctors') ; scrollTo(0,0)}} className="bg-blue-50 text-gray-600 px-12 py-3 rounded-full mt-10">
          More
        </button>
      </div>
    </div>
  )
}

export default RelatedDoctors
