import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Rooms from '@/components/sections/Rooms';
import Letters from '@/components/sections/Letters';
import Day from '@/components/sections/Day';
import Sitters from '@/components/sections/Sitters';
import Courtyard from '@/components/sections/Courtyard';
import Visit from '@/components/sections/Visit';
import Quiet from '@/components/sections/Quiet';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Opening />
        <Rooms />
        <Letters />
        <Day />
        <Sitters />
        <Courtyard />
        <Visit />
        <Quiet />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
