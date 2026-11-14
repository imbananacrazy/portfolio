export default function CapstoneBox() {
  return (
    <div className="w-full flex flex-col text-white">
      <div className="w-full min-h-10 bg-linear-to-r from-[#474973]/30 to-[#0d0c1d]/70 flex items-center p-2 rounded-t-sm">
        <h1>Project 3</h1>
      </div>
      <div className="w-full bg-linear-to-br from-[#161b33]/30 to-[#0d0c1d]/70 p-2 rounded-b-sm">
        <div className="flex flex-col gap-1">
          <h1 className="text-lg font-bold">Capstone Project</h1>
          <p className="text-sm">
            A web app designed to automatically generate quotes for the
            landscaping company, <b>Best Bet Lawn & Snow</b>. It allows users to
            draw within a Google Maps box the area they wish to have work done
            on, and it calculates the price bracket.
          </p>
        </div>
      </div>
    </div>
  );
}
