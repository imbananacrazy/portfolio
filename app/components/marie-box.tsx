export default function MarieBox() {
  return (
    <div className="w-full flex flex-col text-white">
      <div className="w-full min-h-10 bg-linear-to-r from-[#474973]/30 to-[#0d0c1d]/70 flex items-center p-2 rounded-t-sm">
        <h1>Project 2</h1>
      </div>
      <div className="w-full bg-linear-to-br from-[#161b33]/30 to-[#0d0c1d]/70 p-2 rounded-b-sm">
        <div className="flex flex-col gap-1">
          <h1 className="text-lg font-bold">M.A.R.I.E.</h1>
          <p className="text-sm">
            An Interactive Voice Assistant and Web/Mobile App powered by
            Next.js, Python, and Expo. Create alarms, manage events, play music
            all, manage project tasks, and take notes all in one place, using
            optional voice controls.
          </p>
        </div>
      </div>
    </div>
  );
}
