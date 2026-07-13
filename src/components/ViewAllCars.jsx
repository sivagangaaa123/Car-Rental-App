import axios from 'axios'
import React, { useEffect, useState } from 'react'
import NavigationBar from './NavigationBar'

const ViewAllCars = () => {
      const [data, changeData] = useState([])
  const fetchData = () => {
      axios
      .get("https://host-demo-app.onrender.com/api/cars")
      .then((response) => {
        changeData(response.data)
      })
      .catch((error) => {
        console.log(error)
      })
  }
  useEffect(() => {
    fetchData()
  }, [])


  return (
    <div>
<div>
    <NavigationBar/>
      <h1><center>View All Cars</center></h1>
      <div className="container">
        <div className="row">
          <div className="col col-12">
            <table className="table table-bordered table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>Registration Number </th>
                  <th>Brand</th>
                  <th>Model</th>
                  <th>Blood Group</th>
                  <th>Vehicle Type</th>
                  <th>Fuel Type</th>
                  <th>Tansmission</th> 
                  <th>Seating capacity</th>
                  <th> Rent Per Day</th>
                  <th> City</th>
                  <th>Availability Status </th>
                </tr>
                  
              </thead>

              <tbody>
                {data.map((value, index) => (
                  <tr key={index}>
                    <td>{value.registration_number}</td>
                    <td>{value.brand}</td>
                    <td>{value.model}</td>
                    <td>{value.vehicle_type}</td>
                    <td>{value.fuel_type}</td>
                    <td>{value.transmission}</td>
                    <td>{value.seating_capacity}</td>
                    <td>{value.rent_per_day}</td>
                    <td>{value.city}</td>
                    <td>{value.available_status}</td>
                    <td>
                      <button className="btn btn-primary">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
  
</div>
    </div>
  )
}

export default ViewAllCars







  

  
    