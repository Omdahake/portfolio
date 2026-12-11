import React from 'react'
import PolaroidPhoto from '@/components/About/PolaroidPhoto'
import CdBack from '@/components/shared/CdBack'

export const AboutPage: React.FC = () => {
  return (
    <section className="pb-3 pt-8 md:mt-8 md:pb-16 lg:mt-10">
      <div className="flex items-end gap-5">
        <h1 className="text-4xl font-bold tracking-tight">about me</h1>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-5 py-20 md:gap-20">
        <PolaroidPhoto
          altText="capture 1"
          imageSrc="./images/photo1.jpg"
          rotation={-7}
          text="Lost in the Horizon"
        />
        <PolaroidPhoto
          altText="capture 2"
          imageSrc="./images/photo2.jpg"
          rotation={5}
          text="Solitary Wanderer"
        />
        <PolaroidPhoto
          altText="capture 3"
          imageSrc="./images/photo3.jpg"
          rotation={2}
          text="Peace"
        />
      </div>
      <div className="group space-y-5 leading-relaxed text-zinc-700 dark:text-zinc-300">
        <p>
          Hey there! I&apos;m Om Dahake, a backend software engineer based in
          Pune. I did my BCA at Prof. Ramkrishna More Arts, Commerce &amp;
          Science College in Akurdi, Pune, and then my MCA at the Department of
          Computer Science, Pune University (PUCSD), which I completed in 2026.
          I live with my friends in a different city from my hometown, so home
          these days is a mix of code, late-night talks and a lot of chai.
        </p>
        <p>
          When I&apos;m not building things, I&apos;m usually reading manga and
          light novels. My all-time favourite manga is Demon Slayer, and my
          favourite light novel is Classroom of the Elite. A good series is my
          favourite way to switch off after a long day of debugging.
        </p>
        <p>
          I also love to travel. Give me a free weekend and I&apos;ll be out
          exploring somewhere new, camera in hand. Most of the photos on this
          page were taken on those trips.
        </p>
      </div>

      <div className="mt-12">
        <CdBack />
      </div>
    </section>
  )
}

export default AboutPage
