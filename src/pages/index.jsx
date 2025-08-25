import Home1 from "./homes/home-1";
import MetaComponent from "@/components/common/MetaComponent";
const metadata = {
  title:
    "Home Page || Listr - Full-featured trusted agents and brokers",
  description:
    "Listr - Simplifying land sales with trusted agents and brokers, no matter the size or complexity",
};
export default function HomePage1() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <Home1 />
    </>
  );
}
