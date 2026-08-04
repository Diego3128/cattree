import FloatingSocialCloud from "../components/FloatingSocialCloud";
import Footer from "../components/Footer";
import HandleCheckForm from "../components/HandleCheckForm";
import TextLadder from "../components/TextLadder";
import UserProfileCard from "../components/UserProfileCard";
import type { SocialLink, User } from "../interfaces";
import AppNavBar from "../layouts/components/AppNavBar";

const genericLinks: SocialLink[] = [
  {
    id: 1,
    name: "facebook",
    url: "facebook.com",
    enabled: true,
  },
  {
    id: 2,
    name: "instagram",
    url: "instagram.com",
    enabled: true,
  },
  {
    id: 3,
    name: "github",
    url: "github.com",
    enabled: true,
  },
  {
    id: 4,
    name: "onlyfans",
    url: "https://youtu.be/dQw4w9WgXcQ",
    enabled: true,
  },
];

const genericUser: User = {
  id: "",
  name: "Sr Floppa",
  email: "srfloppa@gmail.com",
  handle: "srfloppa",
  description:
    "Hello im sr floppa. Check out all my amazing content. Im sure youll find very juicy things 😮😈",
  image: "assets/home/user-profile.jpg",
  links: JSON.stringify(genericLinks),
};

export default function HomeView() {
  return (
    <>
      <AppNavBar />

      {/* all content should be inside the main tag and the overflow should be controlled with y scroll */}

      <main className="">
        <div className="relative pt-10  h-screen max-h-screen ">
          {/* background video */}
          <video
            autoPlay={true}
            loop={true}
            muted={true}
            className="absolute w-full h-full left-0 top-0 object-cover z-0 "
            src="/assets/home/hero-video-3.mp4"
          ></video>

          {/* bottom shadow */}
          <div className="absolute left-0 -bottom-2 w-full h-2 bg-purple-500/90 shadow-[0_0_20px_8px_rgba(168,85,247,0.8)] "></div>

          <div className="relative  z-20 max-h-full overflow-y-auto hide-scroll">
            <div className="max-w-7xl mx-auto lg:flex ">
              <div className="lg:w-1/2 max-w-2xl mx-auto pt-15 px-4 ">
                <h1 className="text-white bg-purple-500/70 p-3 text-2xl font-bold rounded-lg -rotate-1 backdrop-blur-md capitalize mb-5">
                  All your socials in a single place
                </h1>
                <p className="max-w-96 text-xl text-balance font-thin text-white  ">
                  Join the community and manage all your social media profiles
                  in one place.
                </p>

                <TextLadder />
                <div className="max-w-xl mx-auto lg:mt-10">
                  <HandleCheckForm />
                </div>
              </div>

              <div className="relative pb-10 mx-auto max-w-112.5 lg:w-2/3 lg:py-15  group-hover:scale-[1.01] transition-all duration-500 px-4">
                <div className="py-6 px-3 bg-gray-50/5 backdrop-blur-xs rounded-md">
                  <UserProfileCard
                    updateUserLinks={false}
                    user={genericUser}
                    enableDnD={true}
                  />
                </div>
              </div>
            </div>

            {/* Floating icons container */}
            <div className="relative bottom-0 lg:bottom-15  lg:left-0 w-full z-50 h-48 lg:h-30  pointer-events-none">
              <FloatingSocialCloud />
            </div>
          </div>
        </div>

        <Footer />
      </main>
    </>
  );
}
