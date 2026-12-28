import CallToAction from "./granthagarComponents/CallToAction";
import ComingSoon from "./granthagarComponents/ComingSoon";
import DonorSpotlight from "./granthagarComponents/DonorSpotlight";
import FeaturedBooks from "./granthagarComponents/FeaturedBooks";
import HeroGranthagar from "./granthagarComponents/HeroGranthagar";
import MonthlyQuiz from "./granthagarComponents/MonthlyQuiz";
import TopReaders from "./granthagarComponents/TopReaders";

const GranthagarPage = () => {
  return (
    <div className="w-full text-slate-900 dark:text-white transition-colors duration-200">
      <HeroGranthagar />
      <FeaturedBooks />
      <ComingSoon />
      <div className="transition-colors duration-200">
        <DonorSpotlight />
        <TopReaders />
      </div>
      <div id="monthly-quiz" className="scroll-mt-20">
        <MonthlyQuiz />
      </div>
      <CallToAction />
    </div>
  );
};

export default GranthagarPage;
