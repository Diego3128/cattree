import { basicSocials } from "../data/basic-socials";

const socials = [
  ...basicSocials,
  { name: "onlyfans", url: "", enabled: false },
];

const positions = [
  {
    top: "5%",
    left: "5%",
    delay: "0s",
    duration: "7s",
  },
  {
    top: "45%",
    left: "10%",
    delay: "1s",
    duration: "8s",
  },
  {
    top: "15%",
    left: "10%",
    delay: "2s",
    duration: "6s",
  }
];

export default function FloatingSocialCloud() {
  return (
    <div className="relative w-full h-full">
      {socials.map((link, index) => {
        let position = positions[(index % (positions.length))];
        position = {...position, left: `${(index + 1) * 9}%`}

        return (
          <div
            key={link.name}
            className={`absolute z-50 p-2 pointer-events-auto size-10 ${index % 2 === 0 ? 'md:size-10' : 'md:size-12'} rounded-full
              bg-white/10 backdrop-blur-md border border-white/20
              shadow-[0_0_35px_rgba(168,85,247,.25)]
              flex items-center justify-center
              transition-all duration-300
              hover:scale-110 hover:shadow-[0_0_45px_rgba(168,85,247,.6)]`}
            style={{
              ...position,
              animation: `float ${position.duration} ease-in-out infinite`,
              animationDelay: position.delay,
            }}
          >
            <img
              draggable={false}
              src={`/assets/social/icon_${link.name}.svg`}
              alt={link.name}
              className="object-contain select-none"
            />
          </div>
        );
      })}
    </div>
  );
}
