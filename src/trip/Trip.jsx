import React from 'react'
import './Trip.css'
import trip1 from '../assets/8.jpg'
import trip2 from '../assets/9.jpg'
    import trip3 from '../assets/10.jpg'
const Trip = () => {
  return (
    <div>
      <div className='trip'>
        <h1>Recent Trips</h1> 
        <p>You Can discover unique destination using Google Maps</p>
        </div>
        <div className='trip2'>
        <div className='trip1'>
            <img src={trip1} alt="" />
            <h3>Trip in Indonesia</h3>
            <p>Indonesia is a beautiful country made up of thousands of islands. It is known for its beaches, volcanoes, and rich culture. The capital city is Jakarta. People in Indonesia speak Bahasa Indonesia and follow different religions peacefully. Bali is one of the most famous tourist places in the world, known for its natural beauty and temples.
            </p>
        </div>
         <div className='trip1'>
            <img src={trip2} alt="" />
            <h3>Trip in Malasiya</h3>
            <p>Malaysia is a beautiful country in Southeast Asia. The capital city of Malaysia is Kuala Lumpur. It is known for its tall buildings, green forests, and clean cities. People in Malaysia are friendly and come from different cultures like Malay, Chinese, and Indian. The country is famous for its food, festivals, and tourist places like the Petronas Towers and Langkawi Island. Malaysia is a peaceful and modern nation.
            </p>
        </div>
         <div className='trip1'>
            <img src={trip3} alt="" />
            <h3>Trip in France</h3>
            <p>France is a beautiful country in Europe. The capital city of France is Paris, which is known as the "City of Light." The Eiffel Tower is one of the most famous monuments in the world. France is famous for its art, fashion, food, and culture. Many tourists visit France every year to see its museums, castles, and beautiful countryside. French people are known for their polite manners and love for food and coffee. France is a peaceful and developed nation.
            </p>
        </div>
</div>
    </div>
  )
}

export default Trip
