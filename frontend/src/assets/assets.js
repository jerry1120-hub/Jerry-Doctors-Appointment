// Import all your images
import img1 from './download (1).jpeg'
import img2 from "./download (10).jpeg";
import img3 from "./download (2).jpeg";
import img4 from "./download (3).jpeg";
import img5 from "./download (4).jpeg";
import img6 from "./download (5).jpeg";
import img7 from "./download (6).jpeg";
import img8 from "./download (7).jpeg";
import img9 from "./download (8).jpeg";
import img10 from "./download (9).jpeg";
import img11 from "./download.jpeg";
import LOGO from "./LOGO.png";
import profile_pic from "./profile_pic.jpeg"
import dropdown_icon from "./dropdown_icon.jpeg"
import arrow_icon from "./arrow_icon.png"
import header_img from "./header_img.jpg"
import doc from "./doc.jpg"
import dctr from './bg-dctr.jpg'
import nurse from './nurse.jpg'
import General_physician from './General_physician.jpeg'
import Gynecologist from './Gynecologist.jpeg'
import Dermatologist from './Dermatologist.png'
import Pediatrician from './Pediatrician.png'
import Neurologist from './Neurologist.png'
import Gastroenterologist  from './Gastroenterologist.png'
import doc1 from './doc1.jpeg'
import docImg from './doc2.jpeg'
import doc3 from './doc3.jpeg'
import doc4 from './doc4.jpeg'
import doc5 from './doc5.jpeg'
import doc6 from './doc6.jpeg'
import doc7 from './doc7.jpeg'
import doc8 from './doc8.jpeg'
import doc9 from './doc9.jpeg'
import doc10 from './doc10.jpeg'
import doc11 from './doc11.jpeg'
import doc12 from './doc12.jpeg'
import appointment from './appointment.png'
import verified_icon from './verified_icon.png'
import info_icon from './info_icon.png'
import Contact_image from './images.jpeg'
import menu_icon from './menu_icon.png'
import cross_icon from './cross_icon.png'
import default_image from './default_image.png'
import upload_icon from './upload_icon.jpg'







// Export them as a single object
export const assets = {
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
  img7,
  img8,
  img9,
  img10,
  img11,
  LOGO,
  profile_pic,
  dropdown_icon,
  arrow_icon,
  header_img,
  doc,
  dctr,
  doc12,
  nurse,
  General_physician,
  Gynecologist,
  Dermatologist,
  Pediatrician,
  Neurologist,
  Gastroenterologist,
  doc1,
  docImg,
  doc3,
  doc4,
  doc5,
  doc6,
  doc7,
  doc8,
  doc9,
  doc10,
  doc11,
  appointment,
  verified_icon,
  info_icon,
  Contact_image,
  menu_icon,
  cross_icon,
  default_image,
  upload_icon
  

};

export const specialityData = [
    {
        speciality: 'General Physician',
        image: General_physician,
    },
        {
        speciality: 'Gynecologist',
        image: Gynecologist,
    },

        {
        speciality: 'Dermatologist',
        image: Dermatologist,
    },


        {
        speciality: 'Pediatrician',
        image: Pediatrician,
    },
        {
        speciality: 'Neurologist',
        image: Neurologist,
    },

        {
        speciality: 'Gastroenterologist',
        image: Gastroenterologist,
    },
]





