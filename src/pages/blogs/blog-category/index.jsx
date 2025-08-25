import Header2 from "@/components/headers/Header2";

import Footer2 from "@/components/footers/Footer2";
import Newsletter from "@/components/blog/Newsletter";
import BreadCumb from "@/components/blog/BreadCumb";
import { useParams } from "react-router-dom";
import MetaComponent from "@/components/common/MetaComponent";
import Footer1 from "@/components/footers/Footer1";
const metadata = {
  title:
    "Blog Category || Lexend - Full-featured, professional-looking software, saas and startup reactjs template.",
  description:
    "Lexend - Full-featured, professional-looking software, saas and startup reactjs template.",
};
export default function BlogCategoryPage() {
  let params = useParams();
  const category = params.category.split("%20").join(" ");
  return (
    <>
      
    </>
  );
}
