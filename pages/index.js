import Aos from "aos";
import Head from "next/head";
import { useEffect, useState } from "react";
import CountUp from "react-countup";
import Tilt from "react-parallax-tilt";
import VisibilitySensor from "react-visibility-sensor";
import Card from "../components/homepage/Card";
import SocialFollow from "../components/homepage/SocialFollow";
import JoinCommunitySection from "../components/JoinCommunity";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    Aos.init({ duration: 2000 });
    setMounted(true);
  }, []);
  if (!mounted) return null;

  return (
    <div>
      <Head>
        <title>
          Team Green Campus Chapters | Team Green Organization India
        </title>
        <meta name="TGCC'24" content="Team Green Campus Chapters enrollment is back!" />
        <link
          rel="icon"
          href="./TG_Logo_White.png"
        />

        <meta property="og:url" content="https://tgcc.teamgreen.org.in" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Team Green Campus Chapters" />
        <meta property="og:description" content="TGCC'24 is here! | Team Green Orgainization - Caring for mother Earth" />
        <meta property="og:image" content="./TG_Logo_White.png" />


        <meta name="twitter:card" content="summary_large_image" />
        <meta property="twitter:domain" content="tgcc.teamgreen.org.in" />
        <meta property="twitter:url" content="https://tgcc.teamgreen.org.in" />
        <meta name="twitter:title" content="Team Green Campus Chapters" />
        <meta name="twitter:description" content="TGCC'24 is here!" />
        <meta name="twitter:image" content="./TG_Logo_White.png" />


      </Head>
      
      <div className="hidden lg:block 3xl:hidden">
        <div className="absolute bottom-[60rem] right-0">
          <img
            src="./assets/light-bg.png"
            alt="bg"
          />
        </div>
      
      </div>
      <SocialFollow />
      
      <div className="container transition-colors mx-auto md:mt-12 mb-0 md:mb-12 p-8 sm:px-10 md:px-12 lg:px-40 2xl:px-50">
        <div className="first-section mb-10 flex flex-col md:flex-row">
          <div className="basis-1/2 relative">
            <div className="text-black text-6xl font-[Montserrat Alternates] font-semibold 2.25rem 3rem mb-10">
              <span className="text-primary_green-0 font-bold">TGCC </span>
              <span className="text-[#2B4257]"> 2025</span>
              <div className="mt-2 text-[#2B4257]">is here!</div>
            </div>

            <div className="font-serif font-medium text-2xl 1.5rem 2rem text-gray-800 ">
             Join us and ignite change for a sustainable future!
              <br />
              <span className="text-primary_green-0">#Eco-conscious &nbsp;</span>
              program by Team Green Organization.
              <br />
              <b className="text-[#2B4257]"> 31st May - 21st June 2025 </b>
            </div>

            <br></br>
            <div className="flex items-center mt-2 mb-10 md:mb-52 lg:mb-56">
              <a className="" href="https://forms.gle/p7pSN3YHPRDAgfom9">
                <button
                  id="CTA-button"
                  data-aos="fade-down"
                  className=" bg-gradient-to-b from-primary_green-0 to-blue-600 text-md text-white font-semibold px-4 py-4 rounded-2xl md:text-2xl md:py-2 hover:bg-gradient-to-t hover:from-primary_green-0 hover:to-blue-600"
                >
                  Register Here
                </button>
              </a>
              <a data-aos="fade-down" href="#about-tgcc">
                <div className="font-serif font-medium text-md text-primary_green-0 ml-9 md:text-2xl">
                  Learn More
                </div>
              </a>
            </div>
          </div>

          <div data-aos="fade-down" className="hero__image hidden lg:block">
            <Tilt
              className="Tilt"
              options={{ max: 25 }}
              style={{ height: 600, width: 600 }}
            >
              <div className="img__container">
                  <img
                    src={"./hero-image.png"}
                    alt="hero-image"
                  /> :
              </div>
            </Tilt>
          </div>
        </div>

{/* about us */}
<div className="flex flex-col lg:flex-row justify-between items-center mb-24 gap-10 lg:gap-16">
  {/* ✅ TEXT SECTION */}
  <div className="w-full lg:w-6/12">
    <img
      className="mt-4 mb-8 md:mb-9 md:mt-0"
      src="./tgo-logo.png"
      alt="logo"
    />
    <div className="text-black font-semibold text-4xl mb-5 font-['Montserrat_Alternates']">
      <span className="text-[#2B4257]"> About</span>{" "}
      <span className="text-primary_green-0">Team Green </span>
      <span className="text-[#2B4257]">Organization</span>
    </div>
    <p className="text-xl text-primary_grey">
      Team Green is an environmental NGO, that radiates dedication to environmental preservation and sustainable living 
      with its core philosophy of “for the society, by the society”. Team Green has passionately championed awareness, 
      promoted eco-friendly practices, and catalyzed initiatives that honor our planet.
      In 2021, the seeds of compassion sprouted into the &quot;Helping in Need by Team Green&quot; sub-unit, exemplifying that 
      environmental responsibility extends beyond nature itself to include aiding those in need.
      Born in 2023, the Team Green Campus Chapter (TGCC) carries the organization&apos;s legacy forward, 
      uniting young minds to champion sustainability and environmental stewardship.
    </p>
  </div>

  {/* ✅ IMAGE ON RIGHT (WITH BORDER FRAME) */}
  <div
    className="w-full lg:w-5/12 border-4 border-black rounded-xl drop-shadow-xl p-4"
    data-aos="flip-left"
    data-aos-duration="700"
  >
    <img
      src="./group-photo.jpg"
      alt="TGCC Noida Group Photo"
      className="object-cover rounded-lg w-full h-auto"
    />
  </div>
</div>
        <div
          className="w-full flex flex-col items-center justify-center mb-24 px-2 md:px-6 lg:px-0"
          id="about-tgcc"
        >
          <div className="w-full max-w-7xl bg-gradient-to-br from-[#F1F7FD] to-[#E5EFF8] rounded-3xl shadow-xl px-4 sm:px-8 md:px-16 py-10 md:py-16 flex flex-col md:flex-row items-center gap-10 md:gap-20 mx-auto"
            style={{ marginTop: '2rem', marginBottom: '2rem' }}
          >
            {/* Left: About Section */}
            <div className="flex-1 flex flex-col items-start">
              <img
                id="Learn_more"
                className="mb-10 sm:mt-0 mt-5 w-40 md:w-56 lg:w-64 xl:w-72 2xl:w-80"
                src="./tgcc-logo.png"
                alt="Learn More light"
              />
              <div className="text-primary_green-0 text-left font-semibold font-[Montserrat Alternates] text-4xl mb-5 lg:w-[570px]">
                <h1 className="text-4xl text-[#2B4257] leading-tight">
                  About<br />Team Green <span className="text-primary_green-0">Campus Chapters</span>
                </h1>
              </div>
              <p className="text-left text-xl text-primary_grey mb-2">
                With its roots embedded in Team Green's legacy, TGCC unites young minds to carry forth the torch of sustainability and environmental stewardship.
                TGCC comprises a dedicated group of students who have taken up the mantle of safeguarding our environment and promoting sustainable practices.
              </p>
              <p className="text-left text-xl text-primary_grey">
                Their mission is simple yet profound: to build a strong community of students committed to the welfare of our surroundings.
              </p>
            </div>

            {/* Right: Stats Section */}
            <div className="flex-1 flex flex-col items-center w-full">
              <div className="w-full grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {/* Stat Card */}
                <div className="bg-white bg-opacity-90 rounded-2xl shadow-md flex flex-col items-center p-4 sm:p-5 min-w-[120px] max-w-[180px] mx-auto">
                  <div className="mb-1">
                    <svg className="w-7 h-7 text-primary_green-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 20l9-5-9-5-9 5 9 5z"/><path d="M12 12V4"/></svg>
                  </div>
                  <h1 className="text-2xl xl:text-3xl text-primary_green-0 font-bold">
                    <VisibilitySensor partialVisibility offset={{ bottom: 0 }}>
                      {({ isVisible }) => (
                        <div>{isVisible ? <CountUp end={200} /> : null}+</div>
                      )}
                    </VisibilitySensor>
                  </h1>
                  <p className="text-base text-[#2B4257] font-semibold mt-1 text-center">Volunteers</p>
                </div>
                <div className="bg-white bg-opacity-90 rounded-2xl shadow-md flex flex-col items-center p-4 sm:p-5 min-w-[120px] max-w-[180px] mx-auto">
                  <div className="mb-1">
                    <svg className="w-7 h-7 text-primary_green-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M8 15l4-4 4 4"/></svg>
                  </div>
                  <h1 className="text-2xl xl:text-3xl text-primary_green-0 font-bold">
                    <VisibilitySensor partialVisibility offset={{ bottom: 0 }}>
                      {({ isVisible }) => (
                        <div>{isVisible ? <CountUp end={1000} /> : null}+</div>
                      )}
                    </VisibilitySensor>
                  </h1>
                  <p className="text-base text-[#2B4257] font-semibold mt-1 text-center">Students Engaged</p>
                </div>
                <div className="bg-white bg-opacity-90 rounded-2xl shadow-md flex flex-col items-center p-4 sm:p-5 min-w-[120px] max-w-[180px] mx-auto">
                  <div className="mb-1">
                    <svg className="w-7 h-7 text-primary_green-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/></svg>
                  </div>
                  <h1 className="text-2xl xl:text-3xl text-primary_green-0 font-bold">
                    <VisibilitySensor partialVisibility offset={{ bottom: 0 }}>
                      {({ isVisible }) => (
                        <div>{isVisible ? <CountUp end={550} /> : null}+</div>
                      )}
                    </VisibilitySensor>
                  </h1>
                  <p className="text-base text-[#2B4257] font-semibold mt-1 text-center">Trees Planted</p>
                </div>
                <div className="bg-white bg-opacity-90 rounded-2xl shadow-md flex flex-col items-center p-4 sm:p-5 min-w-[120px] max-w-[180px] mx-auto">
                  <div className="mb-1">
                    <svg className="w-7 h-7 text-primary_green-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M16 3v4a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3"/></svg>
                  </div>
                  <h1 className="text-2xl xl:text-3xl text-primary_green-0 font-bold">
                    <VisibilitySensor partialVisibility offset={{ bottom: 0 }}>
                      {({ isVisible }) => (
                        <div>{isVisible ? <CountUp end={40} /> : null}+</div>
                      )}
                    </VisibilitySensor>
                  </h1>
                  <p className="text-base text-[#2B4257] font-semibold mt-1 text-center">Events</p>
                </div>
                <div className="bg-white bg-opacity-90 rounded-2xl shadow-md flex flex-col items-center p-4 sm:p-5 min-w-[120px] max-w-[180px] mx-auto">
                  <div className="mb-1">
                    <svg className="w-7 h-7 text-primary_green-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/></svg>
                  </div>
                  <h1 className="text-2xl xl:text-3xl text-primary_green-0 font-bold">
                    <VisibilitySensor partialVisibility offset={{ bottom: 0 }}>
                      {({ isVisible }) => (
                        <div>{isVisible ? <CountUp end={5} /> : 0}</div>
                      )}
                    </VisibilitySensor>
                  </h1>
                  <p className="text-base text-[#2B4257] font-semibold mt-1 text-center">Institutes</p>
                </div>
                <div className="bg-white bg-opacity-90 rounded-2xl shadow-md flex flex-col items-center p-4 sm:p-5 min-w-[120px] max-w-[180px] mx-auto">
                  <div className="mb-1">
                    <svg className="w-7 h-7 text-primary_green-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M8 12l2 2 4-4"/></svg>
                  </div>
                  <h1 className="text-2xl xl:text-3xl text-primary_green-0 font-bold">
                    <VisibilitySensor partialVisibility offset={{ bottom: 0 }}>
                      {({ isVisible }) => (
                        <div>{isVisible ? <CountUp end={7} /> : 0}</div>
                      )}
                    </VisibilitySensor>
                  </h1>
                  <p className="text-base text-[#2B4257] font-semibold mt-1 text-center">Partners</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        
        {/* Partners*/}
        <div className="flex flex-row justify-center px-3 mb-20" id="Sponsors">
          <div className="sponsors__wrapper flex flex-col">
            <div
              data-aos="fade-up"
              data-aos-anchor-placement="top-bottom"
              data-aos-duration="400"
              className="bg-white other__sponsors px-9 py-9 shadow-xl rounded flex flex-col justify-center items-center"
            >
              <h3 className="text-primary_green-0 font-[Montserrat Alternates] font-semibold text-4xl  mb-5 place-content-center">
                Our Chapters
              </h3>

              <div className="flex flex-col sm:flex-row flex-wrap gap-x-20 gap-y-10 md:gap-y-8 justify-between items-center mt-5 mb-5">
                <a href="https://teamgreen.org.in/campus-chapter-iiit-kota">
                  <img
                    data-aos="fade-up"
                    data-aos-anchor-placement="top-bottom"
                    className="h-24"
                    src="./assets/logos/iiit-kota.png"
                    alt="IIIT Kota"
                  />
                </a>
             
                <a href="https://teamgreen.org.in/">
                  <img
                    data-aos="fade-up"
                    data-aos-anchor-placement="top-bottom"
                    className="h-24"
                    src="./assets/logos/iiit_nagpur.png"
                    alt="IIIT Nagpur"
                  />
                </a>

                <a href="https://teamgreen.org.in/">
                  <img
                    data-aos="fade-up"
                    data-aos-anchor-placement="top-bottom"
                    className="h-24"
                    src="./assets/logos/jiit-noida.png"
                    alt="JIIT Noida"
                  />
                </a>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-x-20 gap-y-10 md:gap-y-8 justify-between items-center mt-5 mb-5">
                <a href="s">
                  <img
                    data-aos="fade-up"
                    data-aos-anchor-placement="top-bottom"
                    className="h-20"
                    src="./assets/logos/rg-academy.png"
                    alt="RG Academy Ajmer"
                  />
                </a>

                <a href="s">
                  <img
                    data-aos="fade-up"
                    data-aos-anchor-placement="top-bottom"
                    className="h-20"
                    src="./assets/logos/siddham-academy.png"
                    alt="Siddham Academy Ajmer"
                  />
                </a>
             </div>
              

              <h3 className="text-primary_green-0 font-[Montserrat Alternates] font-semibold text-4xl  mb-5 place-content-center mt-5 text-center">
                GeoTagging Partner
              </h3>
              <div className="flex flex-col sm:flex-row flex-wrap gap-x-28 justify-between items-center mt-5">
                <a href="s">
                  <img
                    data-aos="fade-up"
                    data-aos-anchor-placement="top-bottom"
                    className="h-16"
                    src="./assets/logos/tia.png"
                    alt="Tia Plant Care"
                  />
                </a>
              </div>

              <h3 className="mt-10 text-primary_green-0 font-[Montserrat Alternates] font-semibold text-4xl  mb-12 place-content-center text-center">
                Past Collaborations
              </h3>
              <div className="flex flex-col sm:flex-row flex-wrap gap-x-28 justify-between items-center mb-5 gap-y-10 md:gap-y-8 ">
                <a href="">
                  <img
                    data-aos="fade-up"
                    data-aos-anchor-placement="top-bottom"
                    className="h-20"
                    src="./assets/logos/team_shunya.png"
                    alt="Team Shunya"
                  />
                </a>
                <a href="">
                  <img
                    data-aos="fade-up"
                    data-aos-anchor-placement="top-bottom"
                    className="h-24"
                    src="./assets/logos/nss-logo.png"
                    alt="NSS IIT Bombay"
                  />
                </a>
                <a href="">
                  <img
                    data-aos="fade-up"
                    data-aos-anchor-placement="top-bottom"
                    className="h-24"
                    src="./assets/logos/ldl-logo.png"
                    alt="Light de Literacy"
                  />
                </a>
              </div>

            </div>
          </div>
        </div>

       
       {/* Be a part of Team Green Campus Community */}
<div className="be-part-of mt-12">
  <p className="font-[Montserrat Alternates] font-semibold text-center text-[#2B4257] text-4xl mb-10">
    <span className="text-primary_green-0">Be a part of </span>
    Team Green Campus Community
  </p>

  <div
    data-aos="flip-left"
    data-aos-duration="1500"
    className="container mx-auto overflow-x-auto"
  >
    <div className="flex gap-x-8 justify-start lg:justify-center flex-nowrap px-4 min-w-[1000px]">
      <Card
        disabled
        title="Start your Journey"
        content="Joining Team Green Campus Chapters isn't just about environmental activism – it's about unlocking your leadership potential. Get ready to lead the charge for change, organize impactful events, and inspire others to join the movement. Elevate your skills, boost your confidence, and become a leader worth following."
      />
      <Card
        disabled
        title="Network Growth"
        content="Team Green Campus Chapters connects you with a nation-wide network of environmentally-conscious students, professionals, and organizations. Through collaboration on projects and participation in events, you'll have the opportunity to build meaningful relationships, exchange ideas, and learn from others who share your passion for environmental sustainability."
      />
      <Card
        disabled
        title="Hands-On Experience"
        content="Team Green Campus Chapters offer a platform for you to actively engage in environmental conservation efforts on your campus and in your community. Whether it's organizing tree planting drives, expert talks, or advocating for sustainable practices, you'll gain practical experience and make a tangible impact on the environment. Join us and be a changemaker! #GoGreen #CaringForMotherEarth"
      />
      <Card
        title="Recognition & Rewards"
        content="Upon completing your term with Team Green Campus Chapters, you'll receive a personalized certificate acknowledging your contributions to sustainability. Additionally, a tree will be planted in your name as a symbol of your dedication to environmental conservation. But that's not all! Top performers will also receive goodies based on their performance, rewarding your efforts in making a tangible impact on the planet."
      />
    </div>
  </div>
</div>

      </div>

      {/* Schedule */}
      <div className="schedule__container flex flex-col items-center mb-48 ">
        <div className="schedule__overview mt-16 relative">
          <p className="font-[Montserrat Alternates] font-semibold text-4xl ml-4 mr-4 mb-4   text-center">
            <span className="text-primary_green-0">Schedule</span> <span className="text-[#2B4257]">of TGCC
            2024!</span>
          </p>
       <img src="./assets/flow.png"/>
          
        </div>
      </div>
    </div>
  );
}
5