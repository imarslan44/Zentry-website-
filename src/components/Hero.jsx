import React, { useRef, useState } from 'react'
import { TiLocationArrow } from 'react-icons/ti';

const Hero = () => {
    const [currentIndex, setCurrentIndex] = useState(1);
    const [hasClicked, setHasClicked] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [loadedVideos, setLoadedVideos] = useState(0) 
    const totalVideos = 4;
    const nextVideoRef = useRef(null)

   

    const handleVdLoad = ()=>{
        serLoadedvideos((prev)=> prev+1)
    }


const upcomingVideoIndex = (currentIndex % totalVideos) + 1;

     const handleMiniVdClick = ()=>{ 
        setHasClicked(true);
        setCurrentIndex(upcomingVideoIndex);
    }


const getVideoSrc = (index)=> `videos/hero-${index}.mp4`


  return (
    <div className='relative h-dvh w-dvw overflow-x-hidden'>
        <div id="video-frame" className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue">
            <div>
                <div className='mask-clip-path absolute-center absolute z-50 size-64  cursor-pointer overflow-hidden rounded-lg'>
                    <div onClick={handleMiniVdClick}
                    className='origin-center scale-50 opacity-0 transition-all duration-500  ease-in hover:scale-100 hover:opacity-100'>
                        <video
                         src={getVideoSrc(upcomingVideoIndex)} 
                         ref={nextVideoRef}
                         loop
                         muted
                         id="current-index"
                         className='size-64 origin-center scale-150 object-cover object-center'
                         onLoadedData={handleVdLoad}
                         ></video>
                    </div>
                </div>
               <div>
                <video 
                ref={nextVideoRef}
                src={getVideoSrc(currentIndex)} 
                loop
                muted
                id="current-video"
                className='absolute-center invisible absolute z-20 size-64 object-cover object-center '
                />

                <video 
                src={getVideoSrc(currentIndex === totalVideos -1   ? 1 : currentIndex)}
                
                loog
                muted
                className="absolute left-0 top-0 size-full object-cover object-center"
                
                />
            </div>
                
            </div>

        <h1 className="special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75">
            G<b>a</b>ming
        </h1>

        <div className="absolute left-0 top-0 z-40 size-full">
            <div className="mt-24 px-5 sm:px-10">
                <h1 className="special-font hero-heading text-blue-100">redefi<b>n</b>e</h1>
                <p className="mb-5 max-w-64 font-robert-regular"
                >Enter the Metagame Layer <br/> Unleash the play Economy</p>
                 <Button id="watch trailer" title="Watch Trailer" leftIcon={<TiLocationArrow/>}/>
            </div>
        </div>

        </div>
    </div>
  )
}

export default Hero