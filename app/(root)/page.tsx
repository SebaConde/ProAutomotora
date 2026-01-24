import VehiclesList from "@/components/shared/vehicles/vehicles-list";
import sampleData from "@/db/sample-data";


const HomePage = () => {
  return ( 
     <div>
      Automotora
      <VehiclesList data={sampleData.vehicles} title="Nuevos ingresos" limit={4}/>
     </div>
   );
}
 
export default HomePage;