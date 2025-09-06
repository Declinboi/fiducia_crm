import { useInView } from "react-intersection-observer";

const LazyImage = ({ 
  src, 
  alt, 
  className = "", 
  width = "100%", 
  height = "auto", 
  style = {} 
}) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div ref={ref} className={`relative ${className}`} style={{ width, height, ...style }}>
      {inView ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full h-auto object-cover"
          style={{ width, height }}
        />
      ) : (
        <div 
          className="bg-gray-200 animate-pulse"
          style={{ width: "100%", height: height || "10rem" }}
        />
      )}
    </div>
  );
};

export default LazyImage;
