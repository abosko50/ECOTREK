import svgPaths from "./svg-6poe0onivv";
import imgRectangle4 from "figma:asset/2cd1dd17f9464c9fbaf2b758d0b87136893a9736.png";
import imgRectangle1 from "figma:asset/44701eaea20a8d60e0757bcaad673980efe21340.png";
import imgRectangle2 from "figma:asset/5983338d99c5efde1ee7c2d69990169d4e3d059b.png";
import imgImage3 from "figma:asset/a678e7ce33b977acb15e134ebc17baaab8c047a6.png";
import imgImage4 from "figma:asset/9ce3811326a2ba0df41e3675cd36be7fdcc8c948.png";

function Leaf() {
  return (
    <div className="relative size-[23.992px]" data-name="leaf 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_1_1107)" id="leaf 1">
          <path d={svgPaths.p297e7f80} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_1107">
            <rect fill="white" height="23.9922" width="23.9922" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function ProfileGrey() {
  return (
    <div className="absolute left-[368px] size-[23.76px] top-[29px]" data-name="Profile-Grey 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_1_1101)" id="Profile-Grey 1">
          <path d={svgPaths.p1a737b00} id="Vector" stroke="var(--stroke-0, white)" strokeMiterlimit="10" />
          <path d={svgPaths.p2f11f00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p37397f00} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p35e78e00} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_1_1101">
            <rect fill="white" height="23.76" width="23.76" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-0 top-[79px]">
      <div className="absolute h-[838px] left-1/2 top-[79px] translate-x-[-50%] w-[412px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-full left-[-93.74%] max-w-none top-[0.01%] w-[329.34%]" src={imgRectangle4} />
        </div>
      </div>
      <div className="absolute bg-[#000f5c] h-[962px] left-0 rounded-tl-[12px] rounded-tr-[12px] top-[142px] w-[412px]" />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[32px] top-[948px]">
      <div className="absolute flex flex-col font-['Ford_F-1:Regular',sans-serif] justify-center leading-[16px] left-[32px] not-italic text-[16px] text-slate-400 text-white top-[967.5px] translate-y-[-50%] w-[112px]">
        <p className="font-['Ford_F-1:Bold',sans-serif] mb-[7px]">Riders</p>
        <p>Trenton Taylor</p>
      </div>
    </div>
  );
}

function Edit() {
  return (
    <div className="absolute aspect-[24/24] left-[11.89%] overflow-clip right-[81.31%] top-[calc(50%-144px)] translate-y-[-50%]" data-name="-edit">
      <div className="absolute inset-[12.5%_12.49%]" data-name="Vector">
        <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
            <path d={svgPaths.p22962400} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[32px] top-[381px]">
      <div className="absolute bg-[#010c46] h-[53px] left-[32px] rounded-[4px] shadow-[0px_1px_4px_0px_rgba(146,146,146,0.25)] top-[381px] w-[182px]" />
      <Edit />
    </div>
  );
}

export default function DriverView() {
  return (
    <div className="bg-white relative size-full overflow-y-auto" data-name="driver view">
      <div className="absolute h-[80px] left-0 top-0 w-[412px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle1} />
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*0.6071100234985352)+(var(--transform-inner-height)*0.7946178317070007)))] items-center justify-center left-[229px] top-[36px] w-[calc(1px*((var(--transform-inner-height)*0.6071100234985352)+(var(--transform-inner-width)*0.7946178317070007)))]" style={{ "--transform-inner-width": "23.984375", "--transform-inner-height": "23.984375" } as React.CSSProperties}>
        <div className="flex-none rotate-[37.381deg]">
          <Leaf />
        </div>
      </div>
      <p className="absolute font-['Ford_F-1:Semibold',sans-serif] leading-[normal] left-[117px] not-italic text-[32px] text-nowrap text-white top-[18px] whitespace-pre">EcoTrek</p>
      <div className="absolute h-[41px] left-[32px] top-[20px] w-[66px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle2} />
      </div>
      <ProfileGrey />
      <Group />
      <div className="absolute bg-slate-300 h-[4px] left-[189px] rounded-[3px] top-[146px] w-[33px]" />
      <div className="absolute flex h-[151px] items-center justify-center left-[174px] top-[226px] w-[202px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[151px] relative w-[202px]" data-name="image 3">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage3} />
          </div>
        </div>
      </div>
      <div className="absolute left-[40px] size-[156px] top-[199px]" data-name="image 4">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage4} />
      </div>
      <div className="absolute flex flex-col font-['Ford_F-1:Regular',sans-serif] justify-center leading-[16px] left-[373px] not-italic text-[16px] text-nowrap text-right text-white top-[408px] translate-x-[-100%] translate-y-[-50%] whitespace-pre">
        <p className="font-['Ford_F-1:Bold',sans-serif] mb-[7px] text-slate-400">JANE DOE</p>
        <p className="mb-[7px]">Ford Mach-E Sand</p>
        <p>EXJ 28DH</p>
      </div>
      <div className="absolute flex flex-col font-['Ford_F-1:Bold',sans-serif] justify-center leading-[0] left-[32px] not-italic text-[16px] text-nowrap text-slate-400 top-[576px] translate-y-[-50%] whitespace-pre">
        <p className="leading-[16px] mb-[7px] text-white">Routes</p>
        <p className="leading-[16px] mb-[7px]">
          <span className="font-['Ford_F-1:Regular',sans-serif] not-italic">{`Pickup in `}</span>
          <span className="text-white">Livonia, MI</span>
        </p>
        <p className="leading-[16px]">
          <span className="font-['Ford_F-1:Regular',sans-serif] not-italic">{`Dropoff at `}</span>
          <span className="text-white">World Headquarters</span>
        </p>
      </div>
      <div className="absolute flex flex-col font-['Ford_F-1:Regular',sans-serif] justify-center leading-[0] left-[32px] not-italic text-[16px] text-nowrap text-slate-400 top-[671px] translate-y-[-50%] whitespace-pre">
        <p className="font-['Ford_F-1:Bold',sans-serif] leading-[16px] mb-[7px] text-white">Departures</p>
        <p className="leading-[16px] mb-[7px]">
          <span>{`Morning: `}</span>
          <span className="font-['Ford_F-1:Bold',sans-serif] not-italic text-white">9:00 AM</span>
        </p>
        <p className="leading-[16px]">
          Afternoon:<span className="font-['Ford_F-1:Bold',sans-serif] not-italic text-white">{` 4:00 PM`}</span>
        </p>
      </div>
      <div className="absolute flex flex-col font-['Ford_F-1:Regular',sans-serif] justify-center leading-[16px] left-[32px] not-italic text-[16px] text-nowrap text-slate-400 top-[766px] translate-y-[-50%] whitespace-pre">
        <p className="font-['Ford_F-1:Bold',sans-serif] mb-[7px] text-white">Driver Notes</p>
        <p className="mb-[7px]">Happy to drop off at nearby buildings! I have</p>
        <p>{`3 available seats. `}</p>
      </div>
      <div className="absolute flex flex-col font-['Ford_F-1:Regular',sans-serif] justify-center leading-[0] left-[32px] not-italic text-[16px] text-nowrap text-slate-400 top-[872.5px] translate-y-[-50%] whitespace-pre">
        <p className="font-['Ford_F-1:Bold',sans-serif] leading-[16px] mb-[7px] text-white">Requests</p>
        <p className="leading-[16px] mb-[7px] text-white">Justin Miller</p>
        <p className="leading-[16px] mb-[7px] text-white">Karen Lasher</p>
        <p className="leading-[16px]">
          <span className="text-white">Hannah Ramer</span>{" "}
        </p>
      </div>
      <div className="absolute left-[32px] size-[53px] top-[459px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 53 53">
          <circle cx="26.5" cy="26.5" fill="var(--fill-0, #2258CE)" id="Ellipse 3" r="26.5" />
        </svg>
      </div>
      <div className="absolute left-[106px] size-[53px] top-[459px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 53 53">
          <circle cx="26.5" cy="26.5" fill="var(--fill-0, #2258CE)" fillOpacity="0.25" id="Ellipse 4" r="26.5" />
        </svg>
      </div>
      <div className="absolute left-[180px] size-[53px] top-[459px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 53 53">
          <circle cx="26.5" cy="26.5" fill="var(--fill-0, #2258CE)" fillOpacity="0.25" id="Ellipse 4" r="26.5" />
        </svg>
      </div>
      <div className="absolute left-[254px] size-[53px] top-[459px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 53 53">
          <circle cx="26.5" cy="26.5" fill="var(--fill-0, #2258CE)" id="Ellipse 3" r="26.5" />
        </svg>
      </div>
      <div className="absolute left-[328px] size-[53px] top-[459px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 53 53">
          <circle cx="26.5" cy="26.5" fill="var(--fill-0, #2258CE)" id="Ellipse 3" r="26.5" />
        </svg>
      </div>
      <div className="absolute flex flex-col font-['Ford_F-1:Bold',sans-serif] justify-center leading-[0] left-[58.5px] not-italic text-[20px] text-center text-nowrap text-white top-[486px] translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[16px] whitespace-pre">M</p>
      </div>
      <div className="absolute flex flex-col font-['Ford_F-1:Bold',sans-serif] justify-center leading-[0] left-[132.5px] not-italic opacity-25 text-[20px] text-center text-nowrap text-white top-[486px] translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[16px] whitespace-pre">Tu</p>
      </div>
      <div className="absolute flex flex-col font-['Ford_F-1:Bold',sans-serif] justify-center leading-[0] left-[206px] not-italic opacity-25 text-[20px] text-center text-nowrap text-white top-[486px] translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[16px] whitespace-pre">W</p>
      </div>
      <div className="absolute flex flex-col font-['Ford_F-1:Bold',sans-serif] justify-center leading-[0] left-[281px] not-italic text-[20px] text-center text-nowrap text-white top-[486px] translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[16px] whitespace-pre">Th</p>
      </div>
      <div className="absolute flex flex-col font-['Ford_F-1:Bold',sans-serif] justify-center leading-[0] left-[355px] not-italic text-[20px] text-center text-nowrap text-white top-[486px] translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[16px] whitespace-pre">F</p>
      </div>
      <Group2 />
      <div className="absolute flex flex-col font-['Ford_F-1:Regular',sans-serif] justify-center leading-[0] left-[320px] not-italic text-[16px] text-nowrap text-red-800 top-[979px] translate-y-[-50%]">
        <p className="leading-[16px] whitespace-pre">Remove</p>
      </div>
      <div className="absolute flex flex-col font-['Ford_F-1:Regular',sans-serif] justify-center leading-[0] left-[331px] not-italic text-[16px] text-green-800 text-nowrap top-[861px] translate-y-[-50%]">
        <p className="leading-[16px] whitespace-pre">Accept</p>
      </div>
      <div className="absolute flex flex-col font-['Ford_F-1:Regular',sans-serif] justify-center leading-[0] left-[331px] not-italic text-[16px] text-green-800 text-nowrap top-[885px] translate-y-[-50%]">
        <p className="leading-[16px] whitespace-pre">Accept</p>
      </div>
      <div className="absolute flex flex-col font-['Ford_F-1:Regular',sans-serif] justify-center leading-[0] left-[331px] not-italic text-[16px] text-green-800 text-nowrap top-[908px] translate-y-[-50%]">
        <p className="leading-[16px] whitespace-pre">Accept</p>
      </div>
      <div className="absolute flex flex-col font-['Ford_F-1:Regular',sans-serif] justify-center leading-[0] left-[245px] not-italic text-[16px] text-nowrap text-red-800 top-[861px] translate-y-[-50%]">
        <p className="leading-[16px] whitespace-pre">Decline</p>
      </div>
      <div className="absolute flex flex-col font-['Ford_F-1:Regular',sans-serif] justify-center leading-[0] left-[245px] not-italic text-[16px] text-nowrap text-red-800 top-[885px] translate-y-[-50%]">
        <p className="leading-[16px] whitespace-pre">Decline</p>
      </div>
      <div className="absolute flex flex-col font-['Ford_F-1:Regular',sans-serif] justify-center leading-[0] left-[245px] not-italic text-[16px] text-nowrap text-red-800 top-[908px] translate-y-[-50%]">
        <p className="leading-[16px] whitespace-pre">Decline</p>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[317px] top-[854px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "14", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[14px]">
            <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 1">
                <line id="Line 11" stroke="var(--stroke-0, #F1F5F9)" strokeOpacity="0.5" x2="14" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[317px] top-[878px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "14", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[14px]">
            <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 1">
                <line id="Line 11" stroke="var(--stroke-0, #F1F5F9)" strokeOpacity="0.5" x2="14" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[317px] top-[901px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "14", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[14px]">
            <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 1">
                <line id="Line 11" stroke="var(--stroke-0, #F1F5F9)" strokeOpacity="0.5" x2="14" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Group1 />
      <div className="absolute flex flex-col font-['Ford_F-1:Bold',sans-serif] justify-center leading-[0] left-[93px] not-italic text-[16px] text-nowrap text-white top-[408px] translate-y-[-50%]">
        <p className="leading-[16px] whitespace-pre">Edit Carpool</p>
      </div>
    </div>
  );
}
