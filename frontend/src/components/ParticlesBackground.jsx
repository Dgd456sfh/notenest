import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

function ParticlesBackground() {

  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };


  return (

    <Particles

      id="tsparticles"

      init={particlesInit}

      options={{

        background:{
          color:{
            value:"transparent"
          }
        },


        particles:{

          number:{
            value:45
          },


          color:{
            value:"#ffffff"
          },


          opacity:{
            value:0.5
          },


          size:{
            value:{
              min:2,
              max:6
            }
          },


          move:{

            enable:true,

            speed:1,

            direction:"none",

            outModes:{
              default:"out"
            }

          },


          links:{

            enable:true,

            distance:120,

            color:"#ffffff",

            opacity:0.2

          }

        }

      }}

    />

  );

}


export default ParticlesBackground;