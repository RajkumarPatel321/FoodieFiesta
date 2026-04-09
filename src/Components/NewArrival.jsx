import Title from './Title';
import  { useState, useEffect, useContext } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import Item from './Item';
import { AppContext } from '../context/AppContext';

const NewArrival = () => {

  const { products , currency} = useContext(AppContext);

  const [newArrivals, setNewArrivals] = useState([]);

  useEffect(() => {
    const data = products.slice(0, 10);
    setNewArrivals(data);
  }, [products]);

  return (
    <section className='max-padd-container py-22 mx:py-28 bg-white'>
      <Title title1={"New"} title2={"Arrivals"} titleStyles={'pb-10'} />

      <Swiper
        spaceBetween={30}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        breakpoints={{
          500: { slidesPerView: 2 },
          700: { slidesPerView: 3 },
          1022: { slidesPerView: 4 },
          1350: { slidesPerView: 5 },
        }}
        modules={[Autoplay]}
        className="min-h-[399px]"
      >
        {
          newArrivals.map((product) => (
            <SwiperSlide key={product._id}>
              <div className='flex gap-5'>

                <Item product={product} />
              </div>
            </SwiperSlide>
          ))
        }
      </Swiper>
    </section>
  );
}

export default NewArrival;