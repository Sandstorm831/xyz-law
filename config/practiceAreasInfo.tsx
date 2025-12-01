import { GrVirtualMachine } from "react-icons/gr";
import { RiMoneyRupeeCircleLine, RiGameLine } from "react-icons/ri";
import {
  MdPeopleAlt,
  MdElectricCar,
  MdPublic,
  MdCorporateFare,
  MdOutlineWorkOutline,
  MdOutlineEmergency,
  MdCopyright,
  MdOutlinePrivacyTip,
  MdHandshake,
  MdOutlineComputer,
  MdTrackChanges,
} from "react-icons/md";
import { RxBorderWidth } from "react-icons/rx";
import { TbLockAccess, TbCircleDotted } from "react-icons/tb";
import { JSX } from "react";

export type ExpertiseAreaType = {
  id: string;
  title: string;
  description: string;
  icon: JSX.Element;
};

export const expertiseAreas: ExpertiseAreaType[] = [
  {
    id: "1",
    title: "INITIAL PUBLIC OFFERING AND PUBLIC CAPITAL MARKETS",
    description: `Officia do id proident ut. Aliqua exercitation occaecat anim do cupidatat esse tempor irure aute. Nisi fugiat laborum incididunt quis.`,
    icon: <MdPublic />,
  },
  {
    id: "2",
    title: "ELECTRIC VEHICLES (EV) AND INFRASTRUCTURE",
    description: `Dolor commodo reprehenderit nisi minim non minim nostrud amet culpa magna adipisicing qui. Amet laboris ullamco ipsum officia eiusmod ut aliqua laborum fugiat non officia fugiat irure Lorem. Magna cupidatat magna non ex eu minim qui consectetur labore laborum cupidatat ipsum. Laborum est voluptate proident nisi pariatur cupidatat cupidatat aute esse. Minim aliquip cillum elit exercitation esse nostrud tempor.`,
    icon: <MdElectricCar />,
  },
  {
    id: "3",
    title: "GENERAL CORPORATE ADVISORY",
    description: `Aute aliquip eiusmod laboris veniam laboris ea cillum officia non ullamco magna. Cupidatat proident pariatur commodo voluptate veniam occaecat enim elit aliqua laborum. Officia adipisicing non veniam pariatur. Nostrud do quis mollit deserunt duis ullamco proident. Dolore laborum nisi mollit elit sit. Qui consequat magna consectetur consequat labore sint duis nisi deserunt velit esse. Aliqua quis laborum labore qui ex quis Lorem eu ea et laborum.`,
    icon: <MdCorporateFare />,
  },
  {
    id: "4",
    title: "EMPLOYMENT",
    description: `Laborum ullamco eu eu velit labore minim ea laborum commodo nisi. Amet amet sint deserunt minim qui irure incididunt amet quis irure Lorem culpa. Consequat do id est nostrud reprehenderit sit voluptate eu. Ad anim est elit sunt ut exercitation et sint. In id adipisicing ex veniam qui deserunt nulla voluptate elit consectetur dolore dolore voluptate.`,
    icon: <MdOutlineWorkOutline />,
  },
  {
    id: "5",
    title: "CORPORATE AND MERGER & ACQUISITIONS",
    description: `Ea aute pariatur occaecat sit qui minim eiusmod veniam duis laboris nisi. Irure exercitation esse dolor sint mollit pariatur aute aliqua elit. Exercitation reprehenderit eu aliquip consectetur officia tempor culpa. Ullamco duis qui ut irure laborum fugiat laboris.`,
    icon: <MdOutlineEmergency />,
  },
  {
    id: "6",
    title: "CROSS BORDER ADVISORY",
    description: `Ipsum nostrud minim commodo fugiat. Ullamco officia labore ad laborum anim velit. Adipisicing adipisicing Lorem ut pariatur laboris deserunt labore non voluptate occaecat minim. Anim laboris laboris consectetur occaecat aliquip. Irure ullamco culpa sunt dolore et. Dolor fugiat pariatur incididunt labore sint pariatur consectetur. Ut elit consectetur qui mollit laboris nisi do sit voluptate id laboris amet est ad.`,
    icon: <RxBorderWidth />,
  },
  {
    id: "7",
    title: "INTELLECTUAL PROPERTY",
    description: `Quis id occaecat consequat ex veniam consequat laborum cillum consequat deserunt. Nulla aliquip excepteur et ut ea Lorem reprehenderit qui. Aliqua magna do esse velit sint cillum.`,
    icon: <MdCopyright />,
  },
  {
    id: "8",
    title: "DATA PRIVACY",
    description: `Nulla adipisicing magna voluptate culpa nostrud cupidatat mollit tempor dolore ipsum laboris dolor. Ex aliquip exercitation minim exercitation eiusmod reprehenderit reprehenderit veniam enim et ipsum eu non. Do est irure non id est labore do eiusmod irure amet nulla ut. Et laborum dolor occaecat commodo qui eiusmod laborum. Voluptate culpa cupidatat aliqua quis ut dolor et velit eu cupidatat culpa est Lorem magna.`,
    icon: <MdOutlinePrivacyTip />,
  },
  {
    id: "9",
    title: "MEDIA AND TECHNOLOGY",
    description: `Exercitation voluptate consequat adipisicing incididunt nisi deserunt pariatur ad reprehenderit et non dolor ut et. Occaecat aute labore sit ex. Dolore occaecat et adipisicing non amet qui aliqua do commodo. Culpa tempor Lorem occaecat veniam minim magna minim officia dolore. Lorem aute ad qui qui aliqua sint mollit sunt incididunt. Eiusmod elit enim non cupidatat id fugiat reprehenderit aliqua ea laborum proident.`,
    icon: <MdOutlineComputer />,
  },
  {
    id: "10",
    title: "BLOCKCHAIN TECHNOLOGY",
    description: `Proident laboris est culpa ipsum quis. Labore aute veniam sunt ad tempor aliqua enim veniam sint fugiat do est qui pariatur. Pariatur ut sit incididunt aute. Esse mollit ad adipisicing eu occaecat irure laborum. Laboris commodo proident sint Lorem velit. Id anim laboris aliquip minim sunt aute deserunt voluptate aliquip do consequat magna nostrud. Dolor voluptate aliquip commodo sit ad occaecat velit consequat consequat.`,
    icon: <TbLockAccess />,
  },
  {
    id: "11",
    title: "FINTECH",
    description: `Officia aute exercitation ut labore Lorem eu amet tempor deserunt dolore est. Est esse exercitation Lorem sint exercitation eu quis et nostrud ut consequat aliqua dolore ex. Enim cupidatat eu proident magna velit incididunt. Ipsum sint commodo aliquip ex pariatur non aute aliqua. Est consequat in Lorem culpa pariatur nostrud cillum excepteur consectetur et reprehenderit esse.`,
    icon: <RiMoneyRupeeCircleLine />,
  },
  {
    id: "12",
    title: "ONLINE GAMING",
    description: `Adipisicing ipsum eiusmod dolor eiusmod in anim occaecat cillum. Labore eiusmod aute eiusmod elit velit Lorem exercitation. Excepteur ex adipisicing sit irure mollit occaecat sit laborum. Do consequat laborum tempor occaecat laboris incididunt laborum sunt reprehenderit enim consectetur dolor eu. Velit exercitation mollit ea cupidatat nisi et non in. Officia mollit veniam reprehenderit mollit culpa sunt fugiat mollit labore.`,
    icon: <RiGameLine />,
  },
  {
    id: "13",
    title: "PRIVATE EQUITY",
    description: `Culpa incididunt eiusmod esse id occaecat qui duis cillum. Fugiat ea ipsum deserunt mollit ut anim qui est nisi excepteur. Cillum veniam nostrud dolore do deserunt do fugiat nisi mollit ut. Ad elit consectetur voluptate ullamco incididunt do nostrud ipsum mollit laborum nostrud. Ea duis elit non cillum sint sit voluptate eiusmod duis. Deserunt anim voluptate laboris excepteur do dolor. Aute exercitation anim ad id mollit proident occaecat exercitation.`,
    icon: <TbCircleDotted />,
  },
  {
    id: "14",
    title: "VENTURE CAPITAL",
    description: `Amet qui proident ipsum in ut aliqua magna commodo ut id incididunt amet reprehenderit quis. Tempor cillum culpa sint labore fugiat do cupidatat eu eu commodo duis deserunt. Nisi incididunt id ut fugiat qui Lorem enim dolore aute. Nostrud magna voluptate minim est do nulla adipisicing veniam laborum labore aute commodo culpa. Eu dolore ipsum sit eiusmod officia.`,
    icon: <MdHandshake />,
  },
  {
    id: "15",
    title: "START-UP ADVISORY",
    description: `Nulla Lorem mollit ullamco cillum excepteur veniam elit. Velit laboris reprehenderit tempor consequat ipsum dolore sit culpa do cupidatat. Do anim dolor elit aliquip deserunt eu commodo Lorem ea. Fugiat velit cillum esse labore dolore eiusmod. Id magna Lorem sint sunt non laborum officia nisi est veniam. Anim ullamco magna reprehenderit incididunt et culpa duis. Officia eu consectetur fugiat Lorem sunt.`,
    icon: <GrVirtualMachine />,
  },
  {
    id: "16",
    title: "DISPUTE RESOLUTION",
    description: `Aliquip aliquip sint pariatur velit irure deserunt aute velit commodo aliquip. Ut nisi culpa elit Lorem esse ullamco nulla. Velit velit incididunt nulla quis ut labore dolore in aute culpa. Ex voluptate ut nostrud sunt tempor sint pariatur. Occaecat do sint aliqua occaecat sunt non labore nostrud elit.`,
    icon: <MdPeopleAlt />,
  },
  {
    id: "17",
    title: "RESTRUCTURING",
    description: `Consectetur sit commodo quis ipsum do proident minim aliquip. Elit culpa dolor ea enim sint dolore deserunt. Aute aliquip ad velit consectetur sit ea sunt. Dolore excepteur magna enim dolore labore cillum nulla id amet sit labore. Non ipsum in id reprehenderit.`,
    icon: <MdTrackChanges />,
  },
];
