import {
  soil,
  sky,
  c1,
  c2,
  c3,
  grass,
  chain1,
  chain2,
  chain3,
  board,
  board2,
  minecart,
  gen,
  profile,
  logo,
  wallet,
  share,
  award,
} from "../public/index";

function App() {
  const navData = ["DAPP", "QUESTS", "ABOUT", "LEADBOARD"];

  return (
    <>
      <div className="w-full overflow-hidden">
        <div className="w-[608px]   h-70 absolute right-66  xl:right-100  2xl:right-180 top-0">
          <div className="xl:w-18 xl:h-18 w-13 h-13 absolute right-46 border-white outline-4 outline-[rgb(120,72,52)] top-5 z-20 rounded-full overflow-hidden border-1 ">
            <img className="w-full" src={logo} alt="" />
          </div>
          <nav className="absolute z-10  top-10 xl:left-25 left-40 w-[500px]  h-[40px] xl:w-[620px] xl:h-[50px] rounded-md p-2 xl:p-4 text-white font-bold bg-[rgb(120,72,52)]  flex justify-between">
            {navData.map((el) => {
              return <div>{el}</div>;
            })}
          </nav>
          <div className="w-[163px] h-[85px] absolute right-58 top-30">
            <img className="w-full" src={c3} alt="" />
          </div>
          <div className="w-[46px] h-[148px] absolute right-33 ">
            <img className="w-full" src={chain1} alt="" />
          </div>
          <div className="w-[46px] h-[5px] absolute top-19 right-33 ">
            <img className="w-full" src={chain2} alt="" />
          </div>
          <div className="w-[46px] h-[148px] absolute top-0 right-56 ">
            <img className="w-full" src={chain3} alt="" />
          </div>
          <div className="w-[168px] h-[137px] absolute top-24 right-32 ">
            <img className="w-full" src={board} alt="" />
          </div>
        </div>
        <div
          className="w-full  min-h-90 bg-cover bg-no-repeat "
          style={{ backgroundImage: `url(${sky})` }}
        >
          <div className="w-[9%]">
            <img className="w-full" src={c1} alt="" />
          </div>
          <div className="w-[10%] absolute top-9 right-12">
            <img className="w-full" src={c2} alt="" />
          </div>
          <div className="w-full absolute top-80 2xl:top-70 ">
            <img className="w-full" src={grass} alt="" />
          </div>
          <div className="w-[220px] h-[202px] absolute top-45  2xl:top-40">
            <img className="w-full" src={gen} alt="" />
          </div>

          <div className="w-[148px] h-[187px] absolute 2xl:right-20 right-12  top-45 2xl:top-40">
            <img className="w-full" src={board2} alt="" />
          </div>
          <div className="w-[135px] h-[109px] absolute 2xl:right-8 right-0 top-60 xl:top-62 2xl:top-57">
            <img className="w-full" src={minecart} alt="" />
          </div>
        </div>

        <div
          className="w-full h-[679px] bg-contain    flex justify-center "
          style={{ backgroundImage: `url(${soil})` }}
        >
          <div className="w-[445px] h-[593px]  absolute bottom-40 flex flex-col items-center gap-3">
            <div className="w-40 h-40 ">
              <img className="w-full" src={award} alt="" />
            </div>
            <div className="w-30 h-30 border-2 border-white outline-4 rounded-md   ">
              <img className="w-full" src={profile} alt="" />
            </div>
            <div className="w-full  flex  text-white">
              <div className="w-[67px] h-[69px] ">
                {" "}
                <img className="w-full" src={wallet} alt="" />
              </div>
              <div>
                <div className="text-[18px] font-semibold ">
                  oxcoffee254729296.....20f9d54979
                </div>
                <p style={{ color: "rgb(255, 211, 191)" }}>Balance : 0 MOLE</p>
              </div>
            </div>

            <div className="w-full flex items-center   gap-3">
              <h1
                className="text-3xl font-bold "
                style={{ color: "rgb(175,71,33)" }}
              >
                XP
              </h1>
              <div className="w-[370px] h-[22px] rounded-2xl bg-[rgb(206,156,51)]"></div>
            </div>

            <div className="w-full ">
              <div className="text-xl mb-2 bg-gradient-to-b from-white to-amber-400 bg-clip-text text-transparent">
                LEADBOARD RANK :
              </div>
              <div className="bg-[rgb(37,4,30)] border-[rgb(180,124,27)] border-8  w-full rounded-3xl flex items-center justify-evenly py-3 ">
                <div>
                  <h2
                    className="text-md"
                    style={{ color: "rgb(255, 211, 191)" }}
                  >
                    CURRENT RANK{" "}
                  </h2>
                  <p
                    className="text-2xl font-bold rounded-sm bg-gradient-to-b from-white to-amber-400"
                    style={{ color: "rgb(157,55,22)" }}
                  >
                    #3652
                  </p>
                </div>
                <div>
                  <h2
                    className="text-md"
                    style={{ color: "rgb(255, 211, 191)" }}
                  >
                    ALL TIME BEST
                  </h2>
                  <p
                    className="text-2xl font-bold rounded-sm bg-gradient-to-b from-white to-amber-400"
                    style={{ color: "rgb(157,55,22)" }}
                  >
                    #4888
                  </p>
                </div>
              </div>
            </div>

            <div className="w-full flex gap-2">
              <div className="border-3  border-white w-10 h-11 rounded-md bg-[rgb(175,71,33)]">
                {" "}
                <img className="w-full" src={share} alt="" />
              </div>
              <div className="border-3  border-white w-[370px] h-11 rounded-md bg-[rgb(175,71,33)] text-white text-xl font-bold flex justify-center items-center">
                {" "}
                SWITCH PROFILE
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
