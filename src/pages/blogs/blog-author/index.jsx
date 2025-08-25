import Header2 from "@/components/headers/Header2";

import Footer2 from "@/components/footers/Footer2";
import Newsletter from "@/components/blog/Newsletter";
import BreadCumb from "@/components/blog/BreadCumb";
import { useParams } from "react-router-dom";

import MetaComponent from "@/components/common/MetaComponent";
import Footer1 from "@/components/footers/Footer1";
const metadata = {
  title:
    "Blog Author || Lexend - Full-featured, professional-looking software, saas and startup reactjs template.",
  description:
    "Lexend - Full-featured, professional-looking software, saas and startup reactjs template.",
};
export default function BlogAuthorPage() {
  let params = useParams();
  const author = params.author.split("%20").join(" ");
  return (
    <>
      
    </>
  );
}
