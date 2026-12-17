import SchoolActivities from '@/components/Pages/BanglaSchool/SchoolActivities/SchoolActivities'
import SchoolDetails from '@/components/Pages/BanglaSchool/SchoolDetails/SchoolDetails'
import SchoolLearning from '@/components/Pages/BanglaSchool/SchoolLearning/SchoolLearning'
import SchoolRegister from '@/components/Pages/BanglaSchool/SchoolRegister/SchoolRegister'
import CTABand from '@/components/Shared/CTABand/CTABand'
import SectionIntro from '@/components/Shared/SectionIntro/SectionIntro'
import "./BanglaSchool.scss"

function BanglaSchool() {
  return (
    <section className="bangla-school container">
      <SectionIntro eyebrowText={"BCCAV Bangla School"} accent={"বাংলা স্কুল"} title={<>Bangla <br /> School.</>} lede={"A place for young learners to connect with Bangaldeshi culture and grow their Bangla language skills."}/>
      <SchoolLearning />
      <SchoolActivities />
      <SchoolDetails />
      <SchoolRegister />
      <div className="wide-inset">
        <CTABand />
      </div>
    </section>
  )
}

export default BanglaSchool