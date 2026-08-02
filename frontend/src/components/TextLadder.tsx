import { useEffect, useState } from "react";

const heroPharases = [
  "One profile",
  "Easy setup",
  "Share anywhere",
  "Built for creators",
]

export default function TextLadder() {
  const [phrases] = useState(() =>
    heroPharases.map((p, i) => ({ id: i + 1, text: p })),
  );

  const [state, setState] = useState<{
    active: number;
    direction: "up" | "down";
  }>({ active: 1, direction: "up" });

  const updateActiveNumber = () => {
    //when going up: 1.2.3.4 : set go down
    //when going down: 4.3.2.1 : set go up
    setState((prevState) => {
      if (prevState.direction === "up") {
        const newActive = prevState.active + 1;
        return {
          active: newActive,
          direction:
            newActive === phrases.length ? "down" : prevState.direction,
        };
      } else {
        const newActive = prevState.active - 1;
        return {
          active: newActive,
          direction: newActive === 1 ? "up" : prevState.direction,
        };
      }
    });
  };

  useEffect(() => {
    let intervalId = setInterval(() => {
      updateActiveNumber();
    }, 1500);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  // useEffect(() => {
  //   console.log(state);
  // }, [state]);

  const orderedPhrases = phrases.map((phrase) => ({
    ...phrase,
    show: phrase.id <= state.active,
  }));

//   console.log(orderedPhrases);

  return (
    <div className="relative  py-5 flex flex-col gap-1 lg:gap-3">
      {orderedPhrases.map((phrase) => (
        <span
          style={{
            transform: phrase.show
              ? `translateX(${phrase.id * 20}px)`
              : `translateX(0px)`,
          }}
          key={phrase.id}
          className={`block text-xl capitalize bg-transparent w-fit  p-1 font-bold transition-all duration-500 
                  text-purple-300 
                  [text-shadow:0_0_12px_rgba(168,85,247,0.8)] 
                  ${phrase.show ? "opacity-100 scale-100" : "scale-0 opacity-0"}
                `}
        >
          {phrase.text}
        </span>
      ))}
    </div>
  );
}
