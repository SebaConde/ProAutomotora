/* eslint-disable @typescript-eslint/no-explicit-any */

const VehiclesList = ({ data, title, limit }: { data: any; title?: string, limit?: number }) => {

  const limitedData = limit? data.slice(0,limit) : data;
  return (
    <div className="my-10">
      <h2 className="font-bold mb-4">{title}</h2>
      {data.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {limitedData.map((vehicle: any) => (
            <div key={vehicle.model}>{vehicle.model} </div>
          ))}
        </div>
      ) : (
        <div>
          {" "}
          <p> No hay vehiculos </p>
        </div>
      )}
    </div>
  );
};

export default VehiclesList;
