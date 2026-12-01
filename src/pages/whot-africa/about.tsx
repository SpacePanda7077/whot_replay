import { FaFacebookSquare, FaLinkedin } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { RiInstagramFill } from "react-icons/ri";
import { useNavigate } from "react-router";

export default function About() {
    const navigate = useNavigate();

    const redirectTo = (link: string) => {
        window.location.href = link;
    };
    return (
        <>
            <div className=" flex flex-col text-center gap-7 items-center justify-center w-full  ">
                <div className="border border-[#FFB800]/20 w-full flex flex-col xl:flex-row text-start gap-7 py-6 px-4 sm:px-10 rounded-lg bg-[url('/assets/footer.png')] bg-cover">
                    <div className="w-full min-w-0 flex items-center justify-center xl:justify-start gap-5">
                        <div className="hidden lg:block shrink-0">
                            <img
                                src="assets/react/logo.png"
                                alt="logo"
                                className="w-[64px]"
                            />
                        </div>
                        <div>
                            <h1 className="text-white text-2xl sm:text-3xl font-bold text-center lg:text-start">
                                About Whot Africa
                            </h1>
                            <p className="text-xs text-center lg:text-start max-w-2xl">
                                WHOT is a premier interactive entertainment
                                platform for the mobile world. Our diverse
                                collection of
                                engaging games, including the digitized
                                Whot card game, connects people globally. With a
                                portfolio of over
                                200 entertaining titles, we bring joy to
                                players worldwide — creating memorable gaming
                                experiences that
                                transcend borders.
                            </p>
                        </div>
                    </div>
                    <div className="w-full xl:w-auto xl:max-w-lg xl:shrink-0 flex flex-col justify-center gap-4">
                        <div className="flex flex-wrap justify-center gap-x-4 gap-y-3 text-white text-sm sm:text-base">
                            <div
                                onClick={() =>
                                    redirectTo(
                                        "https://www.facebook.com/whotafrica1/",
                                    )
                                }
                                className="flex cursor-pointer gap-2 items-center hover:text-[#ffb800]"
                            >
                                <FaFacebookSquare size={28} /> Facebook
                            </div>
                            <div
                                onClick={() =>
                                    redirectTo(
                                        "https://www.instagram.com/whotafrica/",
                                    )
                                }
                                className="flex cursor-pointer gap-2 items-center hover:text-[#ffb800]"
                            >
                                <RiInstagramFill size={28} /> Instagram
                            </div>
                            <div
                                onClick={() =>
                                    redirectTo(
                                        "https://ng.linkedin.com/company/whotafrica-digital",
                                    )
                                }
                                className="flex cursor-pointer gap-2 items-center hover:text-[#ffb800]"
                            >
                                <FaLinkedin size={28} /> LinkedIn
                            </div>
                            <div
                                onClick={() =>
                                    redirectTo("https://x.com/WhotAfrica")
                                }
                                className="flex cursor-pointer gap-2 items-center hover:text-[#ffb800]"
                            >
                                <FaSquareXTwitter size={28} /> Twitter
                            </div>
                        </div>
                        <p className="text-white text-center lg:text-start text-xs">
                            © 2027 WHOT Africa. All Rights Reserved. WHOT Africa
                            and the WHOT Africa logo are trademarks of WHOT
                            Studios.
                            <br className="hidden sm:block" /> Any unauthorized use, reproduction, or
                            distribution is strictly prohibited.{" "}
                            <span
                                onClick={() => navigate("/terms")}
                                className="text-[#3B82F6] cursor-pointer"
                            >
                                Terms of Service
                            </span>{" "}
                            |{" "}
                            <span
                                onClick={() => navigate("/privacy-policy")}
                                className="text-[#3B82F6] cursor-pointer"
                            >
                                Privacy Policy
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