export const doctors =[
    {
        _id: 'doc1',
        name: 'Dr. Richard James',
        image: doc10,
        speciality:'General Physician',
        degree: 'MMBS',
        experience: '4 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care.',
        fees:'100',
        address: {
            line1: '17th Cross, Richmond',
            line2: 'circle, Ring Road, London'
        }


    },
    {
         _id: 'doc2',
        name: 'Dr. Emily Larson',
        image: docImg,
        speciality:'Gynecologist',
        degree: 'MMBS',
        experience: '3 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care.',
        fees:'60',
        address: {
            line1: '27th Cross, Richmond',
            line2: 'circle, Ring Road, London'
        }

    },


    {
             _id: 'doc3',
        name: 'Dr. Saran Patel',
        image: doc3,
        speciality:'Dermatologist',
        degree: 'MMBS',
        experience: '1 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care',
        fees:'30',
        address: {
            line1: '37th Cross, Richmond',
            line2: 'circle, Ring Road, London'
        }

    },



    {
         _id: 'doc4',
        name: 'Dr. Christopher Lee',
        image: doc4,
        speciality:'Pediatricians',
        degree: 'MMBS',
        experience: '2 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care',
        fees:'40',
        address: {
            line1: '47th Cross, Richmond',
            line2: 'circle, Ring Road, London'
        }

    },
    {
         _id: 'doc5',
        name: 'Dr. Jennifer Gracia',
        image: doc5,
        speciality:'Neurologist',
        degree: 'MMBS',
        experience: '4 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care',
        fees:'50',
        address: {
            line1: '57th Cross, Richmond',
            line2: 'circle, Ring Road, London'
        }

    },



    {
         _id: 'doc6',
        name: 'Dr. Andrew Williams',
        image: doc6,
        speciality:'Neurologist',
        degree: 'MMBS',
        experience: '4 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care',
        fees:'100',
        address: {
            line1: '67th Cross, Richmond',
            line2: 'circle, Ring Road, London'
        }

    },



    {
         _id: 'doc7',
        name: 'Dr. Christopher Davis',
        image: doc1,
        speciality:'General Physician',
        degree: 'MMBS',
        experience: '4 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care',
        fees:'90',
        address: {
            line1: '17th Cross, Richmond',
            line2: 'circle, Ring Road, London'
        }

    },


       

    

      {
        _id: 'doc9',
        name: 'Dr. jefferson jeff',
        image: doc8,
        speciality:'General Physician',
        degree: 'MMBS',
        experience: '4 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care',
        fees:'50',
        address: {
            line1: '19th Cross, Richmond',
            line2: 'circle, Ring Road, London'
        }


    },

      {
        _id: 'doc10',
        name: 'Dr. Richard Jas',
        image: doc9,
        speciality:'Gastroenterologist',
        degree: 'MMBS',
        experience: '4 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care',
        fees:'80',
        address: {
            line1: '17th Cross, Richmond',
            line2: 'circle, Ring Road, London'
        }


    },

      {
        _id: 'doc11',
        name: 'Dr.Larry broth',
        image: img2,
        speciality:'Neurologist',
        degree: 'MMBS',
        experience: '4 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care',
        fees:'99',
        address: {
            line1: '21th Cross, Richmond',
            line2: 'circle, Ring Road, London'
        }


    },


       {
        _id: 'doc13',
        name: 'Dr.Dessene meshk',
        image: img8,
        speciality:'Neurologist',
        degree: 'MMBS',
        experience: '4 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care',
        fees:'50',
        address: {
            line1: '21th Cross, Richmond',
            line2: 'circle, Ring Road, London'
        }


    },
    {
        _id: 'doc14',
        name: 'Dr.Shaurayrakana merlin',
        image: img5,
        speciality:'Gastroenterologist',
        degree: 'MMBS',
        experience: '4 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care',
        fees:'95',
        address: {
            line1: '26th Cross, Richmond',
            line2: 'circle, Ring Road, London'
        }


    },

    {
        _id: 'doc13',
        name: 'Dr.Jeremiah hottie',
        image: img11,
        speciality:'Dermatologist',
        degree: 'MMBS',
        experience: '4 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care',
        fees:'98',
        address: {
            line1: '57th Cross, Richmond',
            line2: 'circle, Ring Road, London'
        }


    },
      {
        _id: 'doc12',
        name: 'Dr.Jerry Beauty',
        image: doc12,
        speciality:'Neurologist',
        degree: 'MMBS',
        experience: '4 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care',
        fees:'100',
        address: {
            line1: '21th Cross, Richmond',
            line2: 'circle, Ring Road, London'
        }


    },


    {
        _id: 'doc15',
        name: 'Dr.Abhi shekpremmera',
        image: img9,
        speciality:'Gynecologist',
        degree: 'MMBS',
        experience: '4 years',
        about: 'Dr. Davis has a strong commitment to delivering comprehensive medical care',
        fees:'50',
        address: {
            line1: '37th Cross, Richmond',
            line2: 'circle, Ring Road, London'
        }


    },
]
