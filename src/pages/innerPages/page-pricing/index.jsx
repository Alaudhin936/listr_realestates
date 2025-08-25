import Header2 from "@/components/headers/Header2";

import Footer2 from "@/components/footers/Footer2";
import Brands from "@/components/common/Brands2";
import Pricing from "@/components/innerpages/Pricing";
import MetaComponent from "@/components/common/MetaComponent";
import Footer1 from "@/components/footers/Footer1";
const metadata = {
  title:
    "Pricing || Lexend - Full-featured, professional-looking software, saas and startup reactjs template.",
  description:
    "Lexend - Full-featured, professional-looking software, saas and startup reactjs template.",
};
export default function PricingPage() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <div className="page-wrapper uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl dom-ready">
        <Header2 />
        <div id="wrapper" className="wrap">
          <Pricing />
          {/* <div className="pt-6 xl:pt-9"></div> */}
          {/* <Faq /> */}
       
        </div>
        <Footer1 />
      </div>
    </>
  );
}
