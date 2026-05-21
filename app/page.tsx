import Hero from '@/components/Hero'
import TheFuture from '@/components/TheFuture'
import ThePast from '@/components/ThePast'
import YourNextRead from '@/components/YourNextRead'
import MyFigTree from '@/components/MyFigTree'
import LetsTalk from '@/components/LetsTalk'
import FilmGrain from '@/components/FilmGrain'
import CustomCursor from '@/components/CustomCursor'
import SectionDivider from '@/components/SectionDivider'
export default function Home() {
  return (
    <main className="relative bg-[#07060a]">
      <FilmGrain />
      <CustomCursor />

      <Hero />
      <SectionDivider numeral="I" label="ambition" />
      <TheFuture />
      <SectionDivider numeral="II" label="experience" />
      <ThePast />
      <SectionDivider numeral="III" label="research" />
      <YourNextRead />
      <SectionDivider numeral="IV" label="identity" />
      <MyFigTree />
      <SectionDivider numeral="V" label="contact" />
      <LetsTalk />
    </main>
  )
}
