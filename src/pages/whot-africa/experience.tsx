import { FaCheckCircle, FaStar } from "react-icons/fa";
import { IoGameController } from "react-icons/io5";
import { BsShieldFillPlus } from "react-icons/bs";
import { HiUsers } from "react-icons/hi2";

export default function Experience() {
    return (
        <>
            <div className="pt-10 px-4 grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)_240px] xl:grid-cols-[340px_minmax(0,1fr)_300px] items-center gap-x-10 gap-y-6 w-full bg-[url('/assets/react/landing-1.png')] bg-cover ">
                <div className="relative hidden lg:block self-end w-[240px] xl:w-[340px]">
                    <img
                        src="assets/react/phone.svg"
                        className="block w-[135px] xl:w-[190px] relative z-20"
                    />
                    <div className="absolute left-[105px] xl:left-[150px] bottom-0">
                        <img
                            src="assets/react/card.svg"
                            className="block w-[135px] xl:w-[190px]"
                        />
                    </div>
                </div>
                <div className="w-full min-w-0 pb-8">
                    <div className="text-start text-2xl text-white font-bold">
                        <h1>Immerse Yourself in a</h1>
                        <h1>
                            {" "}
                            <span className="text-[#FFB800]">
                                Modern Gaming
                            </span>{" "}
                            Experience
                        </h1>
                    </div>
                    <p className="text-xs text-start">
                        Over 200 entertaining titles, a digitized Whot card
                        game, and a global community
                        — all in the palm of your hand.
                    </p>
                    <div className="mt-6 sm:mt-10 grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 min-[1700px]:grid-cols-4 text-white font-bold gap-5 items-center">
                        <div className="flex items-center w-full gap-2">
                            <div className="shrink-0 p-2 bg-[#550237] rounded-lg border border-[#FFB800]">
                                <IoGameController size={32} color="#FFB800" />
                            </div>
                            <p className="text-xs">Offline & Online Modes</p>
                        </div>
                        <div className="flex items-center w-full gap-2">
                            <div className="shrink-0 p-2 bg-[#550237] rounded-lg border border-[#FFB800]">
                                <BsShieldFillPlus size={32} color="#FFB800" />
                            </div>
                            <p className="text-xs">User Friendly Controls</p>
                        </div>
                        <div className="flex items-center w-full gap-2">
                            <div className="shrink-0 p-2 bg-[#550237] rounded-lg border border-[#FFB800]">
                                <FaStar size={32} color="#FFB800" />
                            </div>
                            <p className="text-xs">Classic Digital Fusion</p>
                        </div>
                        <div className="flex items-center w-full gap-2">
                            <div className="shrink-0 p-2 bg-[#550237] rounded-lg border border-[#FFB800]">
                                <HiUsers size={32} color="#FFB800" />
                            </div>
                            <p className="text-xs">Connect With Friends</p>
                        </div>
                    </div>
                </div>

                <div className="w-full hidden lg:block pb-8 self-center">
                    <div className="flex flex-col gap-4 bg-[#25021D] px-4 py-5 rounded-lg">
                        <h1 className="text-lg font-bold">
                            Why play{" "}
                            <span className="text-[#FFB800]">Whot Africa?</span>
                        </h1>

                        <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                                <FaCheckCircle className="shrink-0" size={24} color="#FFB800" /> Real
                                Cash Prize
                            </div>
                            <div className="flex items-center gap-2">
                                <FaCheckCircle className="shrink-0" size={24} color="#FFB800" />
                                Play Anytime, Anywhere
                            </div>
                            <div className="flex items-center gap-2">
                                <FaCheckCircle className="shrink-0" size={24} color="#FFB800" />
                                Smooth Experience
                            </div>
                            <div className="flex items-center gap-2">
                                <FaCheckCircle className="shrink-0" size={24} color="#FFB800" />{" "}
                                Compete with players Across Nigeria
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

