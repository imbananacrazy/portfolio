import MarieHeader from "../components/marie-header";

export default function Page() {
  return (
    <div className="w-screen h-screen flex items-center justify-center text-white">
      <img src="background.gif" className="w-full h-full fixed object-cover" />
      <div
        className="lg:w-[55%] sm:w-full overflow-y-scroll h-full bg-linear-to-br sm:gap-35 sm:flex sm:flex-col lg:gap-0 from-[#0d0c1d]/90 to-[#161b33]/30 z-1 
      shadow-[0px_0px_6px_4px_rgba(0,0,0,0.5)] scrollbar-none backdrop-blur-lg"
      >
        <MarieHeader />
        <main className="w-full h-full flex flex-row p-7 gap-7">
          <div className="h-full w-[65%] flex flex-col gap-4">
            <div className="w-full flex flex-col">
              <h1 className="text-2xl font-medium mb-1">What is it?</h1>
              <p className="text-sm mb-3">
                M.A.R.I.E. is a web and mobile application that allows me to
                create alarms, events, pinboards (project task management), and
                notes, and have all that information accessible on either
                platform.
              </p>
              <p className="text-sm mb-3">
                Additionally, it has a built-in music player. I upload music
                files and cover art, create playlists, and listen to my music
                entirely offline.
              </p>
              <p className="text-sm mb-3">
                M.A.R.I.E. is bundled with an offline speech-to-text model,
                which enables me to control every feature of the application via
                voice commands. An example would be: "Create me a new pinboard
                for Project 2."
              </p>
              <p className="text-sm">
                My goal is to create an "everything app" that can be used even
                when I don't have access to the internet.
              </p>
            </div>
            <div className="w-full flex flex-col">
              <h1 className="text-2xl font-medium mb-1">How was it built?</h1>
              <p className="text-sm mb-3">
                M.A.R.I.E. uses Python for the speech-to-text model (vosk) and
                voice handling, Next.js for the web version and backend, and
                Expo for the mobile application.
              </p>
              <p className="text-sm">
                I also have an additional computer at home with Linux installed
                (Ubuntu) to host a PostgreSQL Docker container for database
                storage, and Azurite for blob storage (Azure Storage Explorer).
              </p>
            </div>
          </div>
          <div className="h-full w-[35%] flex flex-col gap-2 overflow-y-auto">
            <div className="w-full h-40 border-3 shrink-0"></div>
            <div className="w-full h-40 border-3 shrink-0"></div>
            <div className="w-full h-40 border-3 shrink-0"></div>
            <div className="w-full h-40 border-3 shrink-0"></div>
            <div className="w-full h-40 border-3 shrink-0"></div>
            <div className="w-full h-40 border-3 shrink-0"></div>
            <div className="w-full h-40 border-3 shrink-0"></div>
            <div className="w-full h-40 border-3 shrink-0"></div>
          </div>
        </main>
      </div>
    </div>
  );
}
