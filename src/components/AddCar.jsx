import axios from 'axios'
import React, { useState } from 'react'
import NavigationBar from './NavigationBar'

const AddCar = () => {
    const[input, changeInput]=useState({
        registration_number: "",
        brand: "",
        model: "",
        vehicle_type: "",
        fuel_type: "",
        transmission: "",
        seating_capacity: "",
        rent_per_day: "",
        city: "",
        availability_status: ""
        })

    const inputhandler=(event)=>{
        changeInput({
            ...input,[event.target.name]:event.target.value
        })
    }
    const readValue= () =>{
        console.log(input)
        axios.post("https://host-demo-app.onrender.com/api/add-car",input).then(
            (Response) =>{
                console.log(Response.data)
                alert("Car Added Successfully")
            }
        ).catch(
            (Error) =>{
                console.log(Error)
            }
        )
    }

  return (
    <div>
        <NavigationBar/>
        <h1><center>Add Car</center></h1>
        <div className="container">
            <div className="row">
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                    <div className="row g-3">
                         <div className="col col-12 col-sm-6">
    <label className="form-label">Registration Number</label>
    <input
        type="text"
        className="form-control"
        required
        name="registration_number"
        value={input.registration_number}
        onChange={inputhandler}
        placeholder="KL-01-AB-1234"
    />
</div>

<div className="col col-12 col-sm-6">
    <label className="form-label">Brand</label>
    <input
        type="text"
        className="form-control"
        required
        name="brand"
        value={input.brand}
        onChange={inputhandler}
        placeholder="Maruti Suzuki, Hyundai, Tata"
    />
</div>

<div className="col col-12 col-sm-6">
    <label className="form-label">Model</label>
    <input
        type="text"
        className="form-control"
        required
        name="model"
        value={input.model}
        onChange={inputhandler}
        placeholder="Swift, Creta, Nexon"
    />
</div>

<div className="col col-12 col-sm-6">
    <label className="form-label">Vehicle Type</label>
    <select
        className="form-control"
        name="vehicle_type"
        value={input.vehicle_type}
        onChange={inputhandler}
    >
        <option value="">Select</option>
        <option value="Hatchback">Hatchback</option>
        <option value="Sedan">Sedan</option>
        <option value="SUV">SUV</option>
        <option value="MUV">MUV</option>
        <option value="Luxury">Luxury</option>
    </select>
</div>

<div className="col col-12 col-sm-6">
    <label className="form-label">Fuel Type</label>
    <select
        className="form-control"
        name="fuel_type"
        value={input.fuel_type}
        onChange={inputhandler}
    >
        <option value="">Select</option>
        <option value="Petrol">Petrol</option>
        <option value="Diesel">Diesel</option>
        <option value="Electric">Electric</option>
        <option value="Hybrid">Hybrid</option>
        <option value="CNG">CNG</option>
    </select>
</div>

<div className="col col-12 col-sm-6">
    <label className="form-label">Transmission</label>
    <select
        className="form-control"
        name="transmission"
        value={input.transmission}
        onChange={inputhandler}
    >
        <option value="">Select</option>
        <option value="Manual">Manual</option>
        <option value="Automatic">Automatic</option>
    </select>
</div>

<div className="col col-12 col-sm-6">
    <label className="form-label">Seating Capacity</label>
    <input
        type="number"
        className="form-control"
        min="2"
        max="10"
        required
        name="seating_capacity"
        value={input.seating_capacity}
        onChange={inputhandler}
    />
</div>

<div className="col col-12 col-sm-6">
    <label className="form-label">Rent Per Day</label>
    <input
        type="number"
        className="form-control"
        min="1"
        required
        name="rent_per_day"
        value={input.rent_per_day}
        onChange={inputhandler}
    />
</div>

<div className="col col-12 col-sm-6">
    <label className="form-label">City</label>
    <input
        type="text"
        className="form-control"
        required
        name="city"
        value={input.city}
        onChange={inputhandler}
    />
</div>

<div className="col col-12 col-sm-6">
    <label className="form-label">Availability Status</label>
    <select
        className="form-control"
        name="availability_status"
        value={input.availability_status}
        onChange={inputhandler}
    >
        <option value="Available">Available</option>
        <option value="Booked">Booked</option>
        <option value="Maintenance">Maintenance</option>
    </select>
</div>

<div className="col-12 text-center">
    <button className="btn btn-success" onClick={readValue}>
        Submit
    </button>
</div>
</div>
</div>
</div>
</div>
</div>
  )
}

export default AddCar
     