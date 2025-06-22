import { Skeleton } from "@mui/material"
import "../alojamientos/AlojamientoCard.css";

const AlojamientoSkeleton = () => {
  return (
    <div className="alojamiento-card">
      <div className="alojamiento-img-container">
        <Skeleton
          animation="pulse"
          variant="rectangular"
          width="100%"
          height="100%"
          sx={{
            borderRadius: "12px",
          }}
        />
      </div>
      <div className="alojamiento-content">
        <Skeleton
          animation="pulse"
          variant="text"
          width="80%"
          height={24}
          sx={{
            marginBottom: "4px",
            borderRadius: "4px",
          }}
        />
        <Skeleton
          animation="pulse"
          variant="text"
          width="60%"
          height={20}
          sx={{
            borderRadius: "4px",
          }}
        />
      </div>
    </div>
  )
}

export default AlojamientoSkeleton