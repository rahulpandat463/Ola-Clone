import { useRef } from "react";

const BookRide = () => {
  const pickupRef = useRef();
  const dropoffRef = useRef();

  const location = (event) =>{
    event.preventDefault();
    const pickUp = pickupRef.current.value;
    const dropUp = dropoffRef.current.value;
    // addContext(todoName1,todoDate1);
    alert(`Pickup: ${pickUp}, Dropoff: ${dropUp}`);
    pickupRef.current.value = '';
    dropoffRef.current.value = '';
}

  return (
    <div className="w-full h-screen justify-center flex flex-col items-center bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">Book a Ride</h1>
      <form className="bg-white p-6 rounded shadow-md w-96" onSubmit={location}>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="pickup">
            Pickup Location
          </label>
          <input
            type="text"
            id="pickup"
            ref={pickupRef}
            placeholder="Enter pickup location"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="dropoff">
            Dropoff Location
          </label>
          <input
            type="text"
            id="dropoff"
            ref={dropoffRef}
            placeholder="Enter dropoff location"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
        >
          Book Ride
        </button>
      </form>
    </div>
  );
}

export default BookRide;